import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { produits } from '@/content/catalogue'
import { localiser, nomNorme } from '@/content/traductions'
import { engagements, etapesReclamation } from '@/content/site'
import { certifications, enCours } from '@/content/entreprise'
import { envoyerReclamation } from '../formulaires'
import { textesFormulaire, optionsPays } from '@/lib/textes-formulaires'
import EnTete from '@/components/site/EnTete'
import Section from '@/components/site/Section'
import Formulaire, { type Champ } from '@/components/site/Formulaire'

const L = {
  titre: { fr: 'Garanties et réclamations', en: 'Guarantees and claims' },
  intro: {
    fr: 'Chaque lot est contrôlé au laboratoire avant de quitter le complexe de Yopougon. Si un produit ne vous donne pas satisfaction, signalez-le : le service qualité vous répond sous 72 heures ouvrées.',
    en: 'Every batch is checked in the lab before it leaves the Yopougon complex. If a product lets you down, tell us: the quality team answers within 72 working hours.',
  },
  reclamer: { fr: 'Faire une réclamation', en: 'Make a claim' },
  documents: { fr: 'Fiches et certificats', en: 'Data sheets and certificates' },
  engagements: { fr: 'Nos engagements', en: 'Our commitments' },
  sur: { fr: 'Qualité · Réponse sous 72 h ouvrées', en: 'Quality · Answer within 72 working hours' },
  railReclamation: { fr: 'Réclamation', en: 'Claim' },
  preuves: { fr: 'Ce qui le prouve', en: 'The proof' },
  preuvesTexte: {
    fr: 'Des certifications délivrées par des organismes indépendants, et des laboratoires de contrôle pour chaque métier.',
    en: 'Certifications issued by independent bodies, and control laboratories for each business line.',
  },
  labo: [
    { image: '/media/pages/garanties/rd_peinture.webp', nom: { fr: 'Laboratoire peinture', en: 'Paint laboratory' } },
    { image: '/media/pages/garanties/rd_plasturgie.webp', nom: { fr: 'Laboratoire plasturgie', en: 'Pipe laboratory' } },
  ],
  certification: { fr: 'Certification', en: 'Certification' },
  objet: { fr: 'Objet', en: 'Scope' },
  organisme: { fr: 'Organisme', en: 'Issued by' },
  enCours: { fr: 'En cours', en: 'In progress' },
  reclamation: { fr: 'Signaler un problème sur un produit', en: 'Report a problem with a product' },
  reclamationTexte: {
    fr: 'Trois étapes, et votre dossier arrive directement au service qualité, avec un numéro de suivi.',
    en: 'Three steps, and your claim goes straight to the quality team, with a tracking number.',
  },
  ouLot: { fr: 'Où trouver le numéro de lot ?', en: 'Where is the batch number?' },
  lotPeinture: { fr: 'Sur un seau : sur le couvercle ou l’étiquette, à côté des dates.', en: 'On a bucket: on the lid or the label, next to the dates.' },
  lotTube: { fr: 'Sur un tube : dans le marquage imprimé le long du tube.', en: 'On a pipe: in the marking printed along the pipe.' },
  formulaire: { fr: 'Votre réclamation', en: 'Your claim' },
  succes: {
    fr: 'Votre réclamation est enregistrée. Le service qualité vous répond sous 72 heures ouvrées. Gardez le produit et votre preuve d’achat.',
    en: 'Your claim is recorded. The quality team will answer within 72 working hours. Keep the product and your proof of purchase.',
  },
  urgence: { fr: 'Un problème sur un chantier en cours ?', en: 'A problem on a live site?' },
  urgenceTexte: { fr: 'Appelez le service commercial, qui alerte la qualité.', en: 'Call the sales team, who will alert quality control.' },
}

const MOTIFS = [
  { valeur: 'Aspect ou teinte', fr: 'Aspect ou teinte', en: 'Appearance or colour' },
  { valeur: 'Rendement', fr: 'Rendement', en: 'Coverage' },
  { valeur: 'Séchage', fr: 'Séchage', en: 'Drying' },
  { valeur: 'Adhérence ou tenue', fr: 'Adhérence ou tenue', en: 'Adhesion or durability' },
  { valeur: 'Casse ou fissure', fr: 'Casse ou fissure (tube, plaque)', en: 'Breakage or crack (pipe, board)' },
  { valeur: 'Étanchéité ou raccordement', fr: 'Étanchéité ou raccordement', en: 'Leak or jointing' },
  { valeur: 'Emballage abîmé', fr: 'Emballage abîmé', en: 'Damaged packaging' },
  { valeur: 'Autre', fr: 'Autre', en: 'Other' },
]

