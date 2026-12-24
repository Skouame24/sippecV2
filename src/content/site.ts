/*
  Contenus institutionnels et services, repris des pages de sippec.ci
  (présentation, contacts, carrières, garanties, réclamations, Académie, service commercial)
  et du questionnaire de cadrage. Les points à vérifier sont listés dans A-CONFIRMER.md.
*/
import type { T } from '@/i18n/config'

export type Service = { id: string; nom: T; texte: T; href: string; univers?: ('plasturgie' | 'peinture' | 'finition')[] }

/** Outils et services, dans l'ordre du menu « Services » */
export const services: Service[] = [
  {
    id: 'trouver',
    nom: { fr: 'Je choisis mon produit', en: 'Find my product' },
    texte: { fr: 'Trois questions sur votre chantier, les bons produits SIPPEC.', en: 'Three questions about your project, the right SIPPEC products.' },
    href: '/trouver',
  },
  {
    id: 'calculette',
    nom: { fr: 'Calculette peinture', en: 'Paint calculator' },
    texte: { fr: 'La quantité de fixateur, d’enduit et de peinture pour vos murs.', en: 'How much primer, filler and paint your walls need.' },
    href: '/calculette',
    univers: ['peinture'],
  },
  {
    id: 'simulateur',
    nom: { fr: 'Simulateur de couleurs', en: 'Colour simulator' },
    texte: { fr: 'Essayez les teintes sur une pièce et téléchargez la référence.', en: 'Try colours on a room and download the reference.' },
    href: '/simulateur',
    univers: ['peinture'],
  },
  {
    id: 'configurateur',
    nom: { fr: 'Configurateur de tube', en: 'Pipe configurator' },
    texte: { fr: 'Diamètre et pression : l’épaisseur et le marquage du tube PVC.', en: 'Diameter and pressure: wall thickness and marking of the PVC pipe.' },
    href: '/metiers/plasturgie#configurateur',
    univers: ['plasturgie'],
  },
  {
    id: 'documents',
    nom: { fr: 'Fiches et certificats', en: 'Data sheets and certificates' },
    texte: { fr: 'Fiches techniques en PDF sans inscription, certificats sur demande.', en: 'PDF data sheets without sign-up, certificates on request.' },
    href: '/documents',
  },
  {
    id: 'academie',
    nom: { fr: 'SIPPEC Académie', en: 'SIPPEC Academy' },
    texte: { fr: 'Formation gratuite des peintres et des plombiers.', en: 'Free training for painters and plumbers.' },
    href: '/academie',
  },
  {
    id: 'garanties',
    nom: { fr: 'Garanties et réclamations', en: 'Guarantees and claims' },
    texte: { fr: 'Nos engagements qualité et la réclamation en ligne, avec un numéro de dossier.', en: 'Our quality commitments and online claims, with a case number.' },
    href: '/garanties',
  },
]

/** Services joignables (page Contacts de sippec.ci) */
export const servicesContact: { id: string; nom: T; texte: T; tel: string; image: string }[] = [
  {
    id: 'commercial',
    nom: { fr: 'Service commercial', en: 'Sales' },
    texte: {
      fr: 'Un projet ou un chantier : prescription technique et devis sur mesure.',
      en: 'A project or a site: technical advice and a tailored quote.',
    },
    tel: '+225 27 23 50 64 58',
    image: '/media/pages/contacts/cover-service-commerciale.webp',
  },
  {
    id: 'achats',
    nom: { fr: 'Service achats', en: 'Purchasing' },
    texte: { fr: 'Fournisseurs de matières premières : envoyez-nous vos offres.', en: 'Raw material suppliers: send us your offers.' },
    tel: '+225 27 23 50 91 24',
    image: '/media/pages/contacts/cover-service-achats.webp',
  },
  {
    id: 'communication',
    nom: { fr: 'Service communication', en: 'Communications' },
    texte: { fr: 'Partenariats, événements et demandes presse.', en: 'Partnerships, events and press enquiries.' },
    tel: '+225 27 23 53 64 59',
    image: '/media/pages/contacts/cover-service-communication.webp',
  },
  {
    id: 'rh',
    nom: { fr: 'Administration et RH', en: 'Administration and HR' },
    texte: { fr: 'Candidatures spontanées et informations générales.', en: 'Unsolicited applications and general information.' },
    tel: '+225 27 23 50 91 23',
    image: '/media/pages/contacts/cover-administration-rh.webp',
  },
]

