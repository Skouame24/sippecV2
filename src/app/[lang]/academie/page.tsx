import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { momentsAcademie, imagesAcademie } from '@/content/site'
import { chiffres, milliers } from '@/content/entreprise'
import { inscrireAcademie } from '../formulaires'
import { textesFormulaire } from '@/lib/textes-formulaires'
import HeroPhoto from '@/components/site/HeroPhoto'
import Section from '@/components/site/Section'
import Formulaire, { type Champ } from '@/components/site/Formulaire'
import VideoLecteur from '@/components/site/VideoLecteur'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'SIPPEC Académie', en: 'SIPPEC Academy' },
  intro: {
    fr: `Depuis 2018, l’Académie forme gratuitement les peintres et les plombiers aux bons gestes et aux bons produits. ${chiffres.academiciens} artisans formés en Côte d’Ivoire et au Burkina Faso.`,
    en: `Since 2018, the Academy has trained painters and plumbers free of charge in the right techniques and the right products. ${milliers(chiffres.academiciens, 'en')} tradespeople trained in Côte d’Ivoire and Burkina Faso.`,
  },
  inscrire: { fr: 'S’inscrire à une session', en: 'Sign up for a session' },
  accroche: {
    fr: (n: string) => `${n} artisans formés, gratuitement.`,
    en: (n: string) => `${n} tradespeople trained, free of charge.`,
  },
  lire: { fr: 'Lire la vidéo', en: 'Play the video' },
  videoLancement: { fr: 'Le lancement de l’Académie', en: 'The Academy launch' },
  videoBurkina: { fr: 'L’Académie au Burkina Faso', en: 'The Academy in Burkina Faso' },
  pour: { fr: 'Pour qui ?', en: 'Who is it for?' },
  sur: { fr: 'Formation gratuite · Peintres et plombiers', en: 'Free training · Painters and plumbers' },
  railPour: { fr: 'Pour qui', en: 'Who it is for' },
  publics: [
    {
      nom: { fr: 'Peintres', en: 'Painters' },
      texte: {
        fr: 'Préparer un support, choisir entre vinylique et glycéro, appliquer, calculer une quantité.',
        en: 'Preparing a surface, choosing between vinyl and alkyd, applying, working out quantities.',
      },
    },
    {
      nom: { fr: 'Plombiers', en: 'Plumbers' },
      texte: {
        fr: 'Choisir un tube PVC, PPR ou PEHD, le poser, le raccorder et le tester.',
        en: 'Choosing a PVC, PPR or HDPE pipe, laying it, jointing it and testing it.',
      },
    },
  ],
  moments: { fr: 'Les grandes dates', en: 'Milestones' },
  films: { fr: 'Les films de l’Académie', en: 'Academy films' },
  depuis: { fr: 'Depuis', en: 'Since' },
  formes: { fr: 'Artisans formés', en: 'Tradespeople trained' },
  pays: { fr: 'Pays', en: 'Countries' },
  cout: { fr: 'Coût de la formation', en: 'Cost of training' },
  gratuit: { fr: 'Gratuit', en: 'Free' },
  inscription: { fr: 'Inscription', en: 'Sign up' },
  inscriptionTexte: {
    fr: 'Laissez votre numéro : l’équipe de l’Académie vous appelle pour la prochaine session près de chez vous. La formation est gratuite.',
    en: 'Leave your number: the Academy team will call you about the next session near you. Training is free.',
  },
  succes: {
    fr: 'Votre inscription est enregistrée. L’équipe de l’Académie vous appelle pour fixer la prochaine session.',
    en: 'Your registration is recorded. The Academy team will call you to arrange the next session.',
  },
}

function champs(lang: Locale): Champ[] {
  const fr = lang === 'fr'
  return [
    {
      nom: 'metier',
      label: fr ? 'Votre métier' : 'Your trade',
      type: 'radio',
      requis: true,
      options: [
        { valeur: 'Peintre', label: fr ? 'Peintre' : 'Painter' },
        { valeur: 'Plombier', label: fr ? 'Plombier' : 'Plumber' },
        { valeur: 'Autre', label: fr ? 'Autre' : 'Other' },
      ],
    },
    { nom: 'nom', label: fr ? 'Nom et prénom' : 'Full name', requis: true, autoComplete: 'name' },
    { nom: 'telephone', label: fr ? 'Téléphone' : 'Phone', type: 'tel', requis: true, autoComplete: 'tel' },
    { nom: 'ville', label: fr ? 'Ville' : 'City', requis: true, autoComplete: 'address-level2' },
    {
      nom: 'pays',
      label: fr ? 'Pays' : 'Country',
      type: 'select',
      defaut: 'Côte d’Ivoire',
      options: [
        { valeur: 'Côte d’Ivoire', label: 'Côte d’Ivoire' },
        { valeur: 'Burkina Faso', label: 'Burkina Faso' },
        { valeur: 'Autre pays', label: fr ? 'Autre pays' : 'Other country' },
      ],
    },
    { nom: 'email', label: 'E-mail', type: 'email', autoComplete: 'email', large: true },
    { nom: 'message', label: fr ? 'Une précision ?' : 'Anything to add?', type: 'textarea' },
  ]
}

