import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { servicesContact } from '@/content/site'
import { contact, paysExport, chiffres } from '@/content/entreprise'
import { envoyerContact } from '../formulaires'
import { textesFormulaire, optionsPays } from '@/lib/textes-formulaires'
import EnTete from '@/components/site/EnTete'
import Section from '@/components/site/Section'
import Formulaire, { type Champ } from '@/components/site/Formulaire'

const L = {
  titre: { fr: 'Nous contacter', en: 'Contact us' },
  fil: { fr: 'Contact', en: 'Contact' },
  intro: {
    fr: 'Un standard, des services dédiés et une réponse sous 24 heures. Appelez directement le bon service, ou écrivez-nous : votre message lui est transmis.',
    en: 'One switchboard, dedicated teams and an answer within 24 hours. Call the right team directly, or write to us: your message goes straight to them.',
  },
  standard: { fr: 'Standard', en: 'Switchboard' },
  services: { fr: 'Le bon interlocuteur', en: 'The right contact' },
  appeler: { fr: 'Appeler', en: 'Call' },
  ecrire: { fr: 'Écrire au service', en: 'Write to this team' },
  formulaire: { fr: 'Écrivez-nous', en: 'Write to us' },
  formulaireTexte: {
    fr: 'Choisissez le service : votre message arrive chez lui, avec une copie à info@sippec.com.',
    en: 'Pick the team: your message reaches them directly, with a copy to info@sippec.com.',
  },
  adresse: { fr: 'Adresse', en: 'Address' },
  export: { fr: 'Service export', en: 'Export desk' },
  exportTexte: {
    fr: 'SIPPEC livre ses tubes, peintures et produits de finition dans la sous-région. Le service export prépare vos cotations, la logistique et les documents de vos commandes.',
    en: 'SIPPEC ships its pipes, paints and finishing products across West and Central Africa. The export desk handles your quotations, logistics and shipping documents.',
  },
  exportBouton: { fr: 'Écrire au service export', en: 'Write to the export desk' },
  pays: { fr: 'Pays desservis', en: 'Countries served' },
  distributeur: { fr: 'Devenir distributeur', en: 'Become a dealer' },
  distributeurTexte: {
    fr: `Plus de ${chiffres.distributeurs} distributeurs vendent les produits SIPPEC. Quincaillerie, négoce de matériaux ou entreprise du bâtiment : présentez votre activité, le service commercial vous rappelle.`,
    en: `More than ${chiffres.distributeurs} dealers sell SIPPEC products. Hardware store, builders’ merchant or contractor: tell us about your business and our sales team will call you back.`,
  },
  distributeurBouton: { fr: 'Présenter mon activité', en: 'Tell us about my business' },
  succes: {
    fr: 'Votre message est enregistré et transmis au service choisi, qui vous répond sous 24 heures ouvrées.',
    en: 'Your message is recorded and sent to the team you chose, who will answer within 24 working hours.',
  },
}

const SERVICES_FORM = [
  { valeur: 'commercial', fr: 'Commercial', en: 'Sales' },
  { valeur: 'export', fr: 'Export', en: 'Export' },
  { valeur: 'distributeur', fr: 'Devenir distributeur', en: 'Become a dealer' },
  { valeur: 'achats', fr: 'Achats', en: 'Purchasing' },
  { valeur: 'communication', fr: 'Communication', en: 'Communications' },
  { valeur: 'rh', fr: 'RH', en: 'HR' },
]

function champs(lang: Locale, service?: string): Champ[] {
  const fr = lang === 'fr'
  return [
    {
      nom: 'service',
      label: fr ? 'Service' : 'Team',
      type: 'radio',
      defaut: SERVICES_FORM.some((s) => s.valeur === service) ? service : 'commercial',
      options: SERVICES_FORM.map((s) => ({ valeur: s.valeur, label: s[lang] })),
    },
    { nom: 'nom', label: fr ? 'Nom et prénom' : 'Full name', requis: true, autoComplete: 'name' },
    { nom: 'entreprise', label: fr ? 'Entreprise' : 'Company', autoComplete: 'organization' },
    { nom: 'email', label: 'E-mail', type: 'email', requis: true, autoComplete: 'email' },
    { nom: 'telephone', label: fr ? 'Téléphone' : 'Phone', type: 'tel', autoComplete: 'tel' },
    { nom: 'pays', label: fr ? 'Pays' : 'Country', type: 'select', options: optionsPays(lang), defaut: 'Côte d’Ivoire', large: true },
    { nom: 'message', label: 'Message', type: 'textarea', requis: true },
  ]
}

const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { title: L.fil[lang], description: L.intro[lang] }
}

