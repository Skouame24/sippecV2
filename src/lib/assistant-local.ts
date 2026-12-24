/*
  Réponses de l'assistant sans modèle : utilisées quand l'API Claude n'est pas joignable
  (pas de clé configurée, quota, coupure réseau). Recherche par mots-clés dans le catalogue
  et réponses fixes pour les demandes courantes. Jamais de prix.
*/
import { produits, zones } from '@/content/catalogue'
import { contact, paysExport } from '@/content/entreprise'
import { servicesContact } from '@/content/site'
import type { Locale } from '@/i18n/config'
import { localiser } from '@/content/traductions'

const norme = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ')

const VIDES = new Set(
  'le la les un une des de du d l a au aux et ou en pour par sur dans avec sans est sont quel quelle quels quelles que qui quoi comment je j me m mon ma mes vous votre vos nous il elle on ce cet cette ces faut peut puis veux voudrais avez avoir faire the a an of for to in on with is are what which how i my me you your do does can need want'.split(
    ' ',
  ),
)

/** Mots du chantier → mots du catalogue */
const SYNONYMES: Record<string, string[]> = {
  tuyau: ['tube'], tuyaux: ['tube'], canalisation: ['tube'], pipe: ['tube'], pipes: ['tube'],
  potable: ['adduction', 'pression'], robinet: ['adduction', 'ppr'], drinking: ['adduction', 'pression'], water: ['eau'],
  plafond: ['plaque', 'plakivoire', 'lambris'], plafonds: ['plaque', 'plakivoire', 'lambris'], ceiling: ['plaque', 'plakivoire'],
  cloison: ['plaque', 'plakivoire'], partition: ['plaque', 'plakivoire'], board: ['plaque', 'plakivoire'], plasterboard: ['plakivoire'],
  carreau: ['carrelage', 'colle'], carreaux: ['carrelage', 'colle'], tile: ['carrelage', 'colle'], tiles: ['carrelage', 'colle'],
  mur: ['peinture', 'enduit', 'vinylique'], murs: ['peinture', 'enduit', 'vinylique'], wall: ['peinture', 'enduit'], walls: ['peinture', 'enduit'],
  paint: ['peinture'], painting: ['peinture'], facade: ['facade', 'exterieur'], exterior: ['exterieur', 'facade'],
  rouille: ['rouille', 'antirouille'], rust: ['rouille'], metal: ['rouille', 'glycero'],
  bois: ['vernis', 'bois'], wood: ['vernis', 'bois'], varnish: ['vernis'],
  fosse: ['fosse', 'roto'], septique: ['fosse', 'roto'], septic: ['fosse', 'roto'],
  citerne: ['cuve', 'roto'], reservoir: ['cuve', 'roto'], tank: ['cuve', 'roto'], stockage: ['cuve'],
  puits: ['forage', 'crepine'], borehole: ['forage', 'crepine'], well: ['forage'],
  electricite: ['gaine', 'irl', 'electricite'], electrique: ['gaine', 'irl'], cable: ['gaine', 'fourreau', 'telecom'], cables: ['gaine', 'fourreau', 'telecom'],
  egout: ['assainissement', 'evacuation'], sewer: ['assainissement'], drainage: ['evacuation'], pluie: ['gouttiere', 'pluviale'], gutter: ['gouttiere'],
  chaude: ['ppr'], hot: ['ppr'], plomberie: ['ppr', 'evacuation'], plumbing: ['ppr', 'evacuation'],
  platre: ['platre'], plaster: ['platre'], colle: ['colle'], adhesive: ['colle'], glue: ['colle'],
  etancheite: ['isoplast', 'etanche'], waterproofing: ['isoplast'], fuite: ['isoplast'], toit: ['isoplast'], terrasse: ['isoplast'], roof: ['isoplast'],
  route: ['routiere'], road: ['routiere'], marquage: ['routiere'], irrigation: ['pehd', 'arrosage'], arrosage: ['arrosage'],
}

const vers = (s: string) => {
  const mots = norme(s).split(/\s+/).filter((m) => m.length > 1 && !VIDES.has(m))
  return [...new Set(mots.flatMap((m) => [m, ...(SYNONYMES[m] ?? [])]))]
}

const nomZone = Object.fromEntries(zones.map((z) => [z.id, norme(z.nom.fr + ' ' + z.nom.en)]))

