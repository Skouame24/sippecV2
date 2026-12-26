import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { profils, offres } from '@/content/site'
import { chiffres } from '@/content/entreprise'
import { envoyerCandidature } from '../formulaires'
import { textesFormulaire } from '@/lib/textes-formulaires'
import Fil from '@/components/site/Fil'
import Section from '@/components/site/Section'
import Formulaire, { type Champ } from '@/components/site/Formulaire'
import VideoAuto from '@/components/site/VideoAuto'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Travailler chez SIPPEC', en: 'Working at SIPPEC' },
  fil: { fr: 'Carrières', en: 'Careers' },
  intro: {
    fr: `${chiffres.salaries} personnes font tourner le complexe de Yopougon : production, laboratoires, maintenance, logistique et vente. Consultez nos offres ou envoyez une candidature spontanée.`,
    en: `${chiffres.salaries} people run the Yopougon complex: production, laboratories, maintenance, logistics and sales. See our openings or send an unsolicited application.`,
  },
  offres: { fr: 'Nos offres', en: 'Openings' },
  detail: { fr: 'Le détail des postes', en: 'The positions in detail' },
  introCourte: { fr: `${chiffres.salaries} personnes font tourner le complexe de Yopougon : production, laboratoires, maintenance, logistique et vente.`, en: `${chiffres.salaries} people run the Yopougon complex: production, labs, maintenance, logistics and sales.` },
  photoAlt: { fr: 'Équipe SIPPEC au travail sur un chantier de peinture', en: 'SIPPEC team at work on a painting job' },
  sur: { fr: `Recrutement · ${chiffres.salaries} salariés à Yopougon`, en: `Careers · ${chiffres.salaries} people in Yopougon` },
  spontanee: { fr: 'Candidature spontanée', en: 'Unsolicited application' },
  metiers: { fr: 'Les métiers du complexe', en: 'Jobs at the complex' },
  metiersTexte: {
    fr: 'De la ligne d’extrusion au laboratoire, des équipes qui fabriquent, contrôlent et livrent chaque jour.',
    en: 'From the extrusion line to the lab, teams that make, test and deliver every day.',
  },
  postuler: { fr: 'Postuler', en: 'Apply' },
  aucune: { fr: 'Aucune offre ouverte pour le moment : envoyez une candidature spontanée.', en: 'No openings right now: send an unsolicited application.' },
  candidature: { fr: 'Votre candidature', en: 'Your application' },
  candidatureTexte: {
    fr: 'Joignez votre CV en PDF. Le service des ressources humaines étudie chaque dossier et revient vers vous si votre profil correspond à un besoin.',
    en: 'Attach your CV as a PDF. Human resources review every application and will contact you if your profile matches a need.',
  },
  succes: {
    fr: 'Votre candidature est enregistrée. Le service des ressources humaines vous contacte si votre profil correspond à un poste.',
    en: 'Your application is recorded. Human resources will contact you if your profile matches a position.',
  },
}

const EXPERIENCES = [
  { valeur: 'Moins de 2 ans', fr: 'Moins de 2 ans', en: 'Under 2 years' },
  { valeur: '2 à 5 ans', fr: '2 à 5 ans', en: '2 to 5 years' },
  { valeur: '5 à 10 ans', fr: '5 à 10 ans', en: '5 to 10 years' },
  { valeur: 'Plus de 10 ans', fr: 'Plus de 10 ans', en: 'Over 10 years' },
]

function champs(lang: Locale, poste?: string): Champ[] {
  const fr = lang === 'fr'
  return [
    {
      nom: 'poste',
      label: fr ? 'Poste visé' : 'Position',
      type: 'select',
      requis: true,
      large: true,
      defaut: poste,
      options: [...offres.map((o) => ({ valeur: o.titre.fr, label: tr(o.titre, lang) })), { valeur: 'Candidature spontanée', label: L.spontanee[lang] }],
    },
    {
      nom: 'metier',
      label: fr ? 'Votre métier' : 'Your field',
      type: 'select',
      options: [...profils.map((p) => ({ valeur: p.nom.fr, label: tr(p.nom, lang) })), { valeur: 'Autre', label: fr ? 'Autre' : 'Other' }],
    },
    { nom: 'experience', label: fr ? 'Expérience' : 'Experience', type: 'select', options: EXPERIENCES.map((x) => ({ valeur: x.valeur, label: x[lang] })) },
    { nom: 'nom', label: fr ? 'Nom et prénom' : 'Full name', requis: true, autoComplete: 'name' },
    { nom: 'email', label: 'E-mail', type: 'email', requis: true, autoComplete: 'email' },
    { nom: 'telephone', label: fr ? 'Téléphone' : 'Phone', type: 'tel', requis: true, autoComplete: 'tel' },
    { nom: 'ville', label: fr ? 'Ville' : 'City', autoComplete: 'address-level2' },
    { nom: 'message', label: fr ? 'Quelques mots sur vous' : 'A few words about you', type: 'textarea' },
    { nom: 'cv', label: 'CV', type: 'file', requis: true, accept: 'application/pdf', aide: fr ? 'Un fichier PDF, 4 Mo au plus.' : 'One PDF file, 4 MB max.' },
  ]
}

export async function generateMetadata({ params }: PageProps<'/[lang]/carrieres'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/carrieres'), title: L.fil[lang], description: L.intro[lang] }
}