export default async function PageContact({ params, searchParams }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const q = await searchParams
  const service = typeof q.service === 'string' ? q.service : undefined
  const lienService = (s: string) => `${chemin(lang, '/contact')}?service=${s}#formulaire`

  return (
    <>
      <EnTete
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]}
        filLabel={d.nav.fil}
        titre={L.titre[lang]}
        intro={L.intro[lang]}
        image="/media/covers/cover-contacts.webp"
        actions={
          <>
            <a href={tel(contact.standard)} className="btn btn-plein">
              <span>
                {L.standard[lang]} <span className="num text-[1.1rem]">{contact.standard}</span>
              </span>
            </a>
            <a href={`mailto:${contact.email}`} className="btn btn-trait">
              {contact.email}
            </a>
          </>
        }
      />

      {/* ── Les services, en index ─────────────────────────────────── */}
      <section aria-labelledby="services-titre" className="conteneur pb-[clamp(72px,9vw,140px)]">
        <h2 id="services-titre" className="t-section m-0">
          {L.services[lang]}
        </h2>
        <ul className="panneau mt-[clamp(32px,4vw,56px)] m-0 px-[clamp(16px,2.2vw,32px)] py-1 list-none">
          {servicesContact.map((s) => (
            <li key={s.id} className="grid gap-x-[var(--gouttiere)] gap-y-4 py-6 border-b border-trait last:border-b-0 grid-cols-[96px_minmax(0,1fr)] md:grid-cols-[160px_minmax(0,1fr)_auto] md:items-center">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-voile row-span-2 md:row-span-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
              </span>
              <span>
                <span className="t-bloc block">{tr(s.nom, lang)}</span>
                <span className="block mt-2 text-[15px] second max-w-[56ch]">{tr(s.texte, lang)}</span>
              </span>
              <span className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end">
                <a href={tel(s.tel)} className="cible num text-[1.5rem] leading-none hover:text-orange-fonce">
                  {s.tel}
                </a>
                <a href={lienService(s.id)} className="cible lien text-[15px] font-semibold">
                  {L.ecrire[lang]}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Export ─────────────────────────────────────────────────── */}
      <Section id="export" fond="blanc" bord="courbe" aria-labelledby="export-titre" className="scroll-mt-24 bande">
        <div className="conteneur grille items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-[18px] bg-voile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/pages/commercial/sippec-presence-afrique-cote-divoire.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 max-lg:mt-10">
            <h2 id="export-titre" className="t-section m-0">
              {L.export[lang]}
            </h2>
            <p className="mt-5 mb-0">{L.exportTexte[lang]}</p>
            <h3 className="t-titre mt-9 mb-3">{L.pays[lang]}</h3>
            <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
              {[{ fr: 'Côte d’Ivoire', en: 'Côte d’Ivoire' }, ...paysExport].map((p) => (
                <li key={p.fr} className="rounded-full bg-platre px-3.5 py-1.5 text-[15px] font-medium">
                  {tr(p, lang)}
                </li>
              ))}
            </ul>
            <a href={lienService('export')} className="btn btn-plein mt-8">
              {L.exportBouton[lang]}
            </a>
          </div>
        </div>
      </Section>

      {/* ── Devenir distributeur ────────────────────────────────────── */}
      <Section id="distributeur" fond="platre" bord="courbe" sens={-1} aria-labelledby="distributeur-titre" className="scroll-mt-24 bande">
        <div className="conteneur grille items-center">
          <div className="lg:col-span-5 max-lg:order-2 max-lg:mt-10">
            <h2 id="distributeur-titre" className="t-section m-0">
              {L.distributeur[lang]}
            </h2>
            <p className="mt-5 mb-0">{L.distributeurTexte[lang]}</p>
            <a href={lienService('distributeur')} className="btn btn-plein mt-8">
              {L.distributeurBouton[lang]}
            </a>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 max-lg:order-1 relative aspect-[4/3] overflow-hidden rounded-[18px] bg-voile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/pages/commercial/devernir-distributeur.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_12%]" />
          </div>
        </div>
      </Section>

      {/* ── Écrire ─────────────────────────────────────────────────── */}
      <Section id="formulaire" fond="voile" bord="dents" aria-labelledby="formulaire-titre" className="scroll-mt-24 bande">
        <div className="conteneur grille items-start">
          <div className="lg:col-span-4">
            <h2 id="formulaire-titre" className="t-section m-0">
              {L.formulaire[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[44ch]">{L.formulaireTexte[lang]}</p>
            <h3 className="t-titre mt-10 mb-2">{L.adresse[lang]}</h3>
            <address className="not-italic text-[15px] leading-relaxed">
              SIPPEC
              {contact.adresse.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-12">
            <Formulaire action={envoyerContact} lang={lang} champs={champs(lang, service)} textes={textesFormulaire(lang, { succesTexte: L.succes[lang] })} />
          </div>
        </div>
      </Section>
    </>
  )
}