/** Métiers présentés sur la page Carrières de sippec.ci */
export const profils: { nom: T; texte: T; image: string }[] = [
  {
    nom: { fr: 'Contrôleur qualité', en: 'Quality inspector' },
    texte: {
      fr: 'Définit et applique les contrôles qui vérifient chaque lot, dans le respect des règles d’hygiène et de sécurité.',
      en: 'Defines and runs the checks on every batch, within health and safety rules.',
    },
    image: '/media/pages/carrieres/controleur-qualite-sippec.webp',
  },
  {
    nom: { fr: 'Chimiste', en: 'Chemist' },
    texte: {
      fr: 'Réalise les essais physico-chimiques, au laboratoire de contrôle ou en recherche et développement.',
      en: 'Runs physical and chemical tests, in the control lab or in research and development.',
    },
    image: '/media/pages/carrieres/chimiste-sippec.webp',
  },
  {
    nom: { fr: 'Agent de maintenance', en: 'Maintenance technician' },
    texte: {
      fr: 'Installe, entretient et dépanne les lignes de production, et peut coordonner une équipe.',
      en: 'Installs, services and repairs the production lines, and may lead a team.',
    },
    image: '/media/pages/carrieres/agent-maintenance-sippec.webp',
  },
  {
    nom: { fr: 'Commercial', en: 'Sales representative' },
    texte: {
      fr: 'Fidélise les revendeurs et les entreprises du BTP, et prospecte de nouveaux clients.',
      en: 'Looks after dealers and building firms, and finds new customers.',
    },
    image: '/media/pages/carrieres/commercial-sippec.webp',
  },
  {
    nom: { fr: 'Assistant administratif', en: 'Administrative assistant' },
    texte: {
      fr: 'Seconde un directeur au quotidien : organisation, suivi des dossiers, information.',
      en: 'Supports a manager day to day: organisation, follow-up, information.',
    },
    image: '/media/pages/carrieres/assistante-administratif-sippec.webp',
  },
  {
    nom: { fr: 'Responsable QHSE', en: 'QHSE manager' },
    texte: {
      fr: 'Pilote la qualité, l’hygiène, la sécurité et l’environnement du complexe.',
      en: 'Leads quality, health, safety and environment across the complex.',
    },
    image: '/media/pages/carrieres/responsable-qhse-sippec.webp',
  },
]

/** Offres publiées sur sippec.ci (à tenir à jour depuis le CMS) */
export const offres: { slug: string; titre: T; lieu: string; contrat: T; texte: T }[] = [
  {
    slug: 'controleur-de-gestion',
    titre: { fr: 'Contrôleur de gestion (H/F)', en: 'Management controller' },
    lieu: 'Abidjan, Yopougon',
    contrat: { fr: 'CDI', en: 'Permanent' },
    texte: {
      fr: 'Sous la supervision du chef de service contrôle de gestion : procédures budgétaires, suivi des données et des clôtures.',
      en: 'Reporting to the head of management control: budget procedures, data monitoring and closings.',
    },
  },
  {
    slug: 'developpeur-web',
    titre: { fr: 'Développeur web (H/F)', en: 'Web developer' },
    lieu: 'Abidjan, Yopougon',
    contrat: { fr: 'CDI', en: 'Permanent' },
    texte: {
      fr: 'Développe et maintient les sites et outils internes de SIPPEC.',
      en: 'Builds and maintains SIPPEC’s websites and internal tools.',
    },
  },
]

/** Engagements (page Garanties de sippec.ci) */
export const engagements: { nom: T; texte: T }[] = [
  {
    nom: { fr: 'Qualité', en: 'Quality' },
    texte: { fr: 'Chaque lot est contrôlé au laboratoire avant de quitter l’usine.', en: 'Every batch is checked in the lab before it leaves the plant.' },
  },
  {
    nom: { fr: 'Durabilité', en: 'Durability' },
    texte: { fr: 'Des formulations pensées pour le soleil, la pluie et l’humidité de la sous-région.', en: 'Formulations designed for the region’s sun, rain and humidity.' },
  },
  {
    nom: { fr: 'Recherche et développement', en: 'Research and development' },
    texte: { fr: 'Des laboratoires équipés et des techniciens dédiés aux nouveaux produits.', en: 'Equipped labs and technicians dedicated to new products.' },
  },
  {
    nom: { fr: 'Services', en: 'Service' },
    texte: { fr: 'Un interlocuteur commercial, les fiches techniques en ligne, une réponse sous 24 heures ouvrées.', en: 'A sales contact, data sheets online, an answer within 24 working hours.' },
  },
]