// Index bilingue : une question en anglais trouve aussi les produits par leur nom et leur résumé traduits
const index = produits.map((p) => {
  const en = localiser(p, 'en')
  return {
    p,
    nom: norme(`${p.nom} ${en.nom}`),
    famille: norme(`${p.famille} ${en.famille}`),
    corps: norme(
      [
        p.resume,
        en.resume,
        ...(p.usages ?? []),
        ...(en.usages ?? []),
        ...(p.caracteristiques ?? []).flat(),
        ...(en.caracteristiques ?? []).flat(),
        ...p.zones.map((z) => nomZone[z]),
        ...p.espaces,
        p.slug.replace(/-/g, ' '),
      ].join(' '),
    ),
  }
})

function chercher(question: string, exclus: Set<string> = new Set()) {
  const mots = vers(question).filter((m) => !exclus.has(m) && !/^\d+$/.test(m))
  if (!mots.length) return []
  const notes = index
    .map(({ p, nom, famille, corps }) => {
      let score = 0
      for (const m of mots) {
        const re = new RegExp(`\\b${m}`)
        if (re.test(nom)) score += 4
        if (re.test(famille)) score += 2
        if (re.test(corps)) score += 1
      }
      return { p, score }
    })
    .filter((r) => r.score >= 2)
    .sort((a, b) => b.score - a.score)
  // Seules les fiches proches de la meilleure : pas de liste « au cas où »
  const seuil = Math.max(2, (notes[0]?.score ?? 0) * 0.6)
  return notes
    .filter((r) => r.score >= seuil)
    .slice(0, 3)
    .map((r) => r.p)
}

/* Épaisseur d'un tube PVC-U pression lue dans le tableau de la fiche : « tube 225 PN25 », « Ø110 en PN 16 » */
const pression = produits.find((p) => p.slug === 'pvc-u-pression')
const MOTS_TUBE = new Set(['tube', 'tubes', 'tuyau', 'tuyaux', 'pvc', 'pression', 'epaisseur', 'paroi', 'thickness', 'wall', 'pipe', 'pipes', 'diametre', 'diameter', 'mm', 'bar', 'bars'])

function epaisseur(q: string, lang: Locale): string | null {
  const t = pression?.tableau
  if (!t) return null
  const m = q.match(/\bpn\s*(\d+)(\s5\b)?/)
  const pn = m ? `PN${m[1]}${m[2] ? ',5' : ''}` : null
  const demande = pn || /\b(epaisseur|paroi|thickness|wall)\b/.test(q)
  if (!demande) return null
  const nombres: string[] = q.replace(/\bpn\s*\d+(\s5\b)?/g, ' ').match(/\b\d{2,3}\b/g) ?? []
  const ligne = t.lignes.find((l) => nombres.includes(l[0]))
  if (!ligne) return null
  const fiche = `/${lang}/produits/pvc-u-pression`
  const pns = t.colonnes.slice(1)
  const fr = lang === 'fr'
  const valeur = (k: number) => (t.aConfirmer?.includes(`${ligne[0]}|${pns[k]}`) ? null : ligne[k + 1])
  const k = pn ? pns.indexOf(pn) : -1
  if (pn && k >= 0) {
    const v = valeur(k)
    if (v === null)
      return fr
        ? `Tube PVC-U pression Ø${ligne[0]} en ${pn} : l’épaisseur est en cours de vérification avec SIPPEC. Le service commercial vous la confirme au ${commercial}, ou dans une [demande de devis](/fr/devis?produit=pvc-u-pression).`
        : `PVC-U pressure pipe Ø${ligne[0]} ${pn}: the wall thickness is being checked with SIPPEC. The sales team will confirm it on ${commercial}, or in a [quote request](/en/devis?produit=pvc-u-pression).`
    if (v === '–')
      return fr
        ? `Le tube PVC-U pression Ø${ligne[0]} n’est pas fabriqué en ${pn}. Les pressions disponibles sont sur la [fiche technique](${fiche}).`
        : `The PVC-U pressure pipe Ø${ligne[0]} is not made in ${pn}. Available pressures are on the [data sheet](${fiche}).`
    return fr
      ? `Tube PVC-U pression Ø${ligne[0]} en ${pn} : paroi de ${v} mm, d’après la [fiche technique](${fiche}).`
      : `PVC-U pressure pipe Ø${ligne[0]} ${pn}: ${v.replace(',', '.')} mm wall, from the [data sheet](${fiche}).`
  }
  // Diamètre sans pression : toutes les épaisseurs de la ligne
  const liste = pns
    .map((p, j) => {
      const v = valeur(j)
      if (v === '–') return null
      return `${p} ${v === null ? (fr ? 'à confirmer' : 'to be confirmed') : `${fr ? v : v.replace(',', '.')} mm`}`
    })
    .filter(Boolean)
    .join(', ')
  return fr
    ? `Tube PVC-U pression Ø${ligne[0]}, épaisseur de paroi selon la pression : ${liste}. Détail sur la [fiche technique](${fiche}).`
    : `PVC-U pressure pipe Ø${ligne[0]}, wall thickness by pressure: ${liste}. Details on the [data sheet](${fiche}).`
}