function champs(lang: Locale): Champ[] {
  const fr = lang === 'fr'
  const options = [...produits]
    .map((p) => ({ valeur: p.nom, label: localiser(p, lang).nom }))
    .sort((a, b) => a.label.localeCompare(b.label, lang))
  return [
    { nom: 'nom', label: fr ? 'Nom' : 'Last name', requis: true, autoComplete: 'family-name' },
    { nom: 'prenom', label: fr ? 'Prénom' : 'First name', autoComplete: 'given-name' },
    { nom: 'email', label: 'E-mail', type: 'email', requis: true, autoComplete: 'email' },
    { nom: 'telephone', label: fr ? 'Téléphone' : 'Phone', type: 'tel', requis: true, autoComplete: 'tel' },
    { nom: 'entreprise', label: fr ? 'Entreprise' : 'Company', autoComplete: 'organization' },
    { nom: 'pays', label: fr ? 'Pays' : 'Country', type: 'select', options: optionsPays(lang), defaut: 'Côte d’Ivoire' },
    { nom: 'ville', label: fr ? 'Ville' : 'City', autoComplete: 'address-level2' },
    { nom: 'produit', label: fr ? 'Produit concerné' : 'Product concerned', type: 'select', requis: true, options: [...options, { valeur: 'Autre', label: fr ? 'Autre produit' : 'Other product' }] },
    { nom: 'lot', label: fr ? 'Numéro de lot (BN), si vous l’avez' : 'Batch number (BN), if you have it', placeholder: 'BN…', aide: fr ? 'Imprimé sur le couvercle, l’étiquette ou le marquage du tube. Sans numéro, décrivez où et quand vous avez acheté le produit.' : 'Printed on the lid, the label or the pipe marking. Without it, say where and when you bought the product.' },
    { nom: 'motif', label: fr ? 'Motif' : 'Reason', type: 'select', requis: true, options: MOTIFS.map((m) => ({ valeur: m.valeur, label: m[lang] })) },
    { nom: 'fabrication', label: fr ? 'Date de fabrication' : 'Production date', type: 'date' },
    { nom: 'achat', label: fr ? 'Date d’achat' : 'Purchase date', type: 'date' },
    { nom: 'lieu', label: fr ? 'Lieu d’achat' : 'Where you bought it', placeholder: fr ? 'Quincaillerie, ville' : 'Shop, city', large: true },
    { nom: 'message', label: fr ? 'Décrivez le problème' : 'Describe the problem', type: 'textarea', requis: true },
    {
      nom: 'fichiers',
      label: fr ? 'Photos ou documents' : 'Photos or documents',
      type: 'file',
      multiple: true,
      accept: 'image/jpeg,image/png,image/webp,application/pdf',
      aide: fr ? 'Jusqu’à 3 fichiers, JPG, PNG, WEBP ou PDF, 4 Mo chacun.' : 'Up to 3 files, JPG, PNG, WEBP or PDF, 4 MB each.',
    },
  ]
}

export async function generateMetadata({ params }: PageProps<'/[lang]/garanties'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { title: L.titre[lang], description: L.intro[lang] }
}

