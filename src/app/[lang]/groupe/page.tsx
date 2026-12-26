import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { univers, produitsDunUnivers } from '@/content/catalogue'
import { jalons, certifications, distinctions, enCours, chiffres, paysExport } from '@/content/entreprise'
import { nomNorme } from '@/content/traductions'
import { motAdministrateur, servicesContact } from '@/content/site'
import { USINE, DIFFERENCES, VISUEL_METIER, IMAGES_JALONS } from '@/content/groupe'
import Section from '@/components/site/Section'
import VideoLecteur from '@/components/site/VideoLecteur'
import Compteur from '@/components/vitrine/Compteur'
import RailSections from '@/components/peinture/RailSections'
import ScenesPeinture from '@/components/peinture/ScenesPeinture'
import SignatureUsine from '@/components/groupe/SignatureUsine'
import Differences from '@/components/groupe/Differences'
import Annees from '@/components/groupe/Annees'
import { canon } from '@/lib/seo'

/*
  Le groupe, refonte du 20/12/2026 : fond blanc et épuré, comme le client le demande.
  Ouverture sur le chiffre signature (50 000 m², le complexe filmé à travers les lettres),
  bandeau de chiffres, puis « Ce qui nous différencie » en six raisons prouvées,
  les trois métiers, le mot de l'Administrateur général, les repères, le film, la qualité, les contacts.
*/

const L = {
  fil: { fr: 'Le groupe', en: 'About us' },
  sur: { fr: 'Le groupe SIPPEC · Yopougon, Abidjan', en: 'The SIPPEC group · Yopougon, Abidjan' },
  titre: { fr: 'Un complexe industriel, trois métiers du bâtiment.', en: 'One industrial complex, three building trades.' },
  legende: { fr: 'de plateforme industrielle, sur un seul site', en: 'of industrial platform, on a single site' },
  revelation: { fr: 'Tout ce que vend SIPPEC sort d’ici.', en: 'Everything SIPPEC sells comes out of here.' },
  accroche: {
    fr: 'SIPPEC fabrique sur un même site de Yopougon les tubes, les peintures et les produits de finition du bâtiment, pour la Côte d’Ivoire et la sous-région.',
    en: 'SIPPEC makes building pipes, paints and finishing products on a single site in Yopougon, for Côte d’Ivoire and the wider region.',
  },
  differences: { fr: 'Ce qui nous différencie', en: 'What sets us apart' },
  differencesTitre: { fr: 'Six raisons de bâtir avec SIPPEC.', en: 'Six reasons to build with SIPPEC.' },
  differencesIntro: {
    fr: 'Chaque raison vient avec sa preuve : un chiffre, un certificat, une page à consulter.',
    en: 'Each reason comes with its proof: a figure, a certificate, a page to check.',
  },
  preuves: { fr: 'Les preuves', en: 'The proof' },
  metiers: { fr: 'Nos métiers', en: 'Our trades' },
  metiersTitre: { fr: 'Une usine, trois métiers.', en: 'One plant, three businesses.' },
  metiersTexte: {
    fr: 'Chaque métier a sa gamme, ses fiches techniques et ses équipes, et tous partagent le même complexe.',
    en: 'Each trade has its own range, data sheets and teams, and all of them share the same complex.',
  },
  nouveau: { fr: 'Nouveau en 2026', en: 'New in 2026' },
  decouvrir: { fr: 'Découvrir', en: 'Explore' },
  mot: { fr: 'Le mot de l’Administrateur général', en: 'A word from the Managing Director' },
  motRail: { fr: 'Administrateur général', en: 'Managing Director' },
  reperesSur: { fr: 'Repères', en: 'Milestones' },
  reperes: { fr: 'De la première ligne de tubes au troisième métier.', en: 'From the first pipe line to the third trade.' },
  film: { fr: 'Notre histoire en images', en: 'Our story on film' },
  filmTexte: { fr: 'Le film du groupe, de la première ligne de tubes au complexe d’aujourd’hui.', en: 'The group’s film, from the first pipe line to today’s complex.' },
  lire: { fr: 'Lire la vidéo', en: 'Play the video' },
  qualiteSur: { fr: 'Qualité et distinctions', en: 'Quality and awards' },
  qualite: { fr: 'Contrôlé par d’autres que nous.', en: 'Checked by others than ourselves.' },
  qualiteTexte: {
    fr: 'Des certifications délivrées par des organismes indépendants, et des produits reconnus par les consommateurs.',
    en: 'Certifications issued by independent bodies, and products recognised by consumers.',
  },
  distinctionsTitre: { fr: 'Distinctions', en: 'Awards' },
  delivrePar: { fr: 'Délivré par', en: 'Issued by' },
  enCours: { fr: 'En cours', en: 'In progress' },
  voirCertifs: { fr: 'Voir les certificats', en: 'See the certificates' },
  services: { fr: 'Joindre un service', en: 'Contact a team' },
  finSur: { fr: 'Travailler avec SIPPEC', en: 'Work with SIPPEC' },
  finTitre: { fr: 'Un chantier, un point de vente, un réseau.', en: 'A project, an outlet, a network.' },
  finTexte: {
    fr: (n: string, p: number) => `Plus de ${n} distributeurs en Côte d’Ivoire et des livraisons dans ${p} pays. Faites chiffrer votre chantier, trouvez un point de vente ou rejoignez le réseau.`,
    en: (n: string, p: number) => `More than ${n} dealers in Côte d’Ivoire and deliveries to ${p} countries. Get your project priced, find an outlet or join the network.`,
  },
  finDevis: { fr: 'Demander un devis', en: 'Request a quote' },
  finAcheter: { fr: 'Où acheter', en: 'Where to buy' },
  finDistributeur: { fr: 'Devenir distributeur', en: 'Become a dealer' },
  servicesTexte: { fr: 'Chaque service a sa ligne directe, du lundi au vendredi.', en: 'Each team has its own direct line, Monday to Friday.' },
  tousContacts: { fr: 'Tous les contacts', en: 'All contacts' },
  metiersBouton: { fr: 'Nos métiers', en: 'Our trades' },
  rejoindre: { fr: 'Rejoindre SIPPEC', en: 'Join SIPPEC' },
  pause: { fr: 'Pause', en: 'Pause' },
  lecture: { fr: 'Lecture', en: 'Play' },
  salaries: { fr: 'salariés sur le complexe', en: 'employees on site' },
  distributeurs: { fr: 'distributeurs', en: 'distributors' },
  references: { fr: 'références produits', en: 'product references' },
  pays: { fr: 'pays servis, Côte d’Ivoire comprise', en: 'countries served, Côte d’Ivoire included' },
  chiffres: { fr: 'SIPPEC en chiffres', en: 'SIPPEC in figures' },
}