export default async function PageCarrieres({ params, searchParams }: PageProps<'/[lang]/carrieres'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const q = await searchParams
  const offre = offres.find((o) => o.slug === q.poste)

  return (
    <>
      {/* ── Début de page : les offres tout de suite, la photo d'équipe à droite (26/12/2026) ── */}
      <section className="hero-carrieres" data-ton="clair">
        <div className="hero-carrieres__texte">
          <Fil etapes={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]} label={d.nav.fil} />
          <div className="hero-carrieres__corps">
            <p className="sur-page">{L.sur[lang]}</p>
            <h1>{L.titre[lang]}</h1>
            <p className="hero-carrieres__intro">{L.introCourte[lang]}</p>
            <div id="offres" className="hero-carrieres__offres scroll-mt-24">
              <h2>
                {L.offres[lang]} <span className="num">{offres.length}</span>
              </h2>
              {offres.length === 0 ? (
                <p className="m-0 py-4 second">{L.aucune[lang]}</p>
              ) : (
                <ul>
                  {offres.map((o) => (
                    <li key={o.slug}>
                      <a href={`${chemin(lang, '/carrieres')}?poste=${o.slug}#candidature`}>
                        <b>{tr(o.titre, lang)}</b>
                        <small>
                          {o.lieu}, {tr(o.contrat, lang)}
                        </small>
                        <span className="postuler" aria-hidden="true">
                          {L.postuler[lang]}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <a href="#candidature" className="hero-carrieres__spontanee lien">
                {L.spontanee[lang]}
              </a>
            </div>
          </div>
        </div>
        <div className="hero-carrieres__photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/covers/carriere-cover.webp" alt={L.photoAlt[lang]} fetchPriority="high" />
        </div>
      </section>

      {/* ── Les offres, en index ────────────────────────────────────── */}
      <section aria-labelledby="offres-titre" className="conteneur py-[clamp(72px,9vw,140px)]" data-rail={L.offres[lang]} data-ton="clair">
        <div className="grille items-start">
          <h2 id="offres-titre" className="lg:col-span-4 t-section m-0">
            {L.detail[lang]}
          </h2>
          <div className="lg:col-span-8 max-lg:mt-8">
            {offres.length === 0 ? (
              <p className="m-0 second border-t border-encre pt-5">{L.aucune[lang]}</p>
            ) : (
              <ul className="m-0 p-0 list-none border-t border-encre">
                {offres.map((o) => (
                  <li key={o.slug} data-revele="" className="border-b border-trait py-6 grid gap-x-8 gap-y-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                    <div>
                      <h3 className="t-bloc m-0">{tr(o.titre, lang)}</h3>
                      <p className="mt-2 mb-0 text-[14px] font-semibold second">
                        {o.lieu}, {tr(o.contrat, lang)}
                      </p>
                      <p className="mt-3 mb-0 second max-w-[62ch]">{tr(o.texte, lang)}</p>
                    </div>
                    <a href={`${chemin(lang, '/carrieres')}?poste=${o.slug}#candidature`} className="btn btn-trait justify-self-start">
                      {L.postuler[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ── Les métiers du complexe ─────────────────────────────────── */}
      <Section aria-labelledby="metiers-titre" fond="blanc" className="bande" data-rail={L.metiers[lang]} data-ton="clair">
        <div className="conteneur">
          <div className="grille items-end">
            <h2 id="metiers-titre" className="lg:col-span-6 t-section m-0">
              {L.metiers[lang]}
            </h2>
            <p className="lg:col-span-5 lg:col-start-8 m-0 max-lg:mt-5 chapo second">{L.metiersTexte[lang]}</p>
          </div>
          <div className="mt-[clamp(32px,4vw,56px)] relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-encre" data-revele="">
            <VideoAuto src="/media/videos/carriere_timelipse.mp4" poster="/media/videos/carriere_timelipse.jpg" className="absolute inset-0 size-full object-cover" />
          </div>
          {/* Les métiers en index numéroté : les portraits de l'ancien site étaient des photos de banque d'images */}
          <ul className="mt-[clamp(32px,4vw,56px)] m-0 p-0 list-none grid gap-x-[var(--gouttiere)] md:grid-cols-2 lg:grid-cols-3">
            {profils.map((p, k) => (
              <li key={p.image} data-revele="" style={{ ['--i' as string]: k % 3 }} className="border-t border-encre pt-5 pb-9 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3 items-start">
                <span className="num text-[14px] tracking-[.14em] text-orange-fonce pt-1.5">{String(k + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <h3 className="t-titre m-0">{tr(p.nom, lang)}</h3>
                  <p className="mt-2 mb-0 text-[15px] second">{tr(p.texte, lang)}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Candidature ─────────────────────────────────────────────── */}
      <Section id="candidature" fond="voile" aria-labelledby="candidature-titre" className="scroll-mt-24 bande" data-rail={L.candidature[lang]} data-ton="clair">
        <div className="conteneur">
        <div className="grille items-start">
          <div className="lg:col-span-4">
            <h2 id="candidature-titre" className="t-section m-0">
              {L.candidature[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[44ch]">{L.candidatureTexte[lang]}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-10">
            <Formulaire action={envoyerCandidature} lang={lang} champs={champs(lang, offre?.titre.fr)} textes={textesFormulaire(lang, { succesTexte: L.succes[lang] })} />
          </div>
        </div>
      </div>
      </Section>
    </>
  )
}
