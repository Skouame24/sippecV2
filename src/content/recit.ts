import { tr, type Locale } from '@/i18n/config'
import { certifications, chiffres, milliers, paysExport, jalons } from '@/content/entreprise'
import type { EtapeRecit } from '@/components/site/RecitComplexe'

/*
  Le récit du complexe de Yopougon, partagé par l'accueil (scène à onglets) et la page Groupe (récit au défilement).
  Chaque étape s'appuie sur une donnée publiée : jalons, chiffres, certifications, pays d'export.
*/
export function etapesComplexe(lang: Locale): EtapeRecit[] {
  const L = (fr: string, en: string) => (lang === 'fr' ? fr : en)
  const pays = paysExport.map((x) => tr(x, lang))
  return [
    {
      verbe: L('Extruder', 'Extrude'),
      titre: L('Les tubes sortent des lignes d’extrusion.', 'Pipes come off the extrusion lines.'),
      texte: L(
        'Tubes PVC, PEHD et PPR et leurs raccords sont fabriqués sur le complexe. Les premiers tubes PVC datent de 2011.',
        'PVC, HDPE and PPR pipes and their fittings are made on site. The first PVC pipes date from 2011.',
      ),
      chiffre: { valeur: 2011, annee: true },
      legende: tr(jalons[0].texte, lang),
      media: { type: 'video', src: '/media/intro/pvc.mp4', poster: '/media/intro/pvc.jpg', alt: '' },
    },
    {
      verbe: L('Formuler', 'Formulate'),
      titre: L('Les peintures sont fabriquées sur place.', 'Paints are made on site.'),
      texte: L(
        'Royal, Champion, enduits, vernis et colles : la fabrication des peintures fait partie du complexe de Yopougon.',
        'Royal, Champion, fillers, varnishes and adhesives: paint production is part of the Yopougon complex.',
      ),
      chiffre: { valeur: 2018, annee: true },
      legende: L('lancement de la peinture Royal', 'launch of Royal paint'),
      media: { type: 'video', src: '/media/intro/peinture.mp4', poster: '/media/intro/peinture.jpg', alt: '' },
    },
    {
      verbe: L('Contrôler', 'Test'),
      titre: L('Chaque lot passe au laboratoire.', 'Every batch goes through the lab.'),
      texte: L(
        'Chaque lot est contrôlé au laboratoire avant de quitter l’usine. Les certifications sont délivrées par des organismes indépendants.',
        'Every batch is checked in the lab before it leaves the plant. Certifications are issued by independent bodies.',
      ),
      chiffre: { valeur: certifications.length },
      legende: `${L('certifications :', 'certifications:')} ${certifications.map((c) => c.nom).join(', ')}`,
      media: { type: 'image', src: '/media/pages/garanties/rd_plasturgie.webp', alt: L('Le laboratoire de contrôle de la plasturgie.', 'The pipe quality lab.') },
    },
    {
      verbe: L('Stocker', 'Store'),
      titre: L('Une plateforme de 50 000 m².', 'A 50,000 m² platform.'),
      texte: L(
        `Production et stockage sont réunis sur le complexe de Yopougon, où travaillent ${chiffres.salaries} salariés.`,
        `Production and storage share the Yopougon complex, where ${chiffres.salaries} people work.`,
      ),
      chiffre: { valeur: 50000, apres: '\u00a0m²' },
      legende: L('de production et de stockage', 'of production and storage'),
      media: { type: 'video', src: '/media/videos/carriere_timelipse.mp4', poster: '/media/videos/carriere_timelipse.jpg', alt: L('Une halle de production du complexe de Yopougon, en accéléré.', 'A production hall at the Yopougon complex, time-lapse.') },
    },
    {
      verbe: L('Livrer', 'Deliver'),
      titre: L(`Plus de ${chiffres.distributeurs} distributeurs.`, `More than ${milliers(chiffres.distributeurs, 'en')} dealers.`),
      texte: L(
        `Une flotte de ${chiffres.vehicules} véhicules part de Yopougon pour livrer le réseau.`,
        `A fleet of ${chiffres.vehicules} vehicles leaves Yopougon to supply the network.`,
      ),
      chiffre: { valeur: 1000, avant: '+' },
      legende: L('distributeurs dans le réseau', 'dealers in the network'),
      media: { type: 'image', src: '/media/pages/presentation/sippec-camion-livraison.jpg', alt: L('Un camion de livraison SIPPEC devant le complexe.', 'A SIPPEC delivery truck at the complex.') },
    },
    {
      verbe: L('Exporter', 'Export'),
      titre: L(`La Côte d’Ivoire et ${pays.length} pays d’export.`, `Côte d’Ivoire and ${pays.length} export markets.`),
      texte: `${pays.slice(0, -1).join(', ')} ${L('et', 'and')} ${pays[pays.length - 1]}.`,
      chiffre: { valeur: pays.length + 1 },
      legende: L('pays, Côte d’Ivoire comprise', 'countries, including Côte d’Ivoire'),
      media: {
        type: 'image',
        src: '/media/pages/commercial/sippec-presence-afrique-cote-divoire.webp',
        alt: L('La présence de SIPPEC en Afrique.', 'Where SIPPEC is present in Africa.'),
      },
    },
  ]
}
