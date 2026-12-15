/*
  Données institutionnelles. Sources : sippec.ci (présentation), infographie « Les chiffres Sippec »,
  visuel ONEP 20 ans, mur de marques, questionnaire de cadrage (15/12/2026).
  Les points marqués « à confirmer » sont repris dans le plan d'implémentation.
*/

export const contact = {
  adresse: ['Zone industrielle de Yopougon', '26 BP Abidjan, Côte d’Ivoire'],
  standard: '+225 27 23 53 64 64',
  email: 'info@sippec.com',
  delaiReponse: 'Réponse sous 24 h ouvrées',
  services: [
    { nom: 'Service commercial', tel: '+225 27 23 50 64 58' },
    { nom: 'Achats', tel: '+225 27 23 50 91 24' },
    { nom: 'Communication', tel: '+225 27 23 53 64 59' },
    { nom: 'Administration et RH', tel: '+225 27 23 50 91 23' },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/sippec' },
    { nom: 'YouTube', url: 'https://www.youtube.com/channel/UCwqDaLe-LliuhIkGnF2OSRQ' },
  ],
}

/** Présence dans la sous-région (questionnaire 1.1 : « bf ml ben nig tg gb cg ») — à confirmer */
export const paysExport = ['Burkina Faso', 'Mali', 'Bénin', 'Niger', 'Togo', 'Guinée-Bissau', 'Congo']

export const certifications = [
  { nom: 'ISO 9001:2015', objet: 'Management de la qualité', organisme: 'Bureau Veritas' },
  { nom: 'ISO 14001', objet: 'Management environnemental', organisme: 'Bureau Veritas' },
  { nom: 'ISO 45001', objet: 'Santé et sécurité au travail', organisme: 'Bureau Veritas' },
  { nom: 'ACS', objet: 'Qualité alimentaire des tubes pression', organisme: 'Laboratoire Eurofins' },
  { nom: 'Agrément ONEP', objet: 'Tubes PVC pression pour l’eau potable', organisme: 'Office national de l’eau potable' },
  { nom: 'NI 8501:2017', objet: 'Peinture Royal Vinylique Mat', organisme: 'CODINORM' },
]

export const enCours = [
  'Extension CODINORM vers la certification MASE, exigée par les pétroliers',
  'Prix ivoirien de la qualité',
]

/** Jalons réels. Le questionnaire indique une création en 2011 : écart à lever avec la direction. */
export const jalons = [
  { annee: '2004', texte: 'Début de la fabrication de tubes et accessoires en PVC.' },
  { annee: '2016', texte: 'Modernisation complète de l’outil de production et diversification.' },
  { annee: '2018', texte: 'Lancement de la peinture Royal, de la SIPPEC Académie et de la plateforme logistique de 50 000 m².' },
  { annee: '2019', texte: 'Inauguration du complexe. Royal élue produit de l’année par le Label des consommateurs africains.' },
  { annee: '2026', texte: 'Sponsor diamant des 20 ans de l’ONEP. Ouverture de l’univers plâtre, plaques et colles.' },
]

export const chiffres = [
  { valeur: '50 000 m²', libelle: 'de surfaces à Yopougon' },
  { valeur: '+600', libelle: 'salariés' },
  { valeur: '+3 000 t', libelle: 'de capacité de production annuelle' },
  { valeur: '+1 000', libelle: 'distributeurs' },
  { valeur: '+4 000', libelle: 'artisans formés par la SIPPEC Académie' },
]
