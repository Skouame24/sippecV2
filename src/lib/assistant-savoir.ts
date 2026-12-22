/*
  Base de connaissances de l'assistant : tout ce que l'assistant a le droit de dire vient d'ici.
  Le texte est construit une fois, à partir des mêmes contenus que le site (catalogue, solutions,
  entreprise, services). Il ne contient aucun prix : SIPPEC n'en publie pas.
*/
import { produits, univers, zones } from '@/content/catalogue'
import { solutions, destinations } from '@/content/solutions'
import { certifications, chiffres, contact, distinctions, enCours, jalons, paysExport } from '@/content/entreprise'
import { services, servicesContact, engagements, etapesReclamation, offres } from '@/content/site'

const nomZone = Object.fromEntries(zones.map((z) => [z.id, z.nom.fr]))
const nomUnivers = Object.fromEntries(univers.map((u) => [u.id, u.nom.fr]))
const nomProduit = Object.fromEntries(produits.map((p) => [p.slug, p.nom]))

const INFOS: Record<string, string> = {
  aspect: 'Aspect',
  dilution: 'Dilution',
  rendement: 'Rendement',
  format: 'Conditionnement',
  support: 'Supports',
  sechage: 'Séchage',
  preparation: 'Préparation',
  application: 'Application',
}

function ficheProduit(p: (typeof produits)[number]) {
  const l: string[] = [`### ${p.nom} (réf. ${p.slug})`]
  l.push(`Métier : ${nomUnivers[p.univers]}. Famille : ${p.famille}.`)
  if (p.zones.length) l.push(`Postes de chantier : ${p.zones.map((z) => nomZone[z]).join(', ')}.`)
  if (p.espaces.length) l.push(`Usage : ${p.espaces.map((e) => (e === 'interieur' ? 'intérieur' : 'extérieur')).join(' et ')}.`)
  l.push(p.resume)
  if (p.caracteristiques?.length) l.push('Caractéristiques : ' + p.caracteristiques.map(([k, v]) => `${k} : ${v}`).join(' ; ') + '.')
  const infos = Object.entries(p.infos).filter(([, v]) => v)
  if (infos.length) l.push('Mise en œuvre : ' + infos.map(([k, v]) => `${INFOS[k] ?? k} : ${v}`).join(' ; ') + '.')
  if (p.usages?.length) l.push('Applications : ' + p.usages.join(' ; ') + '.')
  if (p.normes?.length) l.push('Normes et agréments : ' + p.normes.join(', ') + '.')
  if (p.systeme.length) l.push('Système conseillé : ' + p.systeme.map((s) => s.etape).join(' → ') + '.')
  if (p.tableau) {
    l.push(`Tableau « ${p.tableau.titre} » : colonnes ${p.tableau.colonnes.join(' | ')}.`)
    for (const ligne of p.tableau.lignes) l.push('  ' + ligne.join(' | '))
    if (p.tableau.note) l.push(`  Note : ${p.tableau.note}`)
  }
  l.push(`Page produit : /{lang}/produits/${p.slug}` + (p.fiche.disponible ? ` ; fiche technique PDF : /fiches/${p.slug}.pdf` : ' ; fiche PDF sur demande au service commercial'))
  return l.join('\n')
}

function arbreSolutions() {
  const l: string[] = []
  for (const d of destinations) {
    l.push(`## ${d.titre.fr}`)
    for (const u of univers) {
      for (const c of solutions[u.id][d.id]) {
        l.push(`- ${nomUnivers[u.id]} › ${c.nom.fr} (page : /{lang}/solutions/${d.id}#${u.id}-${c.id})`)
        for (const s of c.sous) l.push(`  - ${s.nom.fr} : ${s.produits.map((x) => nomProduit[x] ?? x).join(', ')}`)
      }
    }
  }
  return l.join('\n')
}

function entreprise() {
  return [
    `SIPPEC est un complexe industriel ivoirien installé dans la zone industrielle de Yopougon (Abidjan), sur ${chiffres.surface}. Trois métiers : plasturgie (tubes), peinture et finition (plâtres, plaques, colles ; nouveau métier).`,
    `${chiffres.salaries} salariés, ${chiffres.distributeurs} distributeurs, ${chiffres.vehicules} véhicules de livraison, ${chiffres.academiciens} artisans formés par la SIPPEC Académie.`,
    'Histoire : ' + jalons.map((j) => `${j.annee} : ${j.texte.fr}`).join(' '),
    'Certifications : ' + certifications.map((c) => `${c.nom} (${c.objet.fr}, ${c.organisme})`).join(' ; ') + '.',
    'En cours : ' + enCours.map((e) => e.fr).join(' ; ') + '.',
    'Distinctions : ' + distinctions.map((d) => d.fr).join(' ; ') + '.',
    'Export : SIPPEC livre aussi ' + paysExport.map((p) => p.fr).join(', ') + '. Le service commercial export traite ces demandes.',
    `Adresse : ${contact.adresse.join(', ')}. Standard : ${contact.standard}. E-mail : ${contact.email}.`,
    'Services joignables : ' + servicesContact.map((s) => `${s.nom.fr} ${s.tel} (${s.texte.fr})`).join(' ; ') + '.',
  ].join('\n')
}

function outils() {
  return [
    ...services.map((s) => `- ${s.nom.fr} : ${s.texte.fr} Page : /{lang}${s.href}`),
    '- Demande de devis : /{lang}/devis. Formulaire avec pièces jointes (plans, métrés), orienté vers le service local (Côte d’Ivoire) ou export. Réponse sous 24 heures ouvrées.',
    '- Contact par service : /{lang}/contact. Service commercial et export : /{lang}/contact#export.',
    '- Carrières : /{lang}/carrieres (offres en cours : ' + offres.map((o) => o.titre.fr).join(', ') + ' ; candidature spontanée possible).',
    '- Actualités : /{lang}/actualites, relayées sur la chaîne WhatsApp SIPPEC.',
    '- Engagements : ' + engagements.map((e) => `${e.nom.fr} : ${e.texte.fr}`).join(' '),
    '- Réclamation : ' + etapesReclamation.map((e, i) => `${i + 1}. ${e.titre.fr} : ${e.texte.fr}`).join(' ') + ' Formulaire : /{lang}/contact#reclamation (aussi sur /{lang}/garanties#reclamation). L’assistant propose aussi une réclamation guidée, question par question, avec le bouton « Faire une réclamation guidée ».',
    '- Système mur intérieur conseillé : 1 couche de Fixoprim (fixateur), 2 couches d’enduit pâte P77, 2 couches croisées de Royal Vinylique Mat.',
  ].join('\n')
}

let cache: string | null = null

/** Texte de référence complet (stable : sert de préfixe mis en cache côté API). */
export function savoir() {
  if (cache) return cache
  cache = [
    '# L’entreprise',
    entreprise(),
    '# Outils et services du site',
    outils(),
    '# Solutions par destination (arborescence du site)',
    arbreSolutions(),
    `# Catalogue (${produits.length} produits)`,
    ...univers.map((u) => [`## ${u.nom.fr}`, ...produits.filter((p) => p.univers === u.id).map(ficheProduit)].join('\n\n')),
  ].join('\n\n')
  return cache
}