export async function generateMetadata({ params }: PageProps<'/[lang]/academie'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/academie'), title: L.titre[lang], description: L.intro[lang] }
}

/* La photo de l'en-tête ne se répète pas dans la galerie */
const HERO = '/media/pages/sippec-academie/moments/1.webp'
const galerie = imagesAcademie.filter((src) => src !== HERO)

export default async function PageAcademie({ params }: PageProps<'/[lang]/academie'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const fiche: [string, string][] = [
    [L.depuis[lang], '2018'],
    [L.formes[lang], milliers(chiffres.academiciens, lang)],
    [L.pays[lang], '2'],
    [L.cout[lang], L.gratuit[lang]],
  ]

  return (
    <>
      {/* La photo du groupe en pleine largeur ; le bloc reste sous les visages */}
      <HeroPhoto
        variante="pleine"
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]}
        filLabel={d.nav.fil}
        titre={L.accroche[lang](milliers(chiffres.academiciens, lang))}
        image={HERO}
        actions={
          <a href="#inscription" className="btn">
            {L.inscrire[lang]}
          </a>
        }
      />

      {/* ── Pour qui, et la fiche de l'Académie ─────────────────────── */}
      <section aria-labelledby="pour-titre" className="conteneur py-[clamp(72px,9vw,140px)]" data-rail={L.railPour[lang]} data-ton="clair">
        <div className="grille items-start">
          <div className="lg:col-span-6">
            <h2 id="pour-titre" className="t-section m-0">
              {L.pour[lang]}
            </h2>
            <p className="mt-5 mb-0 chapo max-w-[52ch]">{L.intro[lang]}</p>
            <ul className="mt-[clamp(28px,3vw,44px)] m-0 p-0 list-none">
              {L.publics.map((p) => (
                <li key={p.nom.fr} className="border-t border-encre pt-4 pb-7" data-revele="">
                  <h3 className="t-bloc m-0">{p.nom[lang]}</h3>
                  <p className="mt-2.5 mb-0 second max-w-[48ch]">{p.texte[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
          <dl className="lg:col-span-4 lg:col-start-9 m-0 max-lg:mt-6 border-t border-encre">
            {fiche.map(([nom, valeur]) => (
              <div key={nom} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-3.5 border-b border-trait" data-revele="">
                <dt className="second">{nom}</dt>
                <dd className="m-0 num text-[1.75rem] leading-none">{valeur}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Les deux films ──────────────────────────────────────────── */}
      <Section aria-label={L.films[lang]} fond="blanc" className="bande" data-rail={L.films[lang]} data-ton="clair" data-scene="">
        <div className="conteneur grid gap-x-[var(--gouttiere)] gap-y-10 md:grid-cols-2">
          {[
            { src: 'lancement-sippec-academie', titre: L.videoLancement[lang] },
            { src: 'sippec-academy-burkina', titre: L.videoBurkina[lang] },
          ].map((v) => (
            <figure key={v.src} className="m-0" data-revele="">
              <div className="relative aspect-video overflow-hidden bg-encre">
                <VideoLecteur src={`/media/videos/${v.src}.mp4`} poster={`/media/videos/${v.src}.jpg`} titre={v.titre} lire={L.lire[lang]} />
              </div>
              <figcaption className="mt-3 text-[14px] second">{v.titre}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* ── Les grandes dates et les images ─────────────────────────── */}
      <Section aria-labelledby="moments-titre" fond="platre" className="bande" data-rail={L.moments[lang]} data-ton="clair">
        <div className="conteneur">
        <div className="grille items-start">
          <div className="lg:col-span-5">
            <h2 id="moments-titre" className="t-section m-0">
              {L.moments[lang]}
            </h2>
            <ol className="mt-[clamp(28px,3vw,44px)] m-0 p-0 list-none border-t border-encre">
              {momentsAcademie.map((m) => {
                const t = tr(m, lang)
                const i = t.lastIndexOf(', ')
                return (
                  <li key={m.fr} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-5 py-3.5 border-b border-trait items-baseline">
                    <span className="num text-[1.15rem] leading-tight">{i > 0 ? t.slice(i + 2) : ''}</span>
                    <span>{i > 0 ? t.slice(0, i) : t}</span>
                  </li>
                )
              })}
            </ol>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7 max-lg:mt-12 m-0 p-0 list-none grid grid-cols-2 gap-3">
            {galerie.map((src, i) => (
              <li key={src} data-revele="" style={{ ['--i' as string]: i % 2 }} className={`relative overflow-hidden bg-voile ${i === 0 || (i === galerie.length - 1 && i % 2 === 1) ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      </Section>

      {/* ── Inscription ─────────────────────────────────────────────── */}
      <Section id="inscription" fond="voile" aria-labelledby="inscription-titre" className="scroll-mt-24 bande" data-rail={L.inscription[lang]} data-ton="clair">
        <div className="conteneur grille items-start">
          <div className="lg:col-span-4">
            <h2 id="inscription-titre" className="t-section m-0">
              {L.inscription[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[44ch]">{L.inscriptionTexte[lang]}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-10">
            <Formulaire action={inscrireAcademie} lang={lang} champs={champs(lang)} textes={textesFormulaire(lang, { succesTexte: L.succes[lang] })} />
          </div>
        </div>
      </Section>
    </>
  )
}