const commercial = servicesContact.find((s) => s.id === 'commercial')?.tel ?? contact.commercial

const TEXTES = {
  fr: {
    prix: `Les prix ne sont pas publiés en ligne : ils dépendent des quantités, du conditionnement et du lieu de livraison. Faites une demande de devis, le service commercial vous répond sous 24 heures ouvrées : [Demander un devis](/fr/devis). Vous pouvez aussi appeler le ${commercial}.`,
    devis: `Pour un devis, décrivez votre besoin et joignez vos plans ou métrés ici : [Demander un devis](/fr/devis). Réponse sous 24 heures ouvrées, par le service local ou le service export selon votre pays.`,
    contact: `SIPPEC, ${contact.adresse.join(', ')}. Standard ${contact.standard}, service commercial ${commercial}, e-mail ${contact.email}. Tous les services : [Contacts](/fr/contact).`,
    export: `SIPPEC livre aussi ${paysExport.map((p) => p.fr).join(', ')}. Le service export vous répond : [Service commercial et export](/fr/contact#export), ou faites directement une [demande de devis](/fr/devis).`,
    reclamation: `Je peux prendre votre réclamation ici, question par question : touchez « Faire une réclamation guidée » juste en dessous. Gardez le produit, relevez son numéro de lot (BN) et préparez quelques photos. Vous recevez un numéro R-… et le service qualité répond sous 72 heures ouvrées. Le formulaire est aussi sur la page [Contact](/fr/contact#reclamation).`,
    emploi: `Les offres en cours et la candidature spontanée sont sur la page [Carrières](/fr/carrieres).`,
    academie: `La SIPPEC Académie forme gratuitement peintres et plombiers, en Côte d’Ivoire et au Burkina Faso : [SIPPEC Académie](/fr/academie).`,
    fiches: `Les fiches techniques disponibles se téléchargent en PDF, sans inscription ; les certificats s’obtiennent sur demande : [Fiches et certificats](/fr/documents).`,
    couleur: `Essayez les teintes sur un mur ou une façade et téléchargez la fiche couleur avec le [simulateur de couleurs](/fr/simulateur). La référence Pantone exacte est communiquée par le service commercial.`,
    quantite: `La [calculette peinture](/fr/calculette) donne les quantités de fixateur, d’enduit et de peinture à partir des dimensions de vos murs.`,
    trouve: 'Voici ce que je trouve dans le catalogue SIPPEC :',
    suite: 'Chaque page produit donne la fiche technique. Pour les quantités et un prix, [demandez un devis](/fr/devis).',
    rien: `Je n’ai pas trouvé de produit correspondant. Essayez avec un usage (« eau potable », « façade », « carrelage ») ou un nom de produit (« Royal », « PEHD », « Starcol »). Vous pouvez aussi [choisir votre produit en quelques questions](/fr/trouver) ou appeler le service commercial au ${commercial}.`,
    bonjour: 'Bonjour. Je réponds aux questions sur les produits SIPPEC : usages, caractéristiques, fiches techniques, mise en œuvre. Que préparez-vous ?',
  },
  en: {
    prix: `Prices are not published online: they depend on quantities, packaging and delivery location. Request a quote and the sales team answers within 24 working hours: [Request a quote](/en/devis). You can also call ${commercial}.`,
    devis: `For a quote, describe your need and attach your plans or quantities here: [Request a quote](/en/devis). Answer within 24 working hours, from the local or export team depending on your country.`,
    contact: `SIPPEC, ${contact.adresse.join(', ')}. Switchboard ${contact.standard}, sales ${commercial}, e-mail ${contact.email}. All departments: [Contacts](/en/contact).`,
    export: `SIPPEC also delivers to ${paysExport.map((p) => p.en).join(', ')}. The export team will answer: [Sales and export](/en/contact#export), or send a [quote request](/en/devis).`,
    reclamation: `I can take your claim here, one question at a time: tap “Make a guided claim” just below. Keep the product, note its batch number (BN) and get a few photos ready. You receive an R-… number and the quality team answers within 72 working hours. The form is also on the [Contact](/en/contact#reclamation) page.`,
    emploi: `Current openings and unsolicited applications are on the [Careers](/en/carrieres) page.`,
    academie: `The SIPPEC Academy trains painters and plumbers for free, in Côte d’Ivoire and Burkina Faso: [SIPPEC Academy](/en/academie).`,
    fiches: `Available data sheets download as PDFs, no sign-up; certificates are sent on request: [Data sheets and certificates](/en/documents).`,
    couleur: `Try colours on a wall or a façade and download the colour card with the [colour simulator](/en/simulateur). The exact Pantone reference comes from the sales team.`,
    quantite: `The [paint calculator](/en/calculette) gives the quantities of primer, filler and paint from your wall dimensions.`,
    trouve: 'Here is what I found in the SIPPEC catalogue:',
    suite: 'Each product page has the data sheet. For quantities and a price, [request a quote](/en/devis).',
    rien: `I could not find a matching product. Try a use (“drinking water”, “façade”, “tiling”) or a product name (“Royal”, “HDPE”, “Starcol”). You can also [find your product in a few questions](/en/trouver) or call the sales team on ${commercial}.`,
    bonjour: 'Hello. I answer questions about SIPPEC products: uses, specifications, data sheets, application. What are you working on?',
  },
}

