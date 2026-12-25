/*
  Données institutionnelles. Sources : sippec.ci (présentation), infographie « Les chiffres Sippec »,
  affiche ONEP 20 ans, mur de marques, fiches techniques, questionnaire de cadrage (15/12/2026).
  Les points « à confirmer » figurent dans A-CONFIRMER.md.
*/
import type { T } from '@/i18n/config'

export const contact = {
  adresse: ['Zone industrielle de Yopougon', '26 BP Abidjan', 'Côte d’Ivoire'],
  standard: '+225 27 23 53 64 64',
  commercial: '+225 27 23 50 64 58',
  email: 'info@sippec.com',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/sippec' },
    { nom: 'YouTube', url: 'https://www.youtube.com/channel/UCwqDaLe-LliuhIkGnF2OSRQ' },
  ],
}

/** Questionnaire 1.1 : « bf ml ben nig tg gb cg ». gb = Guinée-Bissau, cg = les deux Congo (confirmé le 15/12/2026) */
export const paysExport: T[] = [
  { fr: 'Burkina Faso', en: 'Burkina Faso' },
  { fr: 'Mali', en: 'Mali' },
  { fr: 'Bénin', en: 'Benin' },
  { fr: 'Niger', en: 'Niger' },
  { fr: 'Togo', en: 'Togo' },
  { fr: 'Guinée-Bissau', en: 'Guinea-Bissau' },
  { fr: 'Congo', en: 'Republic of the Congo' },
  { fr: 'RD Congo', en: 'DR Congo' },
]

/** Indicatifs téléphoniques internationaux des pays d'export (UIT) */
export const indicatifsExport: Record<string, string> = {
  'Burkina Faso': '+226',
  Mali: '+223',
  Bénin: '+229',
  Niger: '+227',
  Togo: '+228',
  'Guinée-Bissau': '+245',
  Congo: '+242',
  'RD Congo': '+243',
}

export const certifications: { nom: string; objet: T; organisme: string }[] = [
  { nom: 'ISO 9001:2015', objet: { fr: 'Management de la qualité', en: 'Quality management' }, organisme: 'Bureau Veritas' },
  // Fiches techniques PVC-U pression et PEHD : « certifiés de qualité alimentaire par … EUROFINS », ACS sur demande.
  // L'ancien site rattache l'attestation (2019) aux seuls tubes PEHD : périmètre et validité à confirmer (A-CONFIRMER.md).
  { nom: 'ACS', objet: { fr: 'Qualité alimentaire des tubes PVC-U pression et PEHD', en: 'Food-grade PVC-U pressure and HDPE pipes' }, organisme: 'Eurofins' },
  { nom: 'Agrément ONEP', objet: { fr: 'Tubes PVC pression pour l’eau potable', en: 'PVC pressure pipes for drinking water' }, organisme: 'ONEP' },
  { nom: 'NI 8501:2017', objet: { fr: 'Peinture Royal Vinylique Mat', en: 'Royal Vinyl Matt paint' }, organisme: 'CODINORM' },
]

/** Questionnaire 1.1 : ISO 9001:2015, CODINORM, ACS ; MASE en cours ; Prix ivoirien de la qualité.
    Les logos ISO 14001 et ISO 45001 du mur de marques ne sont pas affichés tant qu'ils ne sont pas confirmés. */
export const distinctions: T[] = [
  { fr: 'Prix ivoirien de la qualité', en: 'Ivorian Quality Award' },
  {
    fr: 'Royal élue produit de l’année par le Label des consommateurs africains',
    en: 'Royal voted product of the year by the African Consumers Label',
  },
  { fr: 'Sponsor diamant des 20 ans de l’ONEP', en: 'Diamond sponsor of ONEP’s 20th anniversary' },
]

export const enCours: T[] = [
  { fr: 'Certification MASE (peintures pour le secteur pétrolier)', en: 'MASE certification (paints for the oil sector)' },
]

/** Milliers à l'anglaise : « 4 000 » devient « 4,000 » (le français garde son espace fine) */
export const milliers = (v: string, lang: 'fr' | 'en') => (lang === 'en' ? v.replace(/(\d)[\s\u00a0\u202f](?=\d{3})/g, '$1,') : v)

export const chiffres = {
  surface: '50 000 m²',
  salaries: '600',
  tonnes: '3 000',
  distributeurs: '1 000',
  vehicules: '40',
  references: '500',
  academiciens: '4 000',
}

/** Jalons. Année de création : 2011 (confirmé par l'agence le 15/12/2026 ; l'ancien site indiquait 2004). */
export const jalons: { annee: string; texte: T }[] = [
  { annee: '2011', texte: { fr: 'Début de la fabrication de tubes et accessoires en PVC.', en: 'PVC pipe and fittings production begins.' } },
  { annee: '2016', texte: { fr: 'Modernisation complète de l’outil de production.', en: 'Full modernisation of the production plant.' } },
  { annee: '2018', texte: { fr: 'Lancement de Royal, de la SIPPEC Académie et de la plateforme de 50 000 m².', en: 'Launch of Royal, the SIPPEC Academy and the 50,000 m² platform.' } },
  { annee: '2019', texte: { fr: 'Inauguration du complexe industriel.', en: 'The industrial complex is inaugurated.' } },
  { annee: '2026', texte: { fr: 'Lancement de Plâtres et colles : plaques Plakivoire, plâtres et colles.', en: 'Launch of Plasters and adhesives: Plakivoire boards, plasters and adhesives.' } },
]
