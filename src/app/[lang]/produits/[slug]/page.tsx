import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { univers, produits, poids, urlFiche, mini, type Medias } from '@/content/catalogue'
import { solutions, destinations } from '@/content/solutions'
import { localiser, nomNorme } from '@/content/traductions'
import { ancre } from '@/lib/vues'
import { cotesDe } from '@/content/cotes'
import BoutonAssistant from '@/components/site/BoutonAssistant'
import FicheCotee from '@/components/da/FicheCotee'
import TubeMarque from '@/components/da/TubeMarque'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'
import GrilleProduits from '@/components/peinture/GrilleProduits'
import RailSections from '@/components/peinture/RailSections'
import ScenesPeinture from '@/components/peinture/ScenesPeinture'
import { carteProduit, potRecadre } from '@/lib/peinture'
import { VUES_PRODUIT } from '@/content/scenes'
import { KAKEMONOS } from '@/content/kakemonos'
import VideoLecteur from '@/components/site/VideoLecteur'
import Section from '@/components/site/Section'
import Fil from '@/components/site/Fil'
import DevisCollant from '@/components/site/DevisCollant'
import { canon, jsonFil, ld, SITE } from '@/lib/seo'

const L = {
  produits: { fr: 'Produits', en: 'Products' },
  fiche: { fr: 'Télécharger la fiche technique', en: 'Download the data sheet' },
  bientot: { fr: 'Fiche technique bientôt en ligne', en: 'Data sheet coming soon' },
  devis: { fr: 'Demander un devis pour ce produit', en: 'Request a quote for this product' },
  caracteristiques: { fr: 'Caractéristiques', en: 'Specifications' },
  usages: { fr: 'Usages', en: 'Uses' },
  normes: { fr: 'Normes et certifications', en: 'Standards and certifications' },
  marquage: { fr: 'Marquage imprimé sur le tube', en: 'Marking printed on the pipe' },
  marquageNote: {
    fr: 'Exemple de référence. Chaque tube porte aussi la date et l’heure de sa production.',
    en: 'Reference example. Every pipe also carries its production date and time.',
  },
  source: { fr: 'Source : fiche technique SIPPEC', en: 'Source: SIPPEC data sheet' },
  aConfirmer: { fr: 'à confirmer', en: 'to be confirmed' },
  noteConfirmer: { fr: '« À confirmer » : valeur en cours de vérification avec SIPPEC.', en: '“To be confirmed”: value being checked with SIPPEC.' },
  memeFamille: { fr: 'Dans la même famille', en: 'In the same family' },
  pdfFr: { fr: '', en: 'The PDF data sheet is in French.' },
  ouUtiliser: { fr: 'Où l’utiliser', en: 'Where to use it' },
  question: { fr: 'Poser une question sur ce produit', en: 'Ask about this product' },
  questionTexte: { fr: 'Pour quel support convient {p} ? Quel rendement et quelle préparation ?', en: 'Which surfaces is {p} suited to? What coverage and preparation?' },
  video: { fr: 'Vidéo de démonstration', en: 'Demo video' },
  vue: { fr: 'vue', en: 'view' },
  miseEnOeuvre: { fr: 'Mise en œuvre', en: 'Application' },
  systeme: { fr: 'Le système conseillé', en: 'Recommended system' },
  railFiche: { fr: 'Le produit', en: 'The product' },
  railMarquage: { fr: 'Le marquage', en: 'The marking' },
  railTableau: { fr: 'Les dimensions', en: 'Dimensions' },
  rendement: { fr: 'Rendement', en: 'Coverage' },
  cote: { fr: 'À retenir', en: 'Key figure' },
  fichePdf: { fr: 'Fiche PDF', en: 'PDF sheet' },
  systemeIntro: { fr: 'L’ordre d’application indiqué par SIPPEC pour ce produit.', en: 'The application order SIPPEC gives for this product.' },
  espaces: { interieur: { fr: 'Intérieur', en: 'Interior' }, exterieur: { fr: 'Extérieur', en: 'Exterior' } },
  format: { fr: 'Conditionnement', en: 'Packaging' },
  tubeLabel: { fr: 'Le tube en 3D, avec son marquage imprimé', en: 'The pipe in 3D, with its printed marking' },
  ext: { fr: 'diamètre extérieur', en: 'outside diameter' },
  paroi: { fr: 'épaisseur de paroi', en: 'wall thickness' },
  emboiture: { fr: 'Emboîture', en: 'Socket' },
  emboitureTexte: { fr: 'pour l’assemblage', en: 'for jointing' },
  rejouer: { fr: 'Rejouer l’impression', en: 'Replay the printing' },
  filmSur: { fr: 'Le produit en une minute', en: 'The product in one minute' },
  filmTitre: { fr: 'L’usage, les points clés, la gamme.', en: 'The use, the key points, the range.' },
  filmTexte: {
    fr: 'Le film du catalogue plasturgie SIPPEC\u00a0: où le produit se pose, ce qui le distingue et la gamme fabriquée à Yopougon.',
    en: 'The SIPPEC pipe catalogue film: where the product goes, what sets it apart and the range made in Yopougon.',
  },
  filmLire: { fr: 'Voir le film', en: 'Watch the film' },
  filmDuree: { fr: 'Durée', en: 'Length' },
  railFilm: { fr: 'En vidéo', en: 'On video' },
  filmNote: { fr: 'Les valeurs de la fiche technique font foi.', en: 'The data sheet values prevail.' },
  marquageTitre: { fr: 'Le marquage, imprimé en sortie d’extrudeuse.', en: 'The marking, printed as the pipe leaves the extruder.' },
}