/** Étapes d'une réclamation (page Réclamations de sippec.ci) */
/** visuel : photo de la banque SIPPEC (contenir : produit détouré, montré entier) ; numero : la tuile du numéro R-… */
export const etapesReclamation: { titre: T; texte: T; image: string; contenir?: boolean; numero?: boolean }[] = [
  {
    titre: { fr: 'Gardez un échantillon', en: 'Keep a sample' },
    texte: { fr: 'Conservez le produit concerné et prenez quelques photos.', en: 'Keep the product concerned and take a few photos.' },
    image: '/media/peinture/pots/royal-vinylique-mat.webp',
    contenir: true,
  },
  {
    titre: { fr: 'Relevez le numéro de lot', en: 'Note the batch number' },
    texte: {
      fr: 'Le numéro BN figure sur chaque produit, près de la date de production et de la date de péremption.',
      en: 'The BN number is printed on every product, next to the production and expiry dates.',
    },
    image: '/media/pages/garanties/couvercle.webp',
  },
  {
    titre: { fr: 'Remplissez le formulaire', en: 'Fill in the form' },
    texte: { fr: 'Joignez vos photos : le service qualité vous répond sous 72 heures ouvrées.', en: 'Attach your photos: the quality team answers within 72 working hours.' },
    image: 'numero-r',
    numero: true,
  },
]

/** Moments de la SIPPEC Académie (page Académie de sippec.ci) */
export const momentsAcademie: T[] = [
  { fr: 'Lancement de la SIPPEC Académie, 2018', en: 'SIPPEC Academy launch, 2018' },
  { fr: 'Rénovation de l’école Magic System, 2018', en: 'Magic System school renovation, 2018' },
  { fr: 'Opération Isoplast, 2019', en: 'Isoplast operation, 2019' },
  { fr: 'Remise de diplômes, 2019', en: 'Graduation ceremony, 2019' },
  { fr: 'Opération sanitaire à Ouagadougou, 2019', en: 'Health operation in Ouagadougou, 2019' },
  { fr: 'Ouverture du centre technique de Ouagadougou, janvier 2020', en: 'Ouagadougou technical centre opens, January 2020' },
  { fr: 'Opération Gouassou, mars 2020', en: 'Gouassou operation, March 2020' },
]

export const imagesAcademie = [
  '/media/pages/sippec-academie/moments/1.webp',
  '/media/pages/sippec-academie/moments/Sippec_acadmie_BF_2.webp',
  '/media/pages/sippec-academie/moments/4.webp',
  '/media/pages/sippec-academie/moments/5.webp',
  '/media/pages/sippec-academie/moments/3.webp',
  '/media/pages/sippec-academie/moments/Sippec_acadmie_BF_5.webp',
]

/** Lien de la chaîne WhatsApp SIPPEC : à fournir par SIPPEC (questionnaire, rubrique Actualités) */
export const whatsapp = {
  chaine: 'https://whatsapp.com/channel/',
  /** Numéro WhatsApp Business du service commercial, au format international sans « + ».
      Provisoire : la ligne du service commercial (+225 27 23 50 64 58), à remplacer par le vrai
      numéro WhatsApp Business dès que SIPPEC l'aura confirmé (A-CONFIRMER.md). */
  numero: '2252723506458',
  aConfirmer: true,
}

/** Mot de l'Administrateur général (page Présentation de sippec.ci), extrait */
export const motAdministrateur = {
  auteur: 'Wael Seklaoui',
  fonction: { fr: 'Administrateur général', en: 'Managing Director' },
  texte: {
    fr: 'Nos technico-commerciaux identifient votre besoin et le traduisent auprès de notre bureau d’études. Nous adaptons nos livraisons à vos contraintes et vous accompagnons dans l’amélioration de vos ouvrages. Nous avons choisi de nous spécialiser au service de votre métier.',
    en: 'Our technical sales team identifies your need and translates it for our design office. We adapt deliveries to your constraints and help you improve your structures. We chose to specialise in serving your trade.',
  },
}
