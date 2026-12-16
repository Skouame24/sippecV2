import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { univers, produitsDunUnivers, imageProduit } from '@/content/catalogue'
import { jalons, certifications, distinctions, enCours } from '@/content/entreprise'
import { nomNorme } from '@/content/traductions'
import { motAdministrateur, servicesContact } from '@/content/site'
import { etapesComplexe } from '@/content/recit'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'
import EnTete from '@/components/site/EnTete'
import Section from '@/components/site/Section'
import RecitDefile from '@/components/site/RecitDefile'
import Reperes from '@/components/site/Reperes'
import VideoLecteur from '@/components/site/VideoLecteur'

const L = {
  fil: { fr: 'Le groupe', en: 'About us' },
  titre: { fr: 'Un complexe industriel, trois métiers du bâtiment', en: 'One industrial complex, three building trades' },
  souligne: { fr: 'trois métiers', en: 'three building trades' },
  accroche: {
    fr: 'SIPPEC fabrique sur un même site de Yopougon les tubes, les peintures et les produits de finition du bâtiment, pour la Côte d’Ivoire et la sous-région.',
    en: 'SIPPEC makes building pipes, paints and finishing products on a single site in Yopougon, for Côte d’Ivoire and the wider region.',
  },
  metiers: { fr: 'Nos métiers', en: 'Our business lines' },
  rejoindre: { fr: 'Rejoindre SIPPEC', en: 'Join SIPPEC' },
  complexe: { fr: 'Le complexe de Yopougon, de la ligne au chantier.', en: 'The Yopougon complex, from the line to the site.' },
  complexeTexte: {
    fr: 'Tout ce que vend SIPPEC sort de ce site : production, contrôle, stockage et départ des livraisons. Descendez pour suivre le parcours.',
    en: 'Everything SIPPEC sells comes out of this site: production, testing, storage and dispatch. Scroll down to follow the journey.',
  },
  etapes: { fr: 'Les étapes, du complexe au chantier', en: 'The steps, from the plant to the site' },
  histoireVideo: { fr: 'Notre histoire en images', en: 'Our story on film' },
  histoireTexte: { fr: 'Le film du groupe, de la première ligne de tubes au complexe d’aujourd’hui.', en: 'The group’s film, from the first pipe line to today’s complex.' },
  lire: { fr: 'Lire la vidéo', en: 'Play the video' },
  metiersTexte: {
    fr: 'Une même usine, trois savoir-faire : chaque métier a sa gamme, ses fiches techniques et ses équipes.',
    en: 'One plant, three areas of expertise: each business line has its own range, data sheets and teams.',
  },
  nouveau: { fr: 'Nouveau en 2026', en: 'New in 2026' },
  mot: { fr: 'Le mot de l’Administrateur général', en: 'A word from the Managing Director' },
  reperes: { fr: 'Repères', en: 'Milestones' },
  qualite: { fr: 'Qualité et distinctions', en: 'Quality and awards' },
  qualiteTexte: {
    fr: 'Des certifications délivrées par des organismes indépendants, et des produits reconnus par les consommateurs.',
    en: 'Certifications issued by independent bodies, and products recognised by consumers.',
  },
  certifTitre: { fr: 'Certifications', en: 'Certifications' },
  distinctionsTitre: { fr: 'Distinctions', en: 'Awards' },
  delivrePar: { fr: 'Délivré par', en: 'Issued by' },
  enCours: { fr: 'En cours', en: 'In progress' },
  voirCertifs: { fr: 'Voir les certificats', en: 'See the certificates' },
  services: { fr: 'Joindre un service', en: 'Contact a team' },
  servicesTexte: { fr: 'Chaque service a sa ligne directe, du lundi au vendredi.', en: 'Each team has its own direct line, Monday to Friday.' },
  tousContacts: { fr: 'Tous les contacts', en: 'All contacts' },
}

const produitsN = (n: number, lang: Locale) => (lang === 'fr' ? `${n} produits` : `${n} products`)

const VISUELS = [
  { src: '/media/pages/presentation/certification-iso.webp', nom: 'ISO 9001:2015' },
  { src: '/media/pages/presentation/acs-certification-sippec.webp', nom: 'ACS' },
  { src: '/media/pages/presentation/certification-ni.webp', nom: 'NI 8501:2017' },
  { src: '/media/pages/presentation/certification-sippec-label-consomateur.webp', nom: 'Label des consommateurs africains' },
]

/* Inclinaison des trois produits posés dans chaque panneau métier */
const PILE = [-7, 4, -2]

export async function generateMetadata({ params }: PageProps<'/[lang]/groupe'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { title: L.fil[lang], description: L.accroche[lang] }
}