const LIBELLES_INFOS: Record<keyof Medias['infos'], { fr: string; en: string }> = {
  aspect: { fr: 'Aspect', en: 'Appearance' },
  support: { fr: 'Supports', en: 'Surfaces' },
  preparation: { fr: 'Préparation du support', en: 'Surface preparation' },
  dilution: { fr: 'Dilution', en: 'Thinning' },
  application: { fr: 'Application', en: 'Application' },
  rendement: { fr: 'Rendement', en: 'Coverage' },
  sechage: { fr: 'Séchage', en: 'Drying' },
  format: { fr: 'Conditionnement', en: 'Packaging' },
}

/** Recolle les lignes coupées par l'extraction PDF et retire l'intitulé répété (« Rendement : ») */
/*
  « Intérieur,Mat,Mur » : étiquettes des filtres de l'ancien site. On en fait une phrase
  (« Murs, en intérieur »), sans les mots d'aspect (mat, brillant) qui ont leur propre rubrique.
*/
const LIEUX: Record<string, { fr: string; en: string }> = {
  intérieur: { fr: 'intérieur', en: 'indoors' }, interior: { fr: 'intérieur', en: 'indoors' },
  extérieur: { fr: 'extérieur', en: 'outdoors' }, exterior: { fr: 'extérieur', en: 'outdoors' },
}
const SURFACES: Record<string, { fr: string; en: string }> = {
  mur: { fr: 'murs', en: 'walls' }, walls: { fr: 'murs', en: 'walls' },
  façade: { fr: 'façades', en: 'façades' }, façades: { fr: 'façades', en: 'façades' },
  boiserie: { fr: 'bois', en: 'wood' }, woodwork: { fr: 'bois', en: 'wood' },
  métal: { fr: 'métal', en: 'metal' }, metal: { fr: 'métal', en: 'metal' },
  cartons: { fr: 'carton', en: 'cardboard' }, cardboard: { fr: 'carton', en: 'cardboard' },
  'papier & textile': { fr: 'papier et textile', en: 'paper and textile' }, 'paper & textile': { fr: 'papier et textile', en: 'paper and textile' },
}
function phraseSupports(v: string, lang: Locale) {
  const tags = v.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
  const et = lang === 'fr' ? ' et ' : ' and '
  const liste = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')}${et}${l[l.length - 1]}` : l.join(''))
  const lieux = [...new Set(tags.map((t) => LIEUX[t]?.[lang]).filter(Boolean) as string[])]
  const surfaces = [...new Set(tags.map((t) => SURFACES[t]?.[lang]).filter(Boolean) as string[])]
  const ou = lieux.length ? (lang === 'fr' ? `en ${liste(lieux)}` : liste(lieux)) : ''
  const phrase = surfaces.length ? liste(surfaces) + (ou ? `, ${ou}` : '') : ou
  return phrase ? phrase[0].toUpperCase() + phrase.slice(1) : ''
}

