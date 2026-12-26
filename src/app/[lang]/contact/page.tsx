import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { servicesContact } from '@/content/site'
import { contact, paysExport, chiffres, milliers, indicatifsExport } from '@/content/entreprise'
import { envoyerContact, envoyerReclamation } from '../formulaires'
import { champsReclamation } from '@/lib/reclamation'
import { SUCCES_RECLAMATION } from '@/content/reclamation'
import BoutonReclamation from '@/components/site/BoutonReclamation'
import { textesFormulaire, optionsPays } from '@/lib/textes-formulaires'
import Fil from '@/components/site/Fil'
import Formulaire, { type Champ } from '@/components/site/Formulaire'
import FormulaireContact from './FormulaireContact'
import ChoixContact, { type Choix } from './ChoixContact'
import FormulaireDevis from '../devis/FormulaireDevis'
import { Suspense } from 'react'
import { canon } from '@/lib/seo'

const L = {
  question: { fr: 'Que voulez-vous faire ?', en: 'What would you like to do?' },
  choixLabel: { fr: 'Votre demande', en: 'Your request' },
  cDevisTitre: { fr: 'Demander un devis', en: 'Request a quote' },
  cDevisDelai: { fr: 'Réponse sous 24 h, avec un numéro de suivi', en: 'Answer within 24 h, with a tracking number' },
  cDevisPanneau: { fr: 'Votre devis, question par question. Un commercial vous répond sous 24 heures ouvrées, avec un numéro de suivi.', en: 'Your quote, one question at a time. A sales rep answers within 24 working hours, with a tracking number.' },
  cEcrireTitre: { fr: 'Poser une question', en: 'Ask a question' },
  cEcrireDelai: { fr: 'Réponse sous 24 h', en: 'Answer within 24 h' },
  cDistribTitre: { fr: 'Devenir distributeur', en: 'Become a dealer' },
  cDistribTexte: { fr: 'Quincaillerie, négoce ou entreprise du bâtiment : présentez votre activité.', en: 'Hardware store, merchant or contractor: tell us about your business.' },
  cDistribDelai: { fr: 'Rappel du service commercial', en: 'Call back from sales' },
  cReclamDelai: { fr: 'Réponse sous 72 h ouvrées, avec un numéro de suivi', en: 'Answer within 72 working h, with a tracking number' },
  pointVente: { fr: 'Vous cherchez un point de vente ?', en: 'Looking for an outlet?' },
  lignes: { fr: 'Les lignes directes', en: 'Direct lines' },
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
    suivi: { fr: 'Avec un numéro de suivi', en: 'With a tracking number' },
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
    suivi: { fr: 'Avec un numéro de suivi', en: 'With a tracking number' },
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
    fr: 'Chaque réclamation reçoit un numéro de suivi et arrive directement au service qualité, qui vous répond sous 72 heures ouvrées. Gardez le produit et votre preuve d’achat.',
    en: 'Every claim gets a tracking number and goes straight to the quality team, who answer within 72 working hours. Keep the product and your proof of purchase.',
  },
  reclamationBouton: { fr: 'Faire une réclamation', en: 'Make a claim' },
  reclamationAssistant: { fr: 'Me faire guider par l’assistant', en: 'Let the assistant guide me' },
  reclamationAssistantTexte: {
    fr: 'L’assistant pose les questions une à une, vous aide à trouver le numéro de lot et vous donne le numéro de suivi à la fin.',
    en: 'The assistant asks the questions one at a time, helps you find the batch number and gives you the tracking number at the end.',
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
  const pays = paysExport.map((x) => ({ nom: tr(x, lang), indicatif: indicatifsExport[x.fr] }))
  const textesContact = textesFormulaire(lang, { succesTexte: L.succes[lang] })
  const choix: Choix[] = [
    { id: 'devis', titre: L.cDevisTitre[lang], texte: L.porteDevis.texte[lang], delai: L.cDevisDelai[lang], panneauTitre: L.cDevisTitre[lang], panneauTexte: L.cDevisPanneau[lang] },
    { id: 'ecrire', titre: L.cEcrireTitre[lang], texte: L.porteEcrire.texte[lang], delai: L.cEcrireDelai[lang], panneauTitre: L.formulaire[lang], panneauTexte: L.formulaireTexte[lang] },
    { id: 'distributeur', titre: L.cDistribTitre[lang], texte: L.cDistribTexte[lang], delai: L.cDistribDelai[lang], panneauTitre: L.distributeur[lang], panneauTexte: L.distributeurTexte[lang] },
    { id: 'reclamation', titre: L.porteReclamation.titre[lang], texte: L.porteReclamation.texte[lang], delai: L.cReclamDelai[lang], panneauTitre: L.reclamationTitre[lang], panneauTexte: L.reclamationTexte[lang] },
  ]

  return (
    <>
      {/* ── Que voulez-vous faire ? Quatre choix, un seul formulaire ouvert (26/12/2026) ── */}
      <section className="contact-choix" data-ton="clair">
        <div className="conteneur">
          <Fil etapes={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]} label={d.nav.fil} />
          <h1>{L.question[lang]}</h1>
          <ChoixContact
            label={L.choixLabel[lang]}
            choix={choix}
            panneaux={{
              devis: <FormulaireDevis lang={lang} produits="" destinationInitiale="local" pays={pays} />,
              ecrire: (
                // Service présélectionné lu dans le navigateur (?service=…) : la page reste pré-générée
                <Suspense fallback={<Formulaire action={envoyerContact} lang={lang} champs={champs(lang)} textes={textesContact} />}>
                  <FormulaireContact action={envoyerContact} lang={lang} champs={champs(lang)} textes={textesContact} />
                </Suspense>
              ),
              distributeur: <Formulaire action={envoyerContact} lang={lang} prefixe="d" champs={champs(lang, 'distributeur')} textes={textesContact} />,
              reclamation: (
                <>
                  <p className="m-0 mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] second">
                    <BoutonReclamation className="btn btn-trait">{L.reclamationAssistant[lang]}</BoutonReclamation>
                    <span className="max-w-[44ch]">{L.reclamationAssistantTexte[lang]}</span>
                  </p>
                  <Formulaire action={envoyerReclamation} lang={lang} prefixe="r" champs={champsReclamation(lang)} textes={textesFormulaire(lang, { succesTexte: SUCCES_RECLAMATION[lang] })} />
                </>
              ),
            }}
          />
          <p className="choix-contact__aide">
            <span>
              {L.pointVente[lang]}{' '}
              <Link href={chemin(lang, '/ou-acheter')} className="lien font-semibold">
                {L.porteAcheter.titre[lang]}
              </Link>
            </span>
            <span>
              {L.standard[lang]}{' '}
              <a href={tel(contact.standard)} className="lien num">
                {contact.standard}
              </a>
            </span>
          </p>
        </div>
      </section>

      {/* ── Les lignes directes et l'adresse, en une bande ── */}
      <section className="contact-lignes" aria-labelledby="lignes-titre" data-ton="clair">
        <div className="conteneur">
          <h2 id="lignes-titre" className="t-titre m-0 mb-6">
            {L.lignes[lang]}
          </h2>
          <ul>
            {servicesContact.map((s) => (
              <li key={s.id}>
                <small>{tr(s.nom, lang)}</small>
                <a href={tel(s.tel)} className="cible num text-[1.25rem] hover:text-orange-fonce">
                  {s.tel}
                </a>
              </li>
            ))}
            <li>
              <small>E-mail</small>
              <a href={`mailto:${contact.email}`} className="cible lien">
                {contact.email}
              </a>
            </li>
            <li>
              <small>{L.adresse[lang]}</small>
              <address className="not-italic text-[15px] leading-snug">{contact.adresse.join(', ')}</address>
              <a href={ITINERAIRE} target="_blank" rel="noopener noreferrer" className="cible lien text-[15px] font-semibold">
                {L.itineraire[lang]}
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