const INTENTIONS: [keyof (typeof TEXTES)['fr'], RegExp][] = [
  ['prix', /\b(prix|tarif|tarifs|cout|couts|coute|combien coute|cher|remise|promo|price|prices|cost|costs|how much|cheap|discount|fcfa|cfa)\b/],
  ['reclamation', /\b(reclamation|reclamer|plainte|defaut|defectueux|defectueuse|probleme|garantie|abime|abimee|abimes|casse|cassee|fissure|fissures|fuite|fuit|cloque|cloques|ecaille|decolle|rembourser|remboursement|claim|complaint|defect|faulty|warranty|damaged|broken|leak|leaking|cracked|refund)\b/],
  ['emploi', /\b(emploi|recrutement|recrute|stage|stagiaire|carriere|candidature|cv|job|jobs|career|careers|hiring|internship)\b/],
  ['academie', /\b(academie|formation|former|apprendre|academy|training)\b/],
  ['export', /\b(export|exportez|burkina|mali|benin|niger|togo|guinee|congo|rdc|ouagadougou|bamako|lome|niamey|cotonou|kinshasa|brazzaville|bissau)\b/],
  ['couleur', /\b(couleur|couleurs|teinte|teintes|nuancier|pantone|colour|color|colours|colors|shade)\b/],
  ['quantite', /\b(quantite|combien de (litres|pots|seaux|kg)|surface|m2|calcul|calculer|calculette|quantity|how many|calculator)\b/],
  ['fiches', /\b(fiche|fiches|pdf|certificat|certificats|documentation|datasheet|data sheet|certificate)\b/],
  ['devis', /\b(devis|commander|commande|acheter|achat|livraison|quote|order|buy|purchase|delivery)\b/],
  ['contact', /\b(contact|contacter|telephone|appeler|numero|adresse|email|mail|joindre|phone|call|address|where)\b/],
]

/** Réponse locale à la dernière question, en texte avec liens Markdown relatifs. */
export function reponseLocale(question: string, lang: Locale): string {
  const t = TEXTES[lang]
  const q = norme(question)
  const salutation = /^(bonjour|salut|bonsoir|hello|hi|hey)\b/.test(q.trim()) && q.trim().split(/\s+/).length < 4
  if (!q.trim() || salutation) return t.bonjour

  const intentions = INTENTIONS.filter(([, re]) => re.test(q)).map(([k]) => k)
  const parties: string[] = []
  // Le prix d'abord s'il est demandé : jamais de chiffre, le devis
  if (intentions.includes('prix')) parties.push(t.prix)
  const cote = epaisseur(q, lang)
  if (cote) parties.push(cote)
  // Une épaisseur trouvée : les mots du tube ne servent plus à chercher des fiches
  const trouves = chercher(question, cote ? MOTS_TUBE : undefined)

  if (trouves.length && !intentions.includes('emploi')) {
    parties.push(t.trouve)
    const sep = lang === 'fr' ? ' : ' : ': '
    parties.push(
      trouves
        .map((p) => {
          const l = localiser(p, lang)
          return `- [${l.nom}](/${lang}/produits/${p.slug})${sep}${l.resume}`
        })
        .join('\n'),
    )
  }
  // Au plus une autre réponse fixe (deux sans fiche trouvée)
  const fixes = intentions.includes('prix') || cote ? [] : intentions.slice(0, trouves.length ? 1 : 2)
  for (const k of fixes) parties.push(t[k])
  if (trouves.length && !fixes.length && !intentions.includes('prix')) parties.push(t.suite)
  if (!parties.length) parties.push(t.rien)
  return parties.join('\n\n')
}