function nettoyer(t: string) {
  return t
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .reduce<string[]>((acc, l) => {
      if (acc.length && /^[a-zà-ÿ(0-9]/.test(l) && !/^\d+\s*(kg|l|g)\b/i.test(l)) acc[acc.length - 1] += ' ' + l
      else acc.push(l)
      return acc
    }, [])
    .map((l, i) => (i === 0 ? l.replace(/^(rendement pratique|rendement|aspect|couleurs?|practical coverage|coverage)\s*:\s*/i, '') : l))
    .join('\n')
    // Espace après la virgule, sauf dans un nombre décimal (0,05)
    .replace(/,(?=\S)/g, (v, i: number, s: string) => (/\d/.test(s[i - 1] ?? '') && /\d/.test(s[i + 1] ?? '') ? v : ', '))
}

export function generateStaticParams() {
  return produits.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/produits/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params
  const p = produits.find((x) => x.slug === slug)
  if (!hasLocale(lang) || !p) return {}
  const l = localiser(p, lang)
  return { ...canon(lang, `/produits/${p.slug}`), title: l.nom, description: l.resume }
}

/** Teinte du tube 3D et de son marquage, d'après la description du produit */
const TEINTES: Record<string, { couleur: string; encre: string }> = {
  pehd: { couleur: '#1E2023', encre: '#EEF0EC' },
  'tube-crepine-forage': { couleur: '#2F5FB8', encre: '#EEF0EC' },
}

/** « 110 × 6,6 » dans le marquage : diamètre et épaisseur réels du tube de référence */
const dimensions = (m?: string) => {
  const r = m?.match(/(\d+)\s*×\s*(\d+(?:,\d+)?)/)
  return r ? { D: r[1], e: r[2] } : undefined
}

export default async function FicheProduit({ params }: PageProps<'/[lang]/produits/[slug]'>) {
  const { lang, slug } = await params
  const p = produits.find((x) => x.slug === slug)
  if (!hasLocale(lang) || !p) notFound()
  const d = await getDictionary(lang)
  const u = univers.find((x) => x.id === p.univers)!
  const voisins = produits.filter((x) => x.famille === p.famille && x.univers === p.univers && x.slug !== p.slug)
  const l = localiser(p, lang)
  // Cases du tableau à confirmer par SIPPEC (« ligne|colonne »)
  const aConfirmer = new Set(l.tableau?.aConfirmer)
  const colonnes = l.tableau?.colonnes ?? []
  const cotes = cotesDe(p, lang, l.caracteristiques)
  const dims = dimensions(p.marquage)
  const teinte = TEINTES[p.slug]
  // Les solutions (destination, catégorie, sous-catégorie) qui citent ce produit
  const ou = univers.flatMap((uu) =>
    destinations.flatMap((dd) =>
      solutions[uu.id][dd.id].flatMap((c) =>
        c.sous
          .filter((ss) => ss.produits.includes(p.slug))
          .map((ss) => ({
            cle: `${dd.id}-${uu.id}-${c.id}-${ss.id}`,
            href: chemin(lang, `/solutions/${dd.id}#${ancre(uu.id, c.id, ss.id)}`),
            nom: [tr(dd.nom, lang), tr(c.nom, lang), c.sous.length > 1 ? tr(ss.nom, lang) : ''].filter(Boolean).join(' / '),
          })),
      ),
    ),
  )
  // Sans packshot, le pot recadré de la vitrine Peintures sert de première vue
  const pot = p.packshot ? undefined : potRecadre(p.slug)
  const film = KAKEMONOS[p.slug]
  const images = [
    ...(p.packshot ? [p.packshot] : pot ? [pot] : []),
    ...p.images.filter((src) => src !== p.packshot),
  ].map((src) => ({ type: 'image' as const, src }))
  // Les scènes de chantier viennent juste après la première vue
  const photos = (VUES_PRODUIT[p.slug] ?? []).map((src) => ({ type: 'photo' as const, src }))
  const medias = [...images.slice(0, 1), ...photos, ...images.slice(1)]
  const videos = p.videos.map((src) => ({ type: 'video' as const, src, poster: src.replace(/\.mp4$/, '.jpg') }))
  const infos = (Object.keys(LIBELLES_INFOS) as (keyof Medias['infos'])[]).filter((k) => l.infos[k] && k !== 'format' && (k !== 'support' || phraseSupports(l.infos[k]!, lang)))

  // Données structurées : le produit (sans prix, tout passe par le devis) et son fil d'Ariane
  const jsonProduit = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: l.nom,
    description: l.resume,
    category: l.famille,
    brand: { '@type': 'Brand', name: 'SIPPEC' },
    manufacturer: { '@type': 'Organization', name: 'SIPPEC', url: SITE },
    url: `${SITE}${chemin(lang, `/produits/${p.slug}`)}`,
    ...(images[0] ? { image: `${SITE}${images[0].src}` } : {}),
  }
  const fil = jsonFil(lang, [[lang === 'fr' ? 'Accueil' : 'Home', ''], [tr(u.nom, lang), `/metiers/${u.id}`], [l.nom, `/produits/${p.slug}`]])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonProduit)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(fil)} />
      <RailSections />
      <ScenesPeinture />
      <section className="conteneur pt-7 lg:pt-9 pb-[clamp(56px,7vw,104px)]" data-rail={L.railFiche[lang]} data-ton="clair">
        <Fil
          label={d.nav.fil}
          etapes={[
            { href: chemin(lang), nom: d.nav.accueilCourt },
            { href: chemin(lang, `/metiers/${u.id}`), nom: tr(u.nom, lang) },
            { href: chemin(lang, `/produits?metier=${u.id}&famille=${encodeURIComponent(p.famille)}`), nom: l.famille },
            { nom: l.nom },
          ]}
        />
        <div className="grille items-start mt-[clamp(24px,3vw,44px)]">
          <div className="lg:col-span-7">
            <FicheCotee nom={l.nom} logo={p.logo} cotes={cotes} medias={[...medias, ...videos]} libelles={{ video: L.video[lang], vue: L.vue[lang] }} />
          </div>
          <div className="lg:col-span-5 max-lg:mt-10 lg:pt-2">
            <p className="m-0 sur-page flex items-center gap-2.5">
              <span aria-hidden="true" className="size-2.5 rounded-[1px]" style={{ background: COULEUR_UNIVERS[u.id] }} />
              {tr(u.nom, lang)}, {l.famille}
            </p>
            <h1 className="t-section m-0 mt-4">{l.nom}</h1>
            <p className="chapo m-0 mt-6">{l.resume}</p>
            {p.espaces.length > 0 && (
              <ul className="mt-6 m-0 p-0 list-none flex flex-wrap gap-1.5">
                {p.espaces.map((e) => (
                  <li key={e} className="inline-flex items-center h-8 px-3 rounded-[2px] shadow-[inset_0_0_0_1px_var(--color-beton)] text-[14px] font-semibold">
                    {L.espaces[e][lang]}
                  </li>
                ))}
              </ul>
            )}
            {l.infos.format && (
              <p className="m-0 mt-5 text-[15px]">
                <span className="second">{L.format[lang]} : </span>
                {nettoyer(l.infos.format).replace(/\n/g, ' ')}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link id="devis-fiche" href={chemin(lang, `/devis?produit=${p.slug}`)} className="btn">
                {L.devis[lang]}
              </Link>
              {p.fiche.disponible ? (
                <a href={urlFiche(p.slug)} download className="btn btn-trait">
                  <span>
                    {L.fiche[lang]} <span className="font-normal second">PDF, {poids(p.fiche.octets)}</span>
                  </span>
                </a>
              ) : (
                <p className="m-0 second text-[14px]">{L.bientot[lang]}</p>
              )}
            </div>
            <BoutonAssistant question={L.questionTexte[lang].replace('{p}', l.nom)} className="cible mt-5 lien text-[15px] font-semibold">
              {L.question[lang]}
            </BoutonAssistant>
            {p.fiche.disponible && L.pdfFr[lang] && <p className="mt-3 mb-0 text-[14px] second">{L.pdfFr[lang]}</p>}
            {ou.length > 0 && (
              <div className="mt-9">
                <h2 className="t-titre m-0">{L.ouUtiliser[lang]}</h2>
                <ul className="mt-3 m-0 p-0 list-none">
                  {ou.map((o) => (
                    <li key={o.cle} className="border-t border-trait last:border-b">
                      <Link href={o.href} className="block py-3 text-[15px] hover:bg-blanc hover:pl-2 transition-[padding,background-color] duration-300">
                        {o.nom}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {film && (
        <Section fond="blanc" className="bande" aria-labelledby="titre-film" data-rail={L.railFilm[lang]} data-ton="clair">
          <div className="conteneur grille items-center">
            <div className="lg:col-span-5" data-revele>
              <p className="sur-page m-0">{L.filmSur[lang]}</p>
              <h2 id="titre-film" className="t-section m-0 mt-4">
                {L.filmTitre[lang]}
              </h2>
              <p className="chapo m-0 mt-6">{L.filmTexte[lang]}</p>
              <p className="m-0 mt-6 text-[14px] second">
                {L.filmDuree[lang]} <span className="num">{film.duree}</span> · {L.filmNote[lang]}
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 max-lg:mt-10" data-revele style={{ ['--i' as string]: 1 }}>
              <div className="film-kakemono">
                <VideoLecteur src={film.src} poster={film.poster} titre={`${l.nom} · ${L.filmSur[lang]}`} lire={L.filmLire[lang]} />
              </div>
            </div>
          </div>
        </Section>
      )}

      {p.marquage && dims && (
        <Section fond="blanc" className="bande" aria-labelledby="titre-marquage" data-rail={L.railMarquage[lang]} data-ton="clair">
          <div className="conteneur">
            <div className="grille items-end">
              <h2 id="titre-marquage" className="t-section m-0 lg:col-span-7">
                {L.marquageTitre[lang]}
              </h2>
              <div className="lg:col-span-4 lg:col-start-9 max-lg:mt-5">
                <p className="marquage m-0 text-[13px] leading-relaxed break-words">{p.marquage}</p>
                <p className="m-0 mt-2 text-[14px] second">{L.marquageNote[lang]}</p>
              </div>
            </div>
            <TubeMarque
              className="h-[clamp(300px,38vw,560px)] max-lg:-mx-[var(--marge)]"
              cadrage="centre"
              repli={p.slug === 'pvc-u-pression' ? 'tube-fiche' : undefined}
              label={`${L.tubeLabel[lang]} : ${p.marquage}`}
              texte={p.marquage}
              couleur={teinte?.couleur}
              encre={teinte?.encre}
              rejouer={L.rejouer[lang]}
              cotes={{
                diametre: `Ø ${dims.D} mm`,
                diametreLegende: L.ext[lang],
                paroi: `${dims.e} mm`,
                paroiLegende: L.paroi[lang],
                emboiture: L.emboiture[lang],
                emboitureLegende: L.emboitureTexte[lang],
              }}
            />
          </div>
        </Section>
      )}

      {p.marquage && !dims && (
        <Section fond="encre">
          <div className="conteneur py-6 grid gap-2 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10 md:items-baseline">
            <p className="m-0 text-[14px] text-[#c9cccc]">{L.marquage[lang]}</p>
            <div>
              <p className="marquage m-0 text-[14px] break-words">{p.marquage}</p>
              <p className="m-0 mt-1 text-[14px] text-[#c9cccc]">{L.marquageNote[lang]}</p>
            </div>
          </div>
        </Section>
      )}

      {l.systeme.length > 0 && (
        <Section fond="voile" className="bande" aria-labelledby="systeme-titre" data-rail={L.systeme[lang]} data-ton="clair">
        <div className="conteneur">
          <div className="grille items-end">
            <h2 id="systeme-titre" className="t-section m-0 lg:col-span-7">
              {L.systeme[lang]}
            </h2>
            <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.systemeIntro[lang]}</p>
          </div>
          <ol className="mt-[clamp(32px,4vw,56px)] m-0 p-0 list-none grid gap-x-[var(--gouttiere)] gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {l.systeme.map((e, k) => {
              const cible = produits.find((x) => x.images.includes(e.image))
              const contenu = (
                <>
                  <span className="block aspect-[4/3] bg-blanc overflow-hidden border border-trait transition-colors duration-300 group-hover:border-encre">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mini(e.image)} alt="" loading="lazy" className="size-full object-contain p-5 transition-transform duration-700 ease-[var(--ease-rigide)] group-hover:scale-[1.06] group-hover:-translate-y-1" />
                  </span>
                  <span className="flex items-baseline gap-3 mt-4 border-t border-encre pt-3">
                    <span className="num text-[1.6rem] leading-none text-orange-fonce">{k + 1}</span>
                    <span className="t-titre leading-tight group-hover:underline underline-offset-4 decoration-orange">{e.etape}</span>
                  </span>
                </>
              )
              return (
                <li key={k} data-revele="" style={{ ['--i' as string]: k }}>
                  {cible ? (
                    <Link href={chemin(lang, `/produits/${cible.slug}`)} className="group block">
                      {contenu}
                    </Link>
                  ) : (
                    <div>{contenu}</div>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </Section>
      )}

      {infos.length > 0 && (
        <Section fond="blanc" className="bande" aria-labelledby="mise-titre" data-rail={L.miseEnOeuvre[lang]} data-ton="clair">
          <div className="conteneur">
            <h2 id="mise-titre" className="t-section m-0">
              {L.miseEnOeuvre[lang]}
            </h2>
            <dl className="mt-[clamp(32px,4vw,56px)] m-0 columns-1 md:columns-2 lg:columns-3 gap-x-[var(--gouttiere)]">
              {infos.map((k) => (
                <div key={k} className="border-t border-encre pt-4 pb-6 mb-[var(--gouttiere)] break-inside-avoid">
                  <dt className="t-titre">{LIBELLES_INFOS[k][lang]}</dt>
                  <dd className="m-0 mt-3 text-[15px] leading-relaxed whitespace-pre-line">{k === 'support' ? phraseSupports(l.infos[k]!, lang) : nettoyer(l.infos[k]!)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>
      )}

      {(l.caracteristiques || l.usages || p.normes) && (
        <Section fond="platre" className="bande" aria-label={L.caracteristiques[lang]} data-rail={L.caracteristiques[lang]} data-ton="clair">
        <div className="conteneur grille items-start">
          {l.caracteristiques && (
            <div className="lg:col-span-7">
              <h2 className="t-bloc m-0">{L.caracteristiques[lang]}</h2>
              <dl className="mt-6 m-0 border-t border-encre">
                {l.caracteristiques.map(([k, v]) => (
                  <div key={k} className="grid gap-1 sm:grid-cols-[15rem_minmax(0,1fr)] py-3.5 border-b border-trait last:border-b-0">
                    <dt className="second text-[15px]">{k}</dt>
                    <dd className="m-0 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className="lg:col-span-4 lg:col-start-9 grid gap-12 content-start max-lg:mt-12">
            {l.usages && (
              <div>
                <h2 className="t-bloc m-0">{L.usages[lang]}</h2>
                <ul className="mt-6 m-0 p-0 list-none border-t border-encre">
                  {l.usages.map((x) => (
                    <li key={x} className="py-3 border-b border-trait text-[15px]">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {p.normes && (
              <div>
                <h2 className="t-bloc m-0">{L.normes[lang]}</h2>
                <ul className="mt-6 m-0 p-0 list-none flex flex-wrap gap-2">
                  {p.normes.map((x) => (
                    <li key={x} className="border border-encre px-3.5 py-2 font-titre font-semibold text-[1.1rem] leading-tight">
                      {nomNorme(x, lang)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>
      )}

      {l.tableau && (
        <section className="conteneur py-[clamp(56px,7vw,104px)]" aria-labelledby="tableau-titre" data-rail={L.railTableau[lang]} data-ton="clair">
          <h2 id="tableau-titre" className="t-bloc m-0">
            {l.tableau.titre}
          </h2>
          <div className="mt-6 overflow-x-auto border-t border-encre" tabIndex={0} role="region" aria-labelledby="tableau-titre">
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr>
                  {l.tableau.colonnes.map((c, i) => (
                    <th key={c} scope="col" className={`py-3 px-3 font-titre font-semibold text-[1.1rem] border-b border-trait whitespace-nowrap ${i ? 'text-right' : 'text-left'}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {l.tableau.lignes.map((ligne) => (
                  <tr key={ligne.join()} className="hover:bg-blanc">
                    {ligne.map((c, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="py-2.5 px-3 text-left num text-[1.05rem] border-b border-trait">
                          {c}
                        </th>
                      ) : (
                        <td key={i} className={`py-2.5 px-3 text-right tabular-nums border-b border-trait ${c === '–' ? 'text-beton' : ''}`}>
                          {aConfirmer.has(`${ligne[0]}|${colonnes[i]}`) ? <span className="text-[13.5px] second whitespace-nowrap">{L.aConfirmer[lang]}</span> : c}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 mb-0 text-[14px] second">
            {l.tableau.note ? `${l.tableau.note} ` : ''}
            {aConfirmer.size ? `${L.noteConfirmer[lang]} ` : ''}
            {L.source[lang]}.
          </p>
        </section>
      )}

      {voisins.length > 0 && (
        <section className="conteneur py-[clamp(72px,9vw,140px)]" aria-label={L.memeFamille[lang]} data-rail={L.memeFamille[lang]} data-ton="clair">
          <h2 className="t-section m-0 mb-[clamp(28px,3vw,44px)]">{L.memeFamille[lang]}</h2>
          <GrilleProduits
            cartes={voisins.map((v) => ({ ...carteProduit(v, lang), libelle: v.univers === 'peinture' ? L.rendement[lang] : L.cote[lang] }))}
            t={{ fiche: L.fichePdf[lang] }}
          />
        </section>
      )}
      <DevisCollant href={chemin(lang, `/devis?produit=${p.slug}`)} texte={L.devis[lang]} cible="devis-fiche" />
    </>
  )
}