export default async function PageGaranties({ params }: PageProps<'/[lang]/garanties'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)

  return (
    <>
      <EnTete
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]}
        filLabel={d.nav.fil}
        sur={L.sur[lang]}
        titre={L.titre[lang]}
        intro={L.intro[lang]}
        image="/media/covers/garantie-cover.webp"
        format="cote"
        actions={
          <>
            <a href="#reclamation" className="btn">
              {L.reclamer[lang]}
            </a>
            <Link href={chemin(lang, '/documents')} className="btn btn-trait">
              {L.documents[lang]}
            </Link>
          </>
        }
      />

      {/* ── Engagements ─────────────────────────────────────────────── */}
      <section aria-labelledby="engagements" className="conteneur py-[clamp(72px,9vw,140px)]" data-rail={L.engagements[lang]} data-ton="clair">
        <div className="grille items-start">
          <h2 id="engagements" className="lg:col-span-4 t-section m-0">
            {L.engagements[lang]}
          </h2>
          <ul className="lg:col-span-8 m-0 p-0 list-none grid gap-x-[var(--gouttiere)] sm:grid-cols-2 max-lg:mt-8">
            {engagements.map((e) => (
              <li key={e.nom.fr} className="border-t border-encre pt-4 pb-8" data-revele="">
                <h3 className="t-titre m-0">{tr(e.nom, lang)}</h3>
                <p className="mt-2.5 mb-0 second max-w-[44ch]">{tr(e.texte, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Ce qui le prouve : laboratoires et certifications ───────── */}
      <Section fond="blanc" aria-labelledby="preuves" className="bande" data-rail={L.preuves[lang]} data-ton="clair">
        <div className="conteneur">
          <div className="grille items-end">
            <h2 id="preuves" className="lg:col-span-6 t-section m-0">
              {L.preuves[lang]}
            </h2>
            <p className="lg:col-span-5 lg:col-start-8 m-0 max-lg:mt-5 chapo second">{L.preuvesTexte[lang]}</p>
          </div>
          <div className="mt-[clamp(32px,4vw,56px)] grid gap-x-[var(--gouttiere)] gap-y-8 md:grid-cols-2">
            {L.labo.map((l) => (
              <figure key={l.image} className="m-0" data-revele="">
                <div className="relative aspect-[16/10] overflow-hidden bg-platre">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                </div>
                <figcaption className="mt-3 text-[14px] second">{l.nom[lang]}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-[clamp(40px,5vw,72px)] overflow-x-auto" data-revele="">
            <table className="w-full min-w-[36rem] text-left border-collapse">
              <thead>
                <tr className="border-b border-encre text-[14px] second">
                  <th scope="col" className="font-semibold py-3 pr-6">
                    {L.certification[lang]}
                  </th>
                  <th scope="col" className="font-semibold py-3 pr-6">
                    {L.objet[lang]}
                  </th>
                  <th scope="col" className="font-semibold py-3">
                    {L.organisme[lang]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {certifications.map((c) => (
                  <tr key={c.nom} className="border-b border-trait">
                    <th scope="row" className="t-titre py-4 pr-6 font-semibold">
                      {nomNorme(c.nom, lang)}
                    </th>
                    <td className="py-4 pr-6">{tr(c.objet, lang)}</td>
                    <td className="py-4 second">{c.organisme}</td>
                  </tr>
                ))}
                {enCours.map((c) => (
                  <tr key={c.fr} className="border-b border-trait">
                    <th scope="row" className="t-titre py-4 pr-6 font-semibold">
                      MASE
                    </th>
                    <td className="py-4 pr-6">{tr(c, lang)}</td>
                    <td className="py-4 second">{L.enCours[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* ── Réclamation : trois étapes, puis le dossier ─────────────── */}
      <Section id="reclamation" fond="voile" aria-labelledby="reclamation-titre" className="scroll-mt-24 bande" data-rail={L.railReclamation[lang]} data-ton="clair">
        <div className="conteneur">
        <div className="grille items-end">
          <h2 id="reclamation-titre" className="lg:col-span-7 t-section m-0">
            {L.reclamation[lang]}
          </h2>
          <p className="lg:col-span-4 lg:col-start-9 m-0 max-lg:mt-5 second">{L.reclamationTexte[lang]}</p>
        </div>
        <ol className="mt-[clamp(32px,4vw,56px)] m-0 p-0 list-none grid gap-x-[var(--gouttiere)] gap-y-10 md:grid-cols-3">
          {etapesReclamation.map((e, i) => (
            <li key={e.image} data-revele="" style={{ ['--i' as string]: i }}>
              <div className="relative aspect-[4/3] overflow-hidden bg-platre">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
              </div>
              <p className="mt-5 mb-0 flex items-baseline gap-4 border-t border-encre pt-4">
                <span className="num text-[1.6rem] leading-none text-orange-fonce">{i + 1}</span>
                <span className="t-titre">{tr(e.titre, lang)}</span>
              </p>
              <p className="mt-2 mb-0 second max-w-[40ch]">{tr(e.texte, lang)}</p>
            </li>
          ))}
        </ol>

        <div className="grille items-start mt-[clamp(56px,7vw,104px)]">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 grid grid-cols-1 gap-10">
            <div>
              <h3 className="t-titre m-0">{L.ouLot[lang]}</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <figure className="m-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/media/pages/garanties/couvercle.webp" alt="" loading="lazy" className="block aspect-square w-full rounded-[2px] object-cover bg-voile" />
                  <figcaption className="mt-2 text-[13.5px] leading-snug second">{L.lotPeinture[lang]}</figcaption>
                </figure>
                <figure className="m-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/media/pages/garanties/pvc-numero-lot.webp" alt="" loading="lazy" className="block aspect-square w-full rounded-[2px] object-cover bg-voile" />
                  <figcaption className="mt-2 text-[13.5px] leading-snug second">{L.lotTube[lang]}</figcaption>
                </figure>
              </div>
            </div>
            <div className="border-t border-encre pt-5">
              <p className="t-titre m-0">{L.urgence[lang]}</p>
              <p className="mt-2 mb-3 text-[15px] second">{L.urgenceTexte[lang]}</p>
              <a href="tel:+2252723506458" className="cible num text-[1.9rem] leading-none hover:text-orange-fonce">
                +225 27 23 50 64 58
              </a>
            </div>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-12">
            <h3 className="t-bloc mt-0 mb-8">{L.formulaire[lang]}</h3>
            <Formulaire action={envoyerReclamation} lang={lang} champs={champs(lang)} textes={textesFormulaire(lang, { succesTexte: L.succes[lang] })} />
          </div>
        </div>
      </div>
      </Section>
    </>
  )
}