const VISUELS_CERTIFS: Record<string, string> = {
  'ISO 9001:2015': '/media/pages/presentation/certification-iso.webp',
  ACS: '/media/pages/presentation/acs-certification-sippec.webp',
  'NI 8501:2017': '/media/pages/presentation/certification-ni.webp',
}

const produitsN = (n: number, lang: Locale) => (lang === 'fr' ? `${n} produits` : `${n} products`)

export async function generateMetadata({ params }: PageProps<'/[lang]/groupe'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/groupe'), title: L.fil[lang], description: L.accroche[lang] }
}

export default async function Groupe({ params }: PageProps<'/[lang]/groupe'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const nPays = paysExport.length + 1
  const lien = (href: string) => (href.startsWith('#') ? href : chemin(lang, href))
  /* « 1 000 » en français, « 1,000 » en anglais */
  const nombre = (v: string) => (lang === 'en' ? v.replace(/(\d)[ \u00a0\u202f](?=\d{3})/g, '$1,') : v)
  const bandeau = [
    { valeur: nombre(chiffres.salaries), legende: L.salaries[lang] },
    { valeur: `${nombre(chiffres.distributeurs)}+`, legende: L.distributeurs[lang] },
    { valeur: chiffres.references, legende: L.references[lang] },
    { valeur: String(nPays), legende: L.pays[lang] },
  ]

  return (
    <>
      <RailSections />
      <ScenesPeinture />

      {/* ── 1. Le chiffre signature, le complexe filmé à travers les lettres ── */}
      <SignatureUsine
        video={USINE.video}
        image={USINE.image}
        chiffre={nombre(chiffres.surface)}
        sur={L.sur[lang]}
        titre={L.titre[lang]}
        legende={L.legende[lang]}
        revelation={L.revelation[lang]}
        t={{ pause: L.pause[lang], lecture: L.lecture[lang] }}
      >
        <div className="signature-usine__actions">
          <a href="#differences" className="signature-usine__bouton">
            {L.differences[lang]} <span aria-hidden="true">↓</span>
          </a>
          <Link href={chemin(lang, '/carrieres')} className="signature-usine__lien">
            {L.rejoindre[lang]}
          </Link>
        </div>
      </SignatureUsine>

      {/* ── 2. Bandeau de chiffres : un compteur, une seule fois ───────── */}
      <section className="chiffres-groupe" aria-label={L.chiffres[lang]} data-rail={L.chiffres[lang]} data-ton="clair">
        {/* Le conteneur porte les marges de la page ; la liste garde sa grille (le 600 ne colle plus au bord) */}
        <div className="conteneur">
        <ul>
          {bandeau.map((c, k) => (
            <li key={c.legende} data-revele="" style={{ ['--i' as string]: k }}>
              <b className="num">
                <Compteur valeur={c.valeur} />
              </b>
              <span className="chiffres-groupe__legende">{c.legende}</span>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* ── 3. Ce qui nous différencie ─────────────────────────────────── */}
      <section id="differences" className="differences-groupe scroll-mt-24" aria-labelledby="titre-differences" data-rail={L.differences[lang]} data-ton="clair">
        <div className="conteneur">
          <Differences
            sur={L.differences[lang]}
            titre={L.differencesTitre[lang]}
            intro={L.differencesIntro[lang]}
            preuve={L.preuves[lang]}
            items={DIFFERENCES.map((d) => ({
              id: d.id,
              court: tr(d.court, lang),
              titre: tr(d.titre, lang),
              texte: tr(d.texte, lang),
              preuves: d.preuves.map((p) => ({ valeur: nombre(p.valeur), legende: tr(p.legende, lang) })),
              visuel: { type: d.visuel.type, src: 'src' in d.visuel ? d.visuel.src : undefined, alt: tr(d.visuel.alt, lang) },
              lien: { libelle: tr(d.lien.libelle, lang), href: lien(d.lien.href) },
            }))}
          />
        </div>
      </section>

      {/* ── 4. Les trois métiers ───────────────────────────────────────── */}
      <section id="metiers" className="metiers-groupe scroll-mt-24" aria-labelledby="titre-metiers" data-rail={L.metiers[lang]} data-ton="clair" data-scene="">
        <div className="conteneur">
          <header className="groupe-tete">
            <p className="groupe-sur" data-revele="">
              {L.metiers[lang]}
            </p>
            <h2 id="titre-metiers" data-revele="" style={{ ['--i' as string]: 1 }}>
              {L.metiersTitre[lang]}
            </h2>
            <p className="groupe-texte" data-revele="" style={{ ['--i' as string]: 2 }}>
              {L.metiersTexte[lang]}
            </p>
          </header>
          <ul className="metiers-groupe__liste">
            {univers.map((u, k) => (
              <li key={u.id} data-revele="" style={{ ['--i' as string]: k }}>
                <Link href={chemin(lang, `/metiers/${u.id}`)} className="metier-groupe" data-u={u.id}>
                  <span className="metier-groupe__image" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={VISUEL_METIER[u.id]} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="metier-groupe__corps">
                    <span className="metier-groupe__sous">
                      {tr(u.sousTitre, lang)}
                      {u.nouveau && <span className="metier-groupe__nouveau">{L.nouveau[lang]}</span>}
                    </span>
                    <span className="metier-groupe__nom">{tr(u.nom, lang)}</span>
                    <span className="metier-groupe__pied">
                      <span className="num">{produitsN(produitsDunUnivers(u.id).length, lang)}</span>
                      <span className="metier-groupe__voir">
                        {L.decouvrir[lang]} <span aria-hidden="true">›</span>
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 5. Le mot de l'Administrateur général ─────────────────────── */}
      <section className="mot-groupe" aria-labelledby="titre-mot" data-rail={L.motRail[lang]} data-ton="clair" data-scene="">
        <div className="conteneur">
          <h2 id="titre-mot" className="groupe-sur" data-revele="">
            {L.mot[lang]}
          </h2>
          <figure data-revele="" style={{ ['--i' as string]: 1 }}>
            <blockquote>
              <p>{lang === 'fr' ? `« ${tr(motAdministrateur.texte, lang)} »` : `“${tr(motAdministrateur.texte, lang)}”`}</p>
            </blockquote>
            <figcaption>
              <b>{motAdministrateur.auteur}</b>
              <span>{tr(motAdministrateur.fonction, lang)}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 6. Repères : la frise des dates, une photo par date ─────────── */}
      <section className="reperes-groupe" aria-labelledby="titre-reperes" data-rail={L.reperesSur[lang]} data-ton="clair">
        <div className="conteneur">
          <Annees sur={L.reperesSur[lang]} titre={L.reperes[lang]} jalons={jalons.map((j) => ({ annee: j.annee, texte: tr(j.texte, lang), image: IMAGES_JALONS[j.annee] }))} />
        </div>
      </section>

      {/* ── 7. Le film du groupe ──────────────────────────────────────── */}
      <section id="film" className="film-groupe scroll-mt-24" aria-labelledby="titre-film" data-rail={L.film[lang]} data-ton="clair" data-scene="">
        <div className="conteneur film-groupe__grille">
          <div data-revele="">
            <p className="groupe-sur">{L.film[lang]}</p>
            <h2 id="titre-film">{L.filmTexte[lang]}</h2>
          </div>
          <div className="film-groupe__video" data-revele="" style={{ ['--i' as string]: 1 }}>
            <VideoLecteur src="/media/videos/notre-histoire-video.mp4" poster="/media/videos/notre-histoire-video.jpg" titre={L.film[lang]} lire={L.lire[lang]} />
          </div>
        </div>
      </section>

      {/* ── 8. Qualité et distinctions ────────────────────────────────── */}
      <section className="qualite-groupe" aria-labelledby="titre-qualite" data-rail={L.qualiteSur[lang]} data-ton="clair" data-scene="">
        <div className="conteneur">
          <header className="groupe-tete groupe-tete--gauche">
            <p className="groupe-sur" data-revele="">
              {L.qualiteSur[lang]}
            </p>
            <h2 id="titre-qualite" data-revele="" style={{ ['--i' as string]: 1 }}>
              {L.qualite[lang]}
            </h2>
            <p className="groupe-texte" data-revele="" style={{ ['--i' as string]: 2 }}>
              {L.qualiteTexte[lang]}
            </p>
          </header>
          <ul className="qualite-groupe__certifs">
            {certifications.map((c, k) => (
              <li key={c.nom} data-revele="" style={{ ['--i' as string]: k }}>
                <span className="qualite-groupe__logo" aria-hidden="true">
                  {VISUELS_CERTIFS[c.nom] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={VISUELS_CERTIFS[c.nom]} alt="" loading="lazy" />
                  ) : (
                    <span>{c.nom.replace('Agrément ', '')}</span>
                  )}
                </span>
                <b>{nomNorme(c.nom, lang)}</b>
                <span>{tr(c.objet, lang)}</span>
                <small>
                  {L.delivrePar[lang]} {c.organisme}
                </small>
              </li>
            ))}
          </ul>
          <div className="qualite-groupe__bas">
            <div data-revele="">
              <h3>{L.distinctionsTitre[lang]}</h3>
              <ul>
                {distinctions.map((x) => (
                  <li key={x.fr}>{tr(x, lang)}</li>
                ))}
                {enCours.map((x) => (
                  <li key={x.fr}>
                    <em>{L.enCours[lang]}</em> {tr(x, lang)}
                  </li>
                ))}
              </ul>
            </div>
            <Link href={`${chemin(lang, '/documents')}#certificats`} className="difference__lien" data-revele="">
              {L.voirCertifs[lang]} <span aria-hidden="true">›</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 9. Joindre un service ─────────────────────────────────────── */}
      <Section fond="blanc" className="bande" aria-labelledby="services" data-rail={L.services[lang]} data-ton="clair">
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
          <dl className="lg:col-span-7 lg:col-start-6 m-0 max-lg:mt-10 grid sm:grid-cols-2 border-t border-[var(--color-trait)]">
            {servicesContact.map((s) => (
              <div key={s.id} className="border-b border-[var(--color-trait)] px-1 py-5">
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

      {/* ── 10. La suite : faire chiffrer, acheter, distribuer ─────────── */}
      <Section fond="platre" className="bande" aria-labelledby="fin-groupe" data-rail={L.finSur[lang]} data-ton="clair">
        <div className="conteneur grille items-end">
          <div className="lg:col-span-7">
            <p className="sur-page">{L.finSur[lang]}</p>
            <h2 id="fin-groupe" className="t-section m-0 max-w-[18ch]">
              {L.finTitre[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[52ch]">{L.finTexte[lang](nombre(chiffres.distributeurs), paysExport.length + 1)}</p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end max-lg:mt-8">
            <Link href={chemin(lang, '/devis')} className="btn btn-orange">
              {L.finDevis[lang]}
            </Link>
            <Link href={chemin(lang, '/ou-acheter')} className="btn btn-trait">
              {L.finAcheter[lang]}
            </Link>
            <Link href={`${chemin(lang, '/contact')}#distributeur`} className="btn btn-trait">
              {L.finDistributeur[lang]}
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