export default async function Groupe({ params }: PageProps<'/[lang]/groupe'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const etapes = etapesComplexe(lang)

  return (
    <>
      <EnTete
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]}
        filLabel={d.nav.fil}
        titre={L.titre[lang]}
        souligne={L.souligne[lang]}
        intro={L.accroche[lang]}
        // Photo de SIPPEC (camion de livraison devant le site) plutôt que la salle de réunion de l'ancien site
        image="/media/pages/presentation/sippec-camion-livraison.jpg"
        actions={
          <>
            <a href="#metiers" className="btn btn-plein">
              {L.metiers[lang]}
            </a>
            <Link href={chemin(lang, '/carrieres')} className="btn btn-trait">
              {L.rejoindre[lang]}
            </Link>
          </>
        }
      />

      {/* ── Le complexe raconté au défilement, puis le film ─────────── */}
      <Section fond="encre" bord="courbe" className="bande" aria-labelledby="complexe">
        <div className="conteneur">
          <div className="grille items-end">
            <h2 id="complexe" className="t-section m-0 lg:col-span-7">
              {L.complexe[lang]}
            </h2>
            <p className="chapo m-0 lg:col-span-5 max-lg:mt-5 text-[#c9cccc]">{L.complexeTexte[lang]}</p>
          </div>
          <RecitDefile etapes={etapes} lang={lang} etapesLabel={L.etapes[lang]} />

          <div className="grille items-end mt-[clamp(56px,7vw,110px)]">
            <div className="lg:col-span-4">
              <h3 className="t-bloc m-0">{L.histoireVideo[lang]}</h3>
              <p className="mt-4 mb-0 text-[#c9cccc] max-w-[36ch]">{L.histoireTexte[lang]}</p>
            </div>
            <div className="lg:col-span-8 max-lg:mt-6 relative aspect-video overflow-hidden rounded-[22px] bg-[#15171a] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]">
              <VideoLecteur src="/media/videos/notre-histoire-video.mp4" poster="/media/videos/notre-histoire-video.jpg" titre={L.histoireVideo[lang]} lire={L.lire[lang]} />
            </div>
          </div>
        </div>
      </Section>

      {/* ── Les trois métiers : un panneau de couleur chacun ───────────── */}
      <Section id="metiers" fond="blanc" bord="courbe" sens={-1} className="scroll-mt-24 bande" aria-labelledby="metiers-titre">
        <div className="conteneur">
          <div className="grille items-end">
            <h2 id="metiers-titre" className="t-section m-0 lg:col-span-6">
              {L.metiers[lang]}
            </h2>
            <p className="chapo second m-0 lg:col-span-5 lg:col-start-8 max-lg:mt-5">{L.metiersTexte[lang]}</p>
          </div>
          <ul className="metiers-panneaux mt-[clamp(32px,4vw,56px)]">
            {univers.map((u, k) => {
              const liste = produitsDunUnivers(u.id)
              // trois visuels différents : photos produits d'abord, sinon les logos de marque (Finition)
              const images = [...new Set(liste.map((p) => imageProduit(p)).filter((x): x is string => !!x))].slice(0, 3)
              return (
                <li key={u.id} className={k === 0 ? 'grand' : ''}>
                  <Link href={chemin(lang, `/metiers/${u.id}`)} className="metier" style={{ background: COULEUR_UNIVERS[u.id] }}>
                    <span className="nom">{tr(u.nom, lang)}</span>
                    {u.nouveau && <span className="puce mt-3">{L.nouveau[lang]}</span>}
                    <span className="sous">{tr(u.sousTitre, lang)}</span>
                    {k === 0 && <span className="resume">{tr(u.resume, lang)}</span>}
                    <span className="compte num">{produitsN(liste.length, lang)}</span>
                    <span className="pile" aria-hidden="true">
                      {images.map((src, j) => (
                        <span key={src} style={{ '--r': `${PILE[j]}deg` } as CSSProperties}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={src} alt="" loading="lazy" />
                        </span>
                      ))}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </Section>

      {/* ── Le mot de l'Administrateur général ─────────────────────── */}
      <Section fond="ivoire" bord="dents" className="bande pb-[clamp(170px,16vw,260px)]" aria-labelledby="mot">
        <div className="conteneur grille items-start">
          <h2 id="mot" className="lg:col-span-3 t-titre m-0">
            {L.mot[lang]}
          </h2>
          <figure className="lg:col-span-8 lg:col-start-5 m-0 max-lg:mt-6">
            <blockquote className="m-0">
              <p className="m-0 text-[clamp(1.4rem,2.2vw,2.05rem)] leading-[1.34] tracking-[-0.01em] max-w-[42ch] text-pretty">
                {lang === 'fr' ? `« ${tr(motAdministrateur.texte, lang)} »` : `“${tr(motAdministrateur.texte, lang)}”`}
              </p>
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="t-titre">{motAdministrateur.auteur}</span>
              <span className="second text-[15px]">{tr(motAdministrateur.fonction, lang)}</span>
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* ── Repères : la règle se remplit au défilement ───────────────── */}
      <Section fond="encre" bord="coulure" className="bande" aria-labelledby="reperes">
        <div className="conteneur">
          <h2 id="reperes" className="t-section m-0">
            {L.reperes[lang]}
          </h2>
          <div className="mt-[clamp(28px,3.5vw,48px)]">
            <Reperes
              titre={`${jalons[0].annee} – ${jalons[jalons.length - 1].annee}`}
              jalons={jalons.map((j) => ({ annee: j.annee, texte: tr(j.texte, lang) }))}
            />
          </div>
        </div>
      </Section>

      {/* ── Qualité et distinctions ─────────────────────────────────── */}
      <Section fond="platre" bord="courbe" className="bande" aria-labelledby="qualite-g">
        <div className="conteneur">
          <div className="grille items-end">
            <h2 id="qualite-g" className="lg:col-span-6 t-section m-0">
              {L.qualite[lang]}
            </h2>
            <p className="lg:col-span-5 lg:col-start-8 m-0 max-lg:mt-5 chapo second">{L.qualiteTexte[lang]}</p>
          </div>
          <ul className="panneau mt-[clamp(32px,4vw,56px)] m-0 p-[clamp(14px,2vw,28px)] list-none grid grid-cols-2 lg:grid-cols-4 gap-[clamp(10px,1.6vw,24px)]">
            {VISUELS.map((v) => (
              <li key={v.src}>
                <figure className="m-0 h-full flex flex-col rounded-[14px] bg-platre/60 p-4 lg:p-5">
                  <span className="relative block aspect-[4/3]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.src} alt="" loading="lazy" className="absolute inset-0 size-full object-contain" />
                  </span>
                  <figcaption className="mt-4 text-[14px] font-semibold">{nomNorme(v.nom, lang)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <div className="grille items-start mt-[clamp(24px,3vw,40px)] gap-y-[var(--gouttiere)]">
            <div className="panneau lg:col-span-7 p-[clamp(22px,2.6vw,40px)]">
              <h3 className="t-titre m-0 mb-3">{L.certifTitre[lang]}</h3>
              <ul className="m-0 p-0 list-none divide-y divide-trait">
                {certifications.map((c) => (
                  <li key={c.nom} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                    <span className="t-titre">{nomNorme(c.nom, lang)}</span>
                    <span>
                      {tr(c.objet, lang)}
                      <span className="block mt-0.5 text-[14px] second">
                        {L.delivrePar[lang]} {c.organisme}
                      </span>
                    </span>
                  </li>
                ))}
                {enCours.map((c) => (
                  <li key={c.fr} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
                    <span className="t-titre second">{L.enCours[lang]}</span>
                    <span>{tr(c, lang)}</span>
                  </li>
                ))}
              </ul>
              <Link href={`${chemin(lang, '/documents')}#certificats`} className="btn btn-trait mt-6">
                {L.voirCertifs[lang]}
              </Link>
            </div>
            <div className="panneau-nuit text-platre lg:col-span-5 p-[clamp(22px,2.6vw,40px)]">
              <h3 className="t-titre m-0 mb-3">{L.distinctionsTitre[lang]}</h3>
              <ul className="m-0 p-0 list-none grid gap-3">
                {distinctions.map((x) => (
                  <li key={x.fr} className="flex gap-3 py-1">
                    <span aria-hidden="true" className="mt-[0.5em] size-2.5 shrink-0 rounded-[2px] bg-orange" />
                    {tr(x, lang)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Joindre un service ──────────────────────────────────────── */}
      <Section fond="blanc" bord="dents" className="bande" aria-labelledby="services">
        <div className="conteneur grille items-start">
          <div className="lg:col-span-4">
            <h2 id="services" className="t-section m-0">
              {L.services[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[34ch]">{L.servicesTexte[lang]}</p>
            <Link href={chemin(lang, '/contact')} className="btn btn-plein mt-8">
              {L.tousContacts[lang]}
            </Link>
          </div>
          <dl className="lg:col-span-7 lg:col-start-6 m-0 max-lg:mt-10 rounded-[22px] bg-platre p-[clamp(8px,1.4vw,18px)] grid sm:grid-cols-2 gap-[clamp(6px,1vw,12px)]">
            {servicesContact.map((s) => (
              <div key={s.id} className="rounded-[14px] bg-blanc px-5 py-4">
                <dt className="second text-[15px]">{tr(s.nom, lang)}</dt>
                <dd className="m-0 mt-1.5">
                  <a href={`tel:${s.tel.replace(/\s/g, '')}`} className="cible num text-[1.6rem] leading-none hover:text-orange-fonce">
                    {s.tel}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  )
}
