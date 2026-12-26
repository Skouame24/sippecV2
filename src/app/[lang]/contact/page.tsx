import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { servicesContact, etapesReclamation } from '@/content/site'
import { contact, paysExport, chiffres, milliers } from '@/content/entreprise'
import { envoyerContact, envoyerReclamation } from '../formulaires'
import { champsReclamation } from '@/lib/reclamation'
import { SUCCES_RECLAMATION } from '@/content/reclamation'
import BoutonReclamation from '@/components/site/BoutonReclamation'
import VisuelEtape from '@/components/site/VisuelEtape'
import { textesFormulaire, optionsPays } from '@/lib/textes-formulaires'
import EnTete from '@/components/site/EnTete'
import Section from '@/components/site/Section'
import Formulaire, { type Champ } from '@/components/site/Formulaire'
import FormulaireContact from './FormulaireContact'
import { Suspense } from 'react'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Parlons de votre chantier.', en: 'Let’s talk about your project.' },
  fil: { fr: 'Contact', en: 'Contact' },
  intro: {
    fr: 'Un devis, un point de vente, une question ou une réclamation : choisissez la bonne porte, la bonne équipe vous répond. Le standard vous oriente aussi.',
    en: 'A quote, an outlet, a question or a claim: choose the right door and the right team answers. The switchboard can also direct you.',
  },
  portes: { fr: 'Votre demande', en: 'Your request' },
  hOuvrees: { fr: 'h ouvrées', en: 'working h' },
  porteDevis: {
    sur: { fr: 'Devis', en: 'Quote' },
    legende: { fr: 'pour un premier retour', en: 'for a first answer' },
    titre: { fr: 'Demander un devis', en: 'Request a quote' },
    texte: { fr: 'Quantités, chantier, livraison : un commercial chiffre votre besoin.', en: 'Quantities, site, delivery: a sales rep prices what you need.' },
    suivi: { fr: 'Numéro de suivi D-…', en: 'Tracking number D-…' },
  },
  porteAcheter: {
    sur: { fr: 'Achat', en: 'Buying' },
    legende: { fr: 'distributeurs en Côte d’Ivoire', en: 'dealers in Côte d’Ivoire' },
    titre: { fr: 'Où acheter', en: 'Where to buy' },
    texte: { fr: 'Quincailleries et négoces de matériaux : le service commercial vous indique le point de vente le plus proche.', en: 'Hardware stores and builders’ merchants: the sales team points you to the nearest outlet.' },
    suivi: { fr: 'Par téléphone ou WhatsApp', en: 'By phone or WhatsApp' },
  },
  porteReclamation: {
    sur: { fr: 'Réclamation', en: 'Claim' },
    legende: { fr: 'pour la réponse du service qualité', en: 'for the quality team’s answer' },
    titre: { fr: 'Signaler un problème produit', en: 'Report a product problem' },
    texte: { fr: 'Un défaut sur un seau, un sac ou un tube ? Le numéro de lot suffit pour remonter à sa fabrication.', en: 'A defect on a bucket, a bag or a pipe? The batch number is enough to trace how it was made.' },
    suivi: { fr: 'Numéro de suivi R-…', en: 'Tracking number R-…' },
  },
  porteEcrire: {
    sur: { fr: 'Message', en: 'Message' },
    legende: { fr: 'pour une réponse du service choisi', en: 'for an answer from the team you pick' },
    titre: { fr: 'Écrire à un service', en: 'Write to a team' },
    texte: { fr: 'Export, achats, communication, ressources humaines : votre message arrive au bon endroit.', en: 'Export, purchasing, communications, HR: your message reaches the right desk.' },
    suivi: { fr: 'Copie à info@sippec.com', en: 'Copy to info@sippec.com' },
  },
  railReclamation: { fr: 'Réclamation', en: 'Claim' },
  reclamationSur: { fr: 'Réclamation produit · Service qualité', en: 'Product claim · Quality team' },
  reclamationTitre: { fr: 'Un problème avec un produit SIPPEC ?', en: 'A problem with a SIPPEC product?' },
  reclamationTexte: {
    fr: 'Chaque réclamation reçoit un numéro R-… et arrive directement au service qualité, qui vous répond sous 72 heures ouvrées. Gardez le produit et votre preuve d’achat.',
    en: 'Every claim gets an R-… number and goes straight to the quality team, who answer within 72 working hours. Keep the product and your proof of purchase.',
  },
  reclamationBouton: { fr: 'Faire une réclamation', en: 'Make a claim' },
  reclamationAssistant: { fr: 'Me faire guider par l’assistant', en: 'Let the assistant guide me' },
  reclamationAssistantTexte: {
    fr: 'L’assistant pose les questions une à une, vous aide à trouver le numéro de lot et vous donne le numéro R-… à la fin.',
    en: 'The assistant asks the questions one at a time, helps you find the batch number and gives you the R-… number at the end.',
  },
  reclamationFormulaire: { fr: 'Remplir le formulaire', en: 'Fill in the form' },
  reclamationFormulaireTitre: { fr: 'Le formulaire de réclamation', en: 'The claim form' },
  reclamationFormulaireTexte: {
    fr: 'Les champs marqués sont obligatoires. Sans numéro de lot, indiquez où et quand vous avez acheté le produit.',
    en: 'Marked fields are required. Without a batch number, say where and when you bought the product.',
  },
  reclamationGaranties: { fr: 'Nos garanties', en: 'Our guarantees' },
  etape: { fr: 'Étape', en: 'Step' },
  urgence: { fr: 'Un problème sur un chantier en cours ?', en: 'A problem on a live site?' },
  urgenceTexte: { fr: 'Appelez le service commercial, qui alerte la qualité.', en: 'Call the sales team, who will alert quality control.' },
  servicesTexte: { fr: `Chaque service a sa ligne directe. Le standard reste joignable au ${contact.standard}.`, en: `Every team has a direct line. The switchboard is on ${contact.standard}.` },
  qualite: { fr: 'Service qualité', en: 'Quality team' },
  qualiteTexte: { fr: 'Réclamations sur un produit : le formulaire demande le numéro de lot et vos photos.', en: 'Product claims: the form asks for the batch number and your photos.' },
  qualiteDelai: { fr: 'Réponse sous 72 h ouvrées', en: 'Answer within 72 working h' },
  exportSur: { fr: '9 pays · Côte d’Ivoire comprise', en: '9 countries · Côte d’Ivoire included' },
  distributeurSur: { fr: 'Réseau de distribution', en: 'Dealer network' },
  distributeursLegende: { fr: 'distributeurs', en: 'dealers' },
  vehiculesLegende: { fr: 'véhicules de livraison', en: 'delivery vehicles' },
  camionAlt: { fr: 'Camion de livraison SIPPEC', en: 'SIPPEC delivery truck' },
  venir: { fr: 'Le complexe de Yopougon', en: 'The Yopougon complex' },
  venirSur: { fr: 'Nous rendre visite', en: 'Visit us' },
  itineraire: { fr: 'Itinéraire dans Google Maps', en: 'Directions in Google Maps' },
  formulaireReclamation: { fr: 'Pour un produit défectueux, le formulaire de réclamation demande le numéro de lot :', en: 'For a faulty product, the claim form asks for the batch number:' },
  standard: { fr: 'Standard', en: 'Switchboard' },
  services: { fr: 'Le bon interlocuteur', en: 'The right contact' },
  sur: { fr: 'Contact · Yopougon, Abidjan', en: 'Contact · Yopougon, Abidjan' },
  appeler: { fr: 'Appeler', en: 'Call' },
  ecrire: { fr: 'Écrire au service', en: 'Write to this team' },
  formulaire: { fr: 'Écrivez-nous', en: 'Write to us' },
  formulaireTexte: {
    fr: 'Choisissez le service : votre message arrive chez lui, avec une copie à info@sippec.com.',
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
    fr: `Plus de ${chiffres.distributeurs} distributeurs vendent les produits SIPPEC. Quincaillerie, négoce de matériaux ou entreprise du bâtiment : présentez votre activité, le service commercial vous rappelle.`,
    en: `More than ${milliers(chiffres.distributeurs, 'en')} dealers sell SIPPEC products. Hardware store, builders’ merchant or contractor: tell us about your business and our sales team will call you back.`,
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

/** Recherche publique du complexe dans Google Maps (simple lien, aucune carte intégrée) */
const ITINERAIRE = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('SIPPEC Zone industrielle de Yopougon Abidjan')}`

const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/contact'), title: L.fil[lang], description: L.intro[lang] }
}

export default async function PageContact({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const lienService = (s: string) => `${chemin(lang, '/contact')}?service=${s}#formulaire`
  const reclamer = '#formulaire-reclamation'

  /* Les trois portes : chaque demande a son délai et son numéro de suivi */
  const portes = [
    { id: 'devis', delai: '24', unite: 'h', href: chemin(lang, '/devis'), ...L.porteDevis },
    { id: 'acheter', delai: lang === 'fr' ? '1 000' : '1,000', unite: '+', href: chemin(lang, '/ou-acheter'), ...L.porteAcheter },
    { id: 'ecrire', delai: '24', unite: 'h', href: '#formulaire', ...L.porteEcrire },
    { id: 'reclamation', delai: '72', unite: L.hOuvrees[lang], href: '#reclamation', ...L.porteReclamation },
  ]

  return (
    <>
      <EnTete
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]}
        filLabel={d.nav.fil}
        sur={L.sur[lang]}
        titre={L.titre[lang]}
        intro={L.intro[lang]}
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
        enfants={
          <nav aria-label={L.portes[lang]} className="portes-contact">
            <ol>
              {portes.map((p, k) => (
                <li key={p.id} data-porte={p.id} data-revele="" style={{ ['--i' as string]: k }}>
                  <a href={p.href}>
                    <span className="portes-contact__haut">
                      <span className="portes-contact__numero">{String(k + 1).padStart(2, '0')}</span>
                      <span className="portes-contact__sur">{p.sur[lang]}</span>
                    </span>
                    <span className="portes-contact__delai num">
                      {p.delai}
                      <small>{p.unite}</small>
                    </span>
                    <span className="portes-contact__legende">{p.legende[lang]}</span>
                    <span className="portes-contact__titre">{p.titre[lang]}</span>
                    <span className="portes-contact__texte">{p.texte[lang]}</span>
                    <span className="portes-contact__suivi">{p.suivi[lang]}</span>
                    <span className="portes-contact__fleche" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      {/* ── Les services, en index ─────────────────────────────────── */}
      <Section aria-labelledby="services-titre" fond="voile" className="bande" data-rail={L.services[lang]} data-ton="clair">
        <div className="conteneur">
          <div className="grille items-end">
            <h2 id="services-titre" className="t-section m-0 lg:col-span-7">
              {L.services[lang]}
            </h2>
            <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.servicesTexte[lang]}</p>
          </div>
          <ul className="mt-[clamp(32px,4vw,56px)] m-0 p-0 list-none border-t border-encre">
            {servicesContact.map((s, k) => (
              <li key={s.id} data-revele="" style={{ ['--i' as string]: k }} className="ligne-service">
                <span className="ligne-service__numero num">{String(k + 1).padStart(2, '0')}</span>
                <span>
                  <span className="t-bloc block">{tr(s.nom, lang)}</span>
                  <span className="block mt-2 text-[15px] second max-w-[56ch]">{tr(s.texte, lang)}</span>
                </span>
                <span className="ligne-service__actions">
                  <a href={tel(s.tel)} className="cible num text-[1.5rem] leading-none hover:text-orange-fonce">
                    {s.tel}
                  </a>
                  <a href={lienService(s.id)} className="cible lien text-[15px] font-semibold">
                    {L.ecrire[lang]}
                  </a>
                </span>
              </li>
            ))}
            {/* Le service qualité en dernier : les réclamations passent par leur formulaire, avec le numéro de lot */}
            <li data-revele="" className="ligne-service ligne-service--qualite">
              <span className="ligne-service__numero num">{String(servicesContact.length + 1).padStart(2, '0')}</span>
              <span>
                <span className="t-bloc block">{L.qualite[lang]}</span>
                <span className="block mt-2 text-[15px] second max-w-[56ch]">{L.qualiteTexte[lang]}</span>
              </span>
              <span className="ligne-service__actions">
                <span className="text-[15px] second">{L.qualiteDelai[lang]}</span>
                <a href={reclamer} className="cible lien text-[15px] font-semibold">
                  {L.reclamationBouton[lang]}
                </a>
              </span>
            </li>
          </ul>
        </div>
      </Section>

      {/* ── Export ─────────────────────────────────────────────────── */}
      <Section id="export" fond="blanc" aria-labelledby="export-titre" className="scroll-mt-24 bande" data-rail={L.export[lang]} data-ton="clair">
        <div className="conteneur grille items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden" data-revele="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/pages/commercial/sippec-presence-afrique-cote-divoire.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-contain" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 max-lg:mt-10" data-revele="">
            <p className="sur-page">{L.exportSur[lang]}</p>
            <h2 id="export-titre" className="t-section m-0">
              {L.export[lang]}
            </h2>
            <p className="mt-5 mb-0">{L.exportTexte[lang]}</p>
            <h3 className="t-titre mt-9 mb-3">{L.pays[lang]}</h3>
            <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
              {[{ fr: 'Côte d’Ivoire', en: 'Côte d’Ivoire' }, ...paysExport].map((p) => (
                <li key={p.fr} className="border border-trait px-3 py-1.5 text-[14.5px] font-medium">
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
      <Section id="distributeur" fond="platre" aria-labelledby="distributeur-titre" className="scroll-mt-24 bande" data-rail={L.distributeur[lang]} data-ton="clair">
        <div className="conteneur grille items-center">
          <div className="lg:col-span-5 max-lg:order-2 max-lg:mt-10" data-revele="">
            <p className="sur-page">{L.distributeurSur[lang]}</p>
            <h2 id="distributeur-titre" className="t-section m-0">
              {L.distributeur[lang]}
            </h2>
            <p className="mt-5 mb-0">{L.distributeurTexte[lang]}</p>
            <dl className="mt-8 m-0 grid grid-cols-2 border-t border-encre">
              {[
                [`${chiffres.distributeurs.replace(/[\s\u00a0\u202f]/, lang === 'en' ? ',' : '\u202f')}+`, L.distributeursLegende[lang]],
                [chiffres.vehicules, L.vehiculesLegende[lang]],
              ].map(([v, l], k) => (
                <div key={l} className={`pt-4 pr-4 ${k ? 'border-l border-trait pl-5' : ''}`}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="m-0 num text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none">{v}</dd>
                  <dd className="m-0 mt-2 text-[14.5px] second">{l}</dd>
                </div>
              ))}
            </dl>
            <a href={lienService('distributeur')} className="btn btn-plein mt-8">
              {L.distributeurBouton[lang]}
            </a>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 max-lg:order-1 relative aspect-[16/10] overflow-hidden bg-voile" data-revele="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/pages/presentation/sippec-camion-livraison.jpg" alt={L.camionAlt[lang]} loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
        </div>
      </Section>

      {/* ── Le complexe : l'adresse sur la vue aérienne ─────────────── */}
      <section aria-labelledby="venir-titre" className="venir-contact" data-rail={L.venir[lang]} data-ton="clair">
        <div className="conteneur venir-contact__grille">
          <div className="venir-contact__carte" data-revele="">
            <p className="sur-page">{L.venirSur[lang]}</p>
            <h2 id="venir-titre" className="t-bloc m-0">
              {L.venir[lang]}
            </h2>
            <address className="not-italic mt-4 text-[16px] leading-relaxed">
              SIPPEC
              {contact.adresse.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a href={ITINERAIRE} target="_blank" rel="noopener noreferrer" className="cible lien inline-block mt-5 font-semibold">
              {L.itineraire[lang]}
            </a>
          </div>
          <div className="venir-contact__photo" data-revele="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/groupe/usine.webp" alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      {/* ── Écrire ─────────────────────────────────────────────────── */}
      <Section id="formulaire" fond="voile" aria-labelledby="formulaire-titre" className="scroll-mt-24 bande" data-rail={L.formulaire[lang]} data-ton="clair">
        <div className="conteneur grille items-start">
          <div className="lg:col-span-4">
            <h2 id="formulaire-titre" className="t-section m-0">
              {L.formulaire[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[44ch]">{L.formulaireTexte[lang]}</p>
            <p className="mt-6 mb-0 border-t border-encre pt-4 text-[15px] max-w-[44ch]">
              {L.formulaireReclamation[lang]}{' '}
              <a href={reclamer} className="lien font-semibold">
                {L.reclamationBouton[lang]}
              </a>
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-12">
            {/* Service présélectionné lu dans le navigateur (?service=…) : la page reste pré-générée */}
            <Suspense fallback={<Formulaire action={envoyerContact} lang={lang} champs={champs(lang)} textes={textesFormulaire(lang, { succesTexte: L.succes[lang] })} />}>
              <FormulaireContact action={envoyerContact} lang={lang} champs={champs(lang)} textes={textesFormulaire(lang, { succesTexte: L.succes[lang] })} />
            </Suspense>
          </div>
        </div>
      </Section>
      {/* ── Réclamation : en dernier, après l’achat et les questions (tour du 26/12) ───────── */}
      <section id="reclamation" aria-labelledby="reclamation-titre" className="reclamation-contact scroll-mt-24" data-rail={L.railReclamation[lang]} data-ton="clair">
        <div className="conteneur grille items-start">
          <div className="lg:col-span-5 lg:row-span-2 lg:sticky lg:top-28" data-revele="">
            <p className="sur-page">{L.reclamationSur[lang]}</p>
            <h2 id="reclamation-titre" className="t-section m-0 text-[clamp(2.2rem,4vw,3.8rem)] max-w-[14ch]">
              {L.reclamationTitre[lang]}
            </h2>
            <p className="reclamation-contact__chiffre num" aria-hidden="true">
              72<small>{L.hOuvrees[lang]}</small>
            </p>
            <p className="m-0 mt-4 second max-w-[44ch]">{L.reclamationTexte[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BoutonReclamation>{L.reclamationAssistant[lang]}</BoutonReclamation>
              <a href={reclamer} className="btn btn-trait">
                {L.reclamationFormulaire[lang]}
              </a>
            </div>
            <p className="m-0 mt-3 text-[14.5px] second max-w-[44ch]">{L.reclamationAssistantTexte[lang]}</p>
            <Link href={chemin(lang, '/garanties')} className="cible lien inline-flex items-center mt-2 text-[15px] font-semibold">
              {L.reclamationGaranties[lang]}
            </Link>
            <div className="mt-10 border-t border-encre pt-5">
              <p className="t-titre m-0">{L.urgence[lang]}</p>
              <p className="mt-2 mb-3 text-[15px] second">{L.urgenceTexte[lang]}</p>
              <a href={tel(contact.commercial)} className="cible num text-[1.9rem] leading-none hover:text-orange-fonce">
                {contact.commercial}
              </a>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7 max-lg:mt-12 m-0 p-0 list-none reclamation-contact__etapes">
            {etapesReclamation.map((e, i) => (
              <li key={e.image} data-revele="" style={{ ['--i' as string]: i }}>
                <span className="reclamation-contact__photo">
                  <VisuelEtape e={e} lang={lang} />
                </span>
                <span>
                  <span className="reclamation-contact__pas">
                    {L.etape[lang]} {i + 1}
                  </span>
                  <span className="t-bloc block mt-1.5">{tr(e.titre, lang)}</span>
                  <span className="block mt-2 second max-w-[42ch]">{tr(e.texte, lang)}</span>
                </span>
              </li>
            ))}
          </ol>
          {/* Le formulaire lui-même, sur la page : plus besoin de passer par Garanties */}
          <div id="formulaire-reclamation" className="lg:col-span-6 lg:col-start-7 reclamation-contact__formulaire scroll-mt-28">
            <h3 className="t-bloc m-0">{L.reclamationFormulaireTitre[lang]}</h3>
            <p className="mt-3 mb-8 second max-w-[52ch]">{L.reclamationFormulaireTexte[lang]}</p>
            <Formulaire action={envoyerReclamation} lang={lang} prefixe="r" champs={champsReclamation(lang)} textes={textesFormulaire(lang, { succesTexte: SUCCES_RECLAMATION[lang] })} />
          </div>
        </div>
      </section>
    </>
  )
}
