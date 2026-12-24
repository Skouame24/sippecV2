import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr } from '@/i18n/config'
import { produits, produitsDunUnivers } from '@/content/catalogue'
import { chiffres, certifications, contact, paysExport } from '@/content/entreprise'
import { actualites } from '@/content/actualites'
import { DIAPOS, VOYAGE_EAU, GAMME_FINITION, USAGES, SERVICES_SIPPEC, LIBELLE, RECIT_FINITION, TEINTES_PIECE, MARCHES, MARQUES_SIPPEC, TEINTE, RECIT_PEINTURE } from '@/content/vitrine'
import { dateLongue } from '@/lib/dates'
import Vu from '@/components/ui/Vu'
import HeroCinema, { type DiapoAffichee } from '@/components/vitrine/HeroCinema'
import MaisonSippec from '@/components/vitrine/MaisonSippec'
import PieceTeinte from '@/components/vitrine/PieceTeinte'
import RecitPeinture from '@/components/vitrine/RecitPeinture'
import ParcoursSippec from '@/components/vitrine/ParcoursSippec'
import VoyageEau from '@/components/vitrine/VoyageEau'
import Compteur from '@/components/vitrine/Compteur'
import SystemeProduits from '@/components/vitrine/SystemeProduits'
import VideoAuto from '@/components/site/VideoAuto'
import BoutonReclamation from '@/components/site/BoutonReclamation'
import { Boussole, Calcul, Fleche, Palette, Telephone } from '@/components/vitrine/Icones'

/*
  Accueil de la vitrine (19/12/2026, deuxième passage sur les retours du directeur commercial) :
  un grand écran cinéma par univers, un manifeste qui s'allume au défilement, puis une histoire
  par univers — le voyage de l'eau, les marques de peinture, la gamme finition rangée comme la brochure.
*/

/** Logos réels des organismes (Bureau Veritas, Eurofins, NI de CODINORM) ; l'ONEP n'a pas de logo livré */
const LOGOS_CERTIFS: Record<string, string> = {
  'ISO 9001:2015': '/marques/iso-9001.webp',
  ACS: '/marques/eurofins.webp',
  'NI 8501:2017': '/marques/ni-8501.webp',
}

const A = {
  h1: { fr: 'SIPPEC, fabricant ivoirien de tubes, cuves, peintures et produits de finition', en: 'SIPPEC, Ivorian maker of pipes, tanks, paints and finishing products' },
  region: { fr: 'Nos trois univers', en: 'Our three ranges' },
  pause: { fr: 'Mettre en pause le défilement', en: 'Pause the slideshow' },
  lecture: { fr: 'Reprendre le défilement', en: 'Resume the slideshow' },
  precedent: { fr: 'Diapositive précédente', en: 'Previous slide' },
  suivant: { fr: 'Diapositive suivante', en: 'Next slide' },
  decouvrir: { fr: 'Découvrir la gamme', en: 'Explore the range' },
  devis: { fr: 'Demander un devis', en: 'Request a quote' },

  depuis: { fr: 'de plateforme à Yopougon', en: 'site in Yopougon' },
  pays: { fr: 'pays servis en Afrique', en: 'countries served in Africa' },
  produitsN: { fr: 'produits au catalogue', en: 'products in the catalogue' },
  iso: { fr: 'qualité certifiée', en: 'certified quality' },

  manifesteSur: { fr: 'Priorité qualité', en: 'Quality first' },
  m1: { fr: 'Depuis 2011, à Yopougon, SIPPEC fabrique ce qui fait tenir un bâtiment :', en: 'Since 2011, in Yopougon, SIPPEC has made what keeps a building standing:' },
  m2: { fr: 'l’eau qui arrive au robinet,', en: 'the water that reaches the tap,' },
  m3: { fr: 'la couleur qui protège les murs', en: 'the colour that protects the walls' },
  m4: { fr: 'et la finition qui les rend parfaits.', en: 'and the finish that makes them perfect.' },
  m5: { fr: 'Une usine ivoirienne, des contrôles à chaque étape, des artisans formés.', en: 'An Ivorian plant, checks at every stage, trained tradespeople.' },
  produitsU: { fr: '{n} produits', en: '{n} products' },
  maisonSur: { fr: 'Une maison, trois métiers', en: 'One house, three trades' },
  maisonTitre1: { fr: 'De la fondation à la dernière couche,', en: 'From the foundations to the last coat,' },
  maisonTitre2: { fr: 'tout est fabriqué à Yopougon.', en: 'everything is made in Yopougon.' },
  maisonChapo: {
    fr: 'Faites défiler : la maison se construit avec les produits SIPPEC, de l’eau qui arrive au robinet au carrelage de la cuisine.',
    en: 'Scroll down: the house is built with SIPPEC products, from the water reaching the tap to the kitchen tiles.',
  },
  ch1Sur: { fr: 'L’eau', en: 'Water' },
  ch1Titre: { fr: 'Sous la maison, l’eau circule.', en: 'Under the house, water flows.' },
  ch1Texte: {
    fr: 'Les tubes PVC et PEHD amènent l’eau potable jusqu’au robinet, la cuve Roto garde la réserve, et les eaux usées repartent par l’évacuation.',
    en: 'PVC and HDPE pipes bring drinking water to the tap, the Roto tank keeps the reserve, and waste water leaves through the drainage.',
  },
  ch1Cta: { fr: 'Tubes et cuves', en: 'Pipes and tanks' },
  ch2Sur: { fr: 'La couleur', en: 'Colour' },
  ch2Titre: { fr: 'Sur les murs, la couleur protège.', en: 'On the walls, colour protects.' },
  ch2Texte: {
    fr: 'Royal, Prince, Champion et Star habillent le salon comme la façade, et tiennent face au soleil et aux pluies.',
    en: 'Royal, Prince, Champion and Star dress the living room as well as the façade, and stand up to sun and rain.',
  },
  ch2Cta: { fr: 'Les peintures', en: 'Paints' },
  ch3Sur: { fr: 'La finition', en: 'Finishing' },
  ch3Titre: { fr: 'Au plafond et au sol, la finition.', en: 'On the ceiling and floor, the finish.' },
  ch3Texte: {
    fr: 'Plaques Plakivoire pour la cloison, plâtre pour le plafond et la moulure, colle pour le carrelage de la cuisine.',
    en: 'Plakivoire boards for the partition, plaster for the ceiling and moulding, adhesive for the kitchen tiles.',
  },
  ch3Cta: { fr: 'La gamme finition', en: 'The finishing range' },
  etTubes: { fr: 'Tubes PVC · PEHD', en: 'PVC · HDPE pipes' },
  etCuve: { fr: 'Cuve Roto', en: 'Roto tank' },
  etEvac: { fr: 'Évacuation', en: 'Drainage' },
  etMurs: { fr: 'Peinture intérieure', en: 'Interior paint' },
  etFacade: { fr: 'Peinture de façade', en: 'Façade paint' },
  etCloison: { fr: 'Plaque Plakivoire', en: 'Plakivoire board' },
  etCarreaux: { fr: 'Colle à carreaux', en: 'Tile adhesive' },
  etPlafond: { fr: 'Plâtre et moulure', en: 'Plaster and moulding' },
  certifSur: { fr: 'Qualité certifiée', en: 'Certified quality' },
  certifTitre: { fr: 'Quatre certifications, contrôlées par des organismes indépendants.', en: 'Four certifications, checked by independent bodies.' },
  certifLien: { fr: 'Demander les certificats', en: 'Request the certificates' },
  delivre: { fr: 'Délivrée par', en: 'Issued by' },
  marchesSur: { fr: 'Nos solutions', en: 'Our solutions' },
  marchesTitre1: { fr: 'Des solutions pour bâtir,', en: 'Solutions to build,' },
  marchesTitre2: { fr: 'de la maison aux réseaux d’eau.', en: 'from homes to water networks.' },
  marchesChapo: {
    fr: 'SIPPEC fabrique et livre des tubes, des cuves, des peintures et des produits de finition pour l’habitat, les bâtiments et les infrastructures, en Côte d’Ivoire et dans {n} pays d’Afrique.',
    en: 'SIPPEC makes and delivers pipes, tanks, paints and finishing products for housing, buildings and infrastructure, in Côte d’Ivoire and {n} other African countries.',
  },
  marquesSur: { fr: 'Nos marques', en: 'Our brands' },
  marquesTitre1: { fr: 'Des marques connues', en: 'Brands known' },
  marquesTitre2: { fr: 'sur tous les chantiers.', en: 'on every site.' },
  marquesTexte: {
    fr: 'Royal, Champion, Plakivoire, Isocol… Chaque marque SIPPEC répond à un usage précis, et toutes sortent de la même usine de Yopougon.',
    en: 'Royal, Champion, Plakivoire, Isocol… Each SIPPEC brand meets a specific use, and all come out of the same Yopougon plant.',
  },
  usineSur: { fr: 'Complexe industriel de Yopougon', en: 'Yopougon industrial complex' },
  usineQuestion: { fr: 'Comment SIPPEC fabrique au cœur d’Abidjan ?', en: 'How does SIPPEC manufacture in the heart of Abidjan?' },
  recitEtiquette: { fr: 'Un mur, quatre gestes', en: 'One wall, four steps' },
  recitVoir: { fr: 'Le produit', en: 'The product' },
  pieceLegende: { fr: 'Choisir une teinte pour le mur', en: 'Choose a shade for the wall' },

  voyageSur: { fr: 'Le voyage de l’eau', en: 'The journey of water' },
  voyageTitre1: { fr: 'De la nappe au robinet,', en: 'From aquifer to tap,' },
  voyageTitre2: { fr: 'puis de la maison à la station.', en: 'then from home to treatment.' },
  voyageChapo: {
    fr: 'Cinq étapes, une seule usine : chaque tube et chaque cuve est contrôlé tout au long de la production.',
    en: 'Five stages, one plant: every pipe and every tank is checked all along production.',
  },
  voyageEtapes: { fr: 'Étapes du parcours de l’eau', en: 'Water journey stages' },
  voir: { fr: 'Voir le produit', en: 'See the product' },
  toutEau: { fr: 'Toute la gamme tubes et cuves', en: 'The whole pipes and tanks range' },

  peintureTitre1: { fr: 'Protéger. Durer.', en: 'Protect. Last.' },
  peintureTitre2: { fr: 'Embellir.', en: 'Beautify.' },
  peintureChapo: {
    fr: 'Quatre marques, une même exigence : des peintures formulées pour le soleil et les pluies de Côte d’Ivoire, du salon à la façade.',
    en: 'Four brands, one standard: paints formulated for the sun and rains of Côte d’Ivoire, from living room to façade.',
  },
  decouvrirMarque: { fr: 'Découvrir', en: 'Discover' },
  rayons: { fr: 'Familles de peintures', en: 'Paint families' },
  toutPeinture: { fr: 'Voir les {n} peintures', en: 'See the {n} paints' },
  teintes: { fr: '+1 500', en: '1,500+' },
  teintesMot: { fr: 'teintes', en: 'shades' },
  teintesTitre: { fr: 'Donnez des couleurs à vos projets !', en: 'Bring colour to your projects!' },
  teintesTexte: {
    fr: 'Nos machines à teinter reproduisent plus de 1 500 teintes, en intérieur comme en façade. Essayez-les sur une pièce avant de choisir, puis calculez la bonne quantité.',
    en: 'Our tinting machines reproduce more than 1,500 shades, indoors and outdoors. Try them on a room before you choose, then work out the right quantity.',
  },
  simulateur: { fr: 'Essayer une teinte', en: 'Try a shade' },
  calculette: { fr: 'Calculer mes quantités', en: 'Work out quantities' },

  finitionSur: { fr: 'Gamme finition', en: 'Finishing range' },
  finitionVerbes: { fr: 'Préparer · Poser · Protéger · Valoriser', en: 'Prepare · Lay · Protect · Enhance' },
  finitionTitre1: { fr: 'Le partenaire', en: 'The partner' },
  finitionTitre2: { fr: 'des grands bâtisseurs.', en: 'of great builders.' },
  finitionChapo: {
    fr: 'Plaques Plakivoire, plâtres, colles à carreaux et crépi : la finition rejoint SIPPEC pour terminer le chantier avec un seul fournisseur.',
    en: 'Plakivoire boards, plasters, tile adhesives and render: finishing joins SIPPEC, so you can complete the job with a single supplier.',
  },
  finitionEtapes: { fr: 'Étapes de finition du chantier', en: 'Finishing stages on site' },
  toutFinition: { fr: 'Voir toute la gamme finition', en: 'See the whole finishing range' },
  fiche: { fr: 'Voir la fiche', en: 'See the sheet' },

  projetTitre: { fr: 'Réussir mon projet, sans me tromper.', en: 'Get my project right, first time.' },
  projetTexte: {
    fr: 'Trois outils gratuits et sans inscription pour choisir le bon produit, la bonne teinte et la bonne quantité.',
    en: 'Three free tools, no sign-up, to choose the right product, the right shade and the right quantity.',
  },
  trouver: { fr: 'Je choisis mon produit', en: 'Find my product' },
  trouverTexte: { fr: 'Trois questions sur votre chantier, la bonne référence.', en: 'Three questions about your project, the right product.' },
  calculTexte: { fr: 'Peinture, fixateur, enduit : le nombre de seaux.', en: 'Paint, primer, filler: how many pails.' },
  simuTexte: { fr: 'La teinte sur un mur intérieur ou une façade.', en: 'The shade on an interior wall or a façade.' },

  groupeSur: { fr: 'Le groupe', en: 'The group' },
  groupeTitre1: { fr: 'Une usine ivoirienne,', en: 'An Ivorian plant,' },
  groupeTitre2: { fr: 'un réseau dans {n} pays.', en: 'a network in {n} countries.' },
  groupeChapo: {
    fr: 'Extrusion des tubes, fabrication des peintures, laboratoires de contrôle et plateforme logistique : tout est réuni sur le complexe de Yopougon, certifié ISO 9001.',
    en: 'Pipe extrusion, paint production, quality labs and the logistics platform: everything sits on the Yopougon complex, ISO 9001 certified.',
  },
  surface: { fr: 'de production et de stockage', en: 'of production and storage' },
  salaries: { fr: 'salariés', en: 'employees' },
  distributeurs: { fr: 'distributeurs', en: 'dealers' },
  formes: { fr: 'artisans formés par l’Académie', en: 'tradespeople trained by the Academy' },
  groupe: { fr: 'Découvrir le groupe', en: 'About the group' },
  photoGroupe: { fr: 'Un camion de livraison SIPPEC devant le site de Yopougon.', en: 'A SIPPEC delivery truck outside the Yopougon site.' },

  actuTitre: { fr: 'Les dernières nouvelles', en: 'Latest news' },
  actuTout: { fr: 'Toutes les actualités', en: 'All news' },

  systemeSur: { fr: 'Système de produits', en: 'Product system' },
  systemeTitre1: { fr: 'Un usage,', en: 'One use,' },
  systemeTitre2: { fr: 'une solution SIPPEC.', en: 'one SIPPEC solution.' },
  servicesSur: { fr: 'Travailler avec SIPPEC', en: 'Working with SIPPEC' },
  servicesTitre1: { fr: 'Plus qu’un fournisseur,', en: 'More than a supplier,' },
  servicesTitre2: { fr: 'une équipe à vos côtés.', en: 'a team at your side.' },
  servicesChapo: {
    fr: 'Commercial, technique, logistique, formation : chaque service de SIPPEC travaille avec le vôtre, du premier devis à la fin du chantier.',
    en: 'Sales, technical, logistics, training: every SIPPEC department works with yours, from the first quote to the end of the job.',
  },
  appelSur: { fr: 'Commander SIPPEC', en: 'Order from SIPPEC' },
  reclamSur: { fr: 'Service qualité', en: 'Quality team' },
  reclamTitre: { fr: 'Un problème avec un produit SIPPEC ?', en: 'A problem with a SIPPEC product?' },
  reclamTexte: {
    fr: 'Signalez-le au service qualité : vous recevez un numéro R-… et une réponse sous 72 heures ouvrées.',
    en: 'Report it to the quality team: you get an R-… number and an answer within 72 working hours.',
  },
  reclamBouton: { fr: 'Faire une réclamation', en: 'Make a claim' },
  reclamAssistant: { fr: 'Me faire guider', en: 'Guide me through it' },
  appelTitre: { fr: 'Nos produits, livrés jusqu’à vous.', en: 'Our products, delivered to you.' },
  appelTexte: {
    fr: 'Le service commercial établit votre devis sous 24 heures ouvrées et organise la livraison, en Côte d’Ivoire comme à l’export. Vous pouvez aussi commander chez nos distributeurs.',
    en: 'Our sales team prepares your quote within 24 working hours and arranges delivery, in Côte d’Ivoire and for export. You can also order from our dealers.',
  },
  distributeur: { fr: 'Devenir distributeur', en: 'Become a dealer' },
  appeler: { fr: 'Appeler le service commercial', en: 'Call our sales team' },
}

type Cle = keyof typeof A

export default async function Accueil({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  // Milliers : espace en français (50 000), virgule en anglais (50,000)
  const nombre = (v: string) => (lang === 'en' ? v.replace(/(\d)[\s\u00a0\u202f](?=\d{3})/g, '$1,') : v)
  const t = (k: Cle) => A[k][lang]
  const nPays = paysExport.length + 1
  const nFiches = produits.filter((p) => p.fiche.disponible).length
  // Chaque marque porte la couleur de son univers ; les rangées mêlent les trois univers
  const marques = MARQUES_SIPPEC.map((m) => {
    const slug = m.href.startsWith('/produits/') ? m.href.slice('/produits/'.length) : ''
    return { ...m, univers: produits.find((p) => p.slug === slug)?.univers ?? ('plasturgie' as const) }
  })
  const rangsMarques = [0, 1, 2].map((r) => marques.filter((_, i) => i % 3 === r))

  const diapos: DiapoAffichee[] = DIAPOS.map((d) => ({
    id: d.id,
    ton: d.ton,
    libelle: tr(LIBELLE[d.id], lang),
    titre: [tr(d.titre[0], lang), tr(d.titre[1], lang)],
    texte: tr(d.texte, lang),
    video: d.video,
    image: d.image,
    cadrage: d.cadrage,
    href: chemin(lang, `/metiers/${d.id}`),
    cta: t('decouvrir'),
  }))

  const etapes = VOYAGE_EAU.map((e) => ({
    id: e.id,
    verbe: tr(e.verbe, lang),
    titre: tr(e.titre, lang),
    texte: tr(e.texte, lang),
    cote: tr(e.cote, lang),
    image: e.image,
    href: chemin(lang, `/produits/${e.produit}`),
  }))

  const nPeinture = produitsDunUnivers('peinture').length

  const etapesFinition = RECIT_FINITION.map((r) => {
    const c = GAMME_FINITION.find((g) => g.id === r.categorie)!
    return {
      id: c.id,
      verbe: tr(r.verbe, lang),
      titre: tr(r.titre, lang),
      texte: tr(c.texte, lang),
      cote: tr(r.cote, lang),
      image: c.photo,
      couleur: c.bande,
      href: chemin(lang, `/produits/${c.produits[0].produit}`),
      produits: c.produits.map((x) => ({ nom: x.nom, detail: tr(x.detail, lang), href: chemin(lang, `/produits/${x.produit}`), image: x.image, couleur: x.couleur })),
    }
  })

  return (
    <>
      <h1 className="sr-only">{t('h1')}</h1>

      {/* ── Grand écran ──────────────────────────────────────────── */}
      <HeroCinema
        diapos={diapos}
        devis={{ href: chemin(lang, '/devis'), label: t('devis') }}
        textes={{ pause: t('pause'), lecture: t('lecture'), precedent: t('precedent'), suivant: t('suivant'), region: t('region') }}
        chiffres={[
          { valeur: nombre(chiffres.surface), legende: t('depuis') },
          { valeur: String(nPays), legende: t('pays') },
          { valeur: String(produits.length), legende: t('produitsN') },
          { valeur: 'ISO 9001', legende: t('iso') },
        ]}
      />

      {/* ── Les certifications, en sceaux, juste sous le grand écran ── */}
      <section className="v-certifs" aria-labelledby="titre-certifs">
        <Vu className="v-conteneur" seuil={0.2}>
          <div className="cadre v-monte">
            <div className="tete">
              <p className="v-sur">{t('certifSur')}</p>
              <h2 id="titre-certifs">{t('certifTitre')}</h2>
              <Link href={chemin(lang, '/documents#certificats')} className="v-lien">
                {t('certifLien')}
                <span className="fl">
                  <Fleche />
                </span>
              </Link>
            </div>
            <ul>
              {certifications.map((c, i) => (
                <li key={c.nom} className="v-monte" style={{ ['--d' as string]: `${120 + i * 90}ms` }}>
                  {/* Le logo de l'organisme quand on l'a ; sinon son sigle, jamais un pictogramme générique */}
                  <span className={`sceau${LOGOS_CERTIFS[c.nom] ? ' logo' : ' sigle'}`} aria-hidden="true">
                    {LOGOS_CERTIFS[c.nom] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={LOGOS_CERTIFS[c.nom]} alt="" />
                    ) : (
                      c.organisme
                    )}
                  </span>
                  <b>{c.nom}</b>
                  <span className="objet">{tr(c.objet, lang)}</span>
                  <small>
                    {t('delivre')} {c.organisme}
                  </small>
                </li>
              ))}
            </ul>
          </div>
        </Vu>
      </section>

      {/* ── Nos solutions : quatre marchés en grandes cartes ───────── */}
      <section aria-labelledby="titre-marches" className="v-section">
        <Vu className="v-conteneur" seuil={0.1}>
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-6 items-end">
            <div className="lg:col-span-7 v-monte">
              <p className="v-sur">{t('marchesSur')}</p>
              <h2 id="titre-marches" className="v-titre">
                {t('marchesTitre1')} <span className="mot-ciel">{t('marchesTitre2')}</span>
              </h2>
            </div>
            <div className="lg:col-span-5 v-monte" style={{ ['--d' as string]: '120ms' }}>
              <p className="v-chapo">{t('marchesChapo').replace('{n}', String(nPays - 1))}</p>
            </div>
          </div>
          <ul className="v-marches m-0 p-0 list-none mt-[clamp(36px,4.6vw,64px)]">
            {MARCHES.map((m, i) => (
              <li key={m.id} className="v-monte" style={{ ['--d' as string]: `${120 + i * 100}ms` }}>
                <Link href={chemin(lang, m.href)} className="marche">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.image} alt="" loading="lazy" />
                  <span className="voile" aria-hidden="true" />
                  <b>{tr(m.nom, lang)}</b>
                  <span className="bas">
                    <span className="texte">{tr(m.texte, lang)}</span>
                    <span className="rond" aria-hidden="true">
                      <Fleche className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Vu>
      </section>

      {/* ── Une maison, trois métiers ────────────────────────────── */}
      <section aria-labelledby="titre-maison" className="fond-nuage v-section">
        <div className="v-conteneur">
          <Vu className="grid lg:grid-cols-12 gap-x-8 gap-y-6 items-end" seuil={0.2}>
            <div className="lg:col-span-7 v-monte">
              <p className="v-sur">{t('maisonSur')}</p>
              <h2 id="titre-maison" className="v-titre">
                {t('maisonTitre1')} <span className="mot-ciel">{t('maisonTitre2')}</span>
              </h2>
            </div>
            <div className="lg:col-span-5 v-monte" style={{ ['--d' as string]: '120ms' }}>
              <p className="v-chapo">{t('maisonChapo')}</p>
            </div>
          </Vu>
          <div className="mt-[clamp(32px,5vw,72px)]">
            <MaisonSippec
              chapitres={[
                { id: 'plasturgie', sur: t('ch1Sur'), titre: t('ch1Titre'), texte: t('ch1Texte'), href: chemin(lang, '/metiers/plasturgie'), cta: t('ch1Cta') },
                { id: 'peinture', sur: t('ch2Sur'), titre: t('ch2Titre'), texte: t('ch2Texte'), href: chemin(lang, '/metiers/peinture'), cta: t('ch2Cta') },
                { id: 'finition', sur: t('ch3Sur'), titre: t('ch3Titre'), texte: t('ch3Texte'), href: chemin(lang, '/metiers/finition'), cta: t('ch3Cta') },
              ]}
              etiquettes={[
                { texte: t('etCuve'), etape: 1, x: 86, y: 41 },
                { texte: t('etTubes'), etape: 1, x: 66, y: 87 },
                { texte: t('etEvac'), etape: 1, x: 22, y: 94 },
                { texte: t('etMurs'), etape: 2, x: 24, y: 73 },
                { texte: t('etFacade'), etape: 2, x: 80, y: 70 },
                { texte: t('etPlafond'), etape: 3, x: 68, y: 55 },
                { texte: t('etCloison'), etape: 3, x: 47, y: 60 },
                { texte: t('etCarreaux'), etape: 3, x: 34, y: 80 },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── Système de produits : une colonne par usage, la vidéo en fond au survol ── */}
      <SystemeProduits
        sur={t('systemeSur')}
        titre={
          <>
            {t('systemeTitre1')} <span className="mot-ciel">{t('systemeTitre2')}</span>
          </>
        }
        decouvrir={t('decouvrirMarque')}
        usages={USAGES.map((u) => ({ ...u, nom: tr(u.nom, lang), texte: tr(u.texte, lang), href: chemin(lang, u.href) }))}
      />

      {/* ── Le voyage de l'eau ───────────────────────────────────── */}
      <section id="gammes" aria-labelledby="titre-eau" className="fond-ciel v-section scroll-mt-20 relative overflow-clip">
        <span className="v-bande" style={{ ['--c' as string]: '#008cc8' }} aria-hidden="true">
          {tr(LIBELLE.plasturgie, lang)}
        </span>
        <div className="v-conteneur">
          <Vu className="grid lg:grid-cols-12 gap-x-8 gap-y-6 items-end" seuil={0.2}>
            <div className="lg:col-span-7 v-monte">
              <p className="v-sur" data-u="plasturgie">
                {t('voyageSur')}
              </p>
              <h2 id="titre-eau" className="v-titre">
                {t('voyageTitre1')} <span className="mot-eau">{t('voyageTitre2')}</span>
              </h2>
            </div>
            <div className="lg:col-span-5 v-monte" style={{ ['--d' as string]: '120ms' }}>
              <p className="v-chapo">{t('voyageChapo')}</p>
            </div>
          </Vu>
          <div className="mt-[clamp(40px,6vw,88px)]">
            <VoyageEau etapes={etapes} voir={t('voir')} etapesLabel={t('voyageEtapes')} />
          </div>
          <div className="mt-6 flex justify-center">
            <Link href={chemin(lang, '/metiers/plasturgie')} className="btn">
              {t('toutEau')}
              <Fleche className="size-[18px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── La peinture ──────────────────────────────────────────── */}
      <section aria-labelledby="titre-peinture" className="v-section relative overflow-clip">
        <span className="v-bande droite" style={{ ['--c' as string]: '#f15e22' }} aria-hidden="true">
          {tr(LIBELLE.peinture, lang)}
        </span>
        <Vu className="v-conteneur" seuil={0}>
          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-6 items-end">
            <div className="lg:col-span-7 v-monte">
              <p className="v-sur" data-u="peinture">
                {tr(LIBELLE.peinture, lang)}
              </p>
              <h2 id="titre-peinture" className="v-titre">
                {t('peintureTitre1')} <span className="mot-peinture">{t('peintureTitre2')}</span>
              </h2>
            </div>
            <div className="lg:col-span-5 v-monte" style={{ ['--d' as string]: '120ms' }}>
              <p className="v-chapo">{t('peintureChapo')}</p>
            </div>
          </div>

          <div className="mt-[clamp(40px,5vw,72px)] v-monte" style={{ ['--d' as string]: '160ms' }}>
            <RecitPeinture
              etiquette={t('recitEtiquette')}
              voir={t('recitVoir')}
              gestes={RECIT_PEINTURE.map((x) => ({ id: x.id, geste: tr(x.geste, lang), titre: tr(x.titre, lang), texte: tr(x.texte, lang), produit: x.produit, image: x.image, href: chemin(lang, x.href) }))}
            />
          </div>

          <div className="mt-8 flex justify-end v-monte" style={{ ['--d' as string]: '240ms' }}>
            <Link href={chemin(lang, '/metiers/peinture')} className="v-lien">
              {t('toutPeinture').replace('{n}', String(nPeinture))}
              <span className="fl">
                <Fleche />
              </span>
            </Link>
          </div>
        </Vu>

        {/* +1 500 teintes */}
        <Vu className="v-conteneur mt-[clamp(64px,8vw,120px)]" seuil={0.25}>
          <div className="v-teintes grid lg:grid-cols-2 items-center">
            <div className="p-[clamp(28px,4.4vw,72px)] v-monte">
              <p className="m-0 font-medium tracking-[-0.045em] leading-[0.9] text-[clamp(3.6rem,8vw,7.6rem)] text-orange">
                <Compteur valeur={t('teintes')} duree={2000} />
                <span className="block text-[0.42em] tracking-[-0.03em] text-encre">{t('teintesMot')}</span>
              </p>
              <h2 className="v-titre-m mt-6">{t('teintesTitre')}</h2>
              <p className="v-chapo mt-5">{t('teintesTexte')}</p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <Link href={chemin(lang, '/simulateur')} className="btn btn-orange">
                  <Palette className="size-5" />
                  {t('simulateur')}
                </Link>
                <Link href={chemin(lang, '/calculette')} className="btn btn-trait">
                  {t('calculette')}
                </Link>
              </div>
            </div>
            <div className="v-monte" style={{ ['--d' as string]: '160ms' }}>
              <PieceTeinte teintes={TEINTES_PIECE.map((x) => ({ nom: tr(x.nom, lang), hex: x.hex }))} legende={t('pieceLegende')} />
            </div>
          </div>
        </Vu>
      </section>

      {/* ── La finition ──────────────────────────────────────────── */}
      <section aria-labelledby="titre-finition" className="fond-nuage v-section relative overflow-clip">
        <span className="v-bande" style={{ ['--c' as string]: '#a4773c' }} aria-hidden="true">
          {t('finitionSur')}
        </span>
        <div className="v-conteneur">
          <Vu className="grid lg:grid-cols-12 gap-x-10 gap-y-6 items-end" seuil={0.15}>
            <div className="lg:col-span-7 v-monte">
              <p className="v-sur" data-u="finition">
                {t('finitionSur')}
              </p>
              <h2 id="titre-finition" className="v-titre">
                {t('finitionTitre1')} <span className="mot-finition">{t('finitionTitre2')}</span>
              </h2>
            </div>
            <div className="lg:col-span-5 v-monte" style={{ ['--d' as string]: '120ms' }}>
              <p className="m-0 text-[13px] font-medium tracking-[0.18em] uppercase text-anthracite">{t('finitionVerbes')}</p>
              <p className="v-chapo mt-4">{t('finitionChapo')}</p>
              <Link href={chemin(lang, '/metiers/finition')} className="btn mt-7">
                {t('toutFinition')}
                <Fleche className="size-[18px]" />
              </Link>
            </div>
          </Vu>

          <div className="mt-[clamp(40px,6vw,88px)]">
            <VoyageEau etapes={etapesFinition} voir={t('fiche')} etapesLabel={t('finitionEtapes')} theme="finition" />
          </div>
        </div>
      </section>

      {/* ── Nos marques : trois rangées qui défilent lentement, en sens opposés ── */}
      <section aria-labelledby="titre-marques" className="v-section v-marques-accueil">
        <Vu className="v-conteneur grid lg:grid-cols-12 gap-x-10 gap-y-6 items-end" seuil={0.2}>
          <div className="lg:col-span-7 v-monte">
            <p className="v-sur">{t('marquesSur')}</p>
            <h2 id="titre-marques" className="v-titre">
              {t('marquesTitre1')} <span className="mot-peinture">{t('marquesTitre2')}</span>
            </h2>
          </div>
          <div className="lg:col-span-5 v-monte" style={{ ['--d' as string]: '120ms' }}>
            <p className="v-chapo">{t('marquesTexte')}</p>
          </div>
        </Vu>
        <Vu className="v-defile" seuil={0.15}>
          {rangsMarques.map((rang, r) => (
            <div key={r} className="rang" data-sens={r % 2 ? 'droite' : 'gauche'} style={{ ['--duree' as string]: `${[70, 84, 76][r]}s`, ['--d' as string]: `${r * 140}ms` }}>
              <ul className="piste">
                {[...rang, ...rang, ...rang, ...rang].map((m, i) => {
                  const double = i >= rang.length
                  return (
                    <li key={`${m.nom}-${i}`} aria-hidden={double || undefined}>
                      <Link href={chemin(lang, m.href)} tabIndex={double ? -1 : undefined} aria-label={`${m.nom}, ${tr(LIBELLE[m.univers], lang)}`} style={{ ['--u' as string]: TEINTE[m.univers] }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.logo} alt="" loading="lazy" draggable={false} />
                        <span className="legende">
                          <b>{m.nom}</b>
                          {tr(LIBELLE[m.univers], lang)}
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </Vu>
      </section>

      {/* ── Travailler avec SIPPEC ────────────────────────────────── */}
      <section aria-labelledby="titre-services" className="v-parcours-section">
        <ParcoursSippec
          entete={
            <Vu className="grid lg:grid-cols-12 gap-x-8 gap-y-4 items-end" seuil={0.2}>
              <div className="lg:col-span-7 v-monte">
                <p className="v-sur">{t('servicesSur')}</p>
                <h2 id="titre-services" className="v-titre">
                  {t('servicesTitre1')} <span className="mot-eau">{t('servicesTitre2')}</span>
                </h2>
              </div>
              <p className="lg:col-span-5 v-chapo v-monte" style={{ ['--d' as string]: '120ms' }}>
                {t('servicesChapo')}
              </p>
            </Vu>
          }
          etapes={SERVICES_SIPPEC.map((x) => ({
            id: x.id,
            geste: tr(x.geste, lang),
            accroche: tr(x.accroche, lang),
            texte: tr(x.texte, lang),
            lien: tr(x.lien, lang),
            href: chemin(lang, x.href),
            image: x.image,
            plan: x.plan,
            valeur: tr(x.preuve.valeur, lang).replace('{fiches}', String(nFiches)),
            legende: tr(x.preuve.legende, lang),
          }))}
        />
        <Vu className="v-conteneur" seuil={0.1}>
          <div className="mt-[clamp(48px,6vw,88px)] grid md:grid-cols-3 gap-3 v-monte">
            <Link href={chemin(lang, '/trouver')} className="v-outil">
              <span className="ic">
                <Boussole />
              </span>
              <b>{t('trouver')}</b>
              <span>{t('trouverTexte')}</span>
            </Link>
            <Link href={chemin(lang, '/calculette')} className="v-outil">
              <span className="ic">
                <Calcul />
              </span>
              <b>{t('calculette')}</b>
              <span>{t('calculTexte')}</span>
            </Link>
            <Link href={chemin(lang, '/simulateur')} className="v-outil">
              <span className="ic">
                <Palette />
              </span>
              <b>{t('simulateur')}</b>
              <span>{t('simuTexte')}</span>
            </Link>
          </div>
          {/* Réclamation : visible dès l'accueil, le service qualité répond sous 72 h ouvrées */}
          <div className="v-reclam v-monte" style={{ ['--d' as string]: '120ms' }}>
            <span className="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3.5 19.5 6v5.6c0 4.4-3.1 7.8-7.5 9-4.4-1.2-7.5-4.6-7.5-9V6Z M12 8v4.6 M12 15.6v.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="sur">{t('reclamSur')}</p>
              <h3 className="titre">{t('reclamTitre')}</h3>
              <p className="texte">{t('reclamTexte')}</p>
            </div>
            <div className="actions">
              <Link href={chemin(lang, '/contact#reclamation')} className="btn btn-orange">
                {t('reclamBouton')}
              </Link>
              <BoutonReclamation className="btn btn-sur-nuit">{t('reclamAssistant')}</BoutonReclamation>
            </div>
          </div>
        </Vu>
      </section>

      {/* ── Le groupe : photo plein cadre, carte de chiffres ──────── */}
      <section aria-labelledby="titre-groupe" className="v-usine">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="fond" src="/media/pages/presentation/sippec-camion-livraison.jpg" alt={t('photoGroupe')} loading="lazy" />
        <Vu className="v-conteneur contenu" seuil={0.2}>
          <div className="gauche v-monte">
            <p className="v-sur">{t('groupeSur')}</p>
            <p className="accroche">
              {t('groupeTitre1')} {t('groupeTitre2').replace('{n}', String(nPays))}
            </p>
            <Link href={chemin(lang, '/groupe')} className="v-lien-blanc">
              {t('groupe')}
              <Fleche className="size-[18px]" />
            </Link>
          </div>
          <div className="carte v-monte" style={{ ['--d' as string]: '140ms' }}>
            <p className="lieu">{t('usineSur')}</p>
            <p className="grand">
              <Compteur valeur={nombre(chiffres.surface)} />
            </p>
            <p className="legende">{t('surface')}</p>
            <hr />
            <h2 id="titre-groupe">{t('usineQuestion')}</h2>
            <p className="texte">{t('groupeChapo')}</p>
            <ul className="stats-mini">
              <li>
                <b>
                  <Compteur valeur={nombre(chiffres.salaries)} />
                </b>
                <span>{t('salaries')}</span>
              </li>
              <li>
                <b>
                  <Compteur valeur={nombre(chiffres.distributeurs)} />
                </b>
                <span>{t('distributeurs')}</span>
              </li>
              <li>
                <b>
                  <Compteur valeur={nombre(chiffres.academiciens)} />
                </b>
                <span>{t('formes')}</span>
              </li>
            </ul>
            <ul className="certifs">
              {certifications.map((c) => (
                <li key={c.nom} title={`${tr(c.objet, lang)}, ${c.organisme}`}>
                  {c.nom}
                </li>
              ))}
            </ul>
          </div>
        </Vu>
      </section>

      {/* ── Actualités ───────────────────────────────────────────── */}
      <section aria-labelledby="titre-actu" className="v-section">
        <Vu className="v-conteneur" seuil={0}>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10 v-monte">
            <h2 id="titre-actu" className="v-titre-m">
              {t('actuTitre')}
            </h2>
            <Link href={chemin(lang, '/actualites')} className="v-lien">
              {t('actuTout')}
              <span className="fl">
                <Fleche />
              </span>
            </Link>
          </div>
          <ul className="v-actus m-0 p-0 list-none">
            {actualites.slice(0, 3).map((a, i) => (
              <li key={a.slug} className="v-monte" style={{ ['--d' as string]: `${i * 90}ms` }}>
                <Link href={chemin(lang, `/actualites/${a.slug}`)} className="carte">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.image} alt="" loading="lazy" />
                  <span className="voile" />
                  <span className="pilule-u">{tr(a.theme, lang)}</span>
                  <span className="bas">
                    <small>{dateLongue(a, lang)}</small>
                    <b>{tr(a.titre, lang)}</b>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Vu>
      </section>

      {/* ── Contact : la dernière image, plein cadre sur l'usine ────────── */}
      <section aria-labelledby="titre-appel" className="v-final">
        <div className="media" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/videos/carriere_timelipse.jpg" alt="" loading="lazy" />
          <VideoAuto src="/media/videos/carriere_timelipse.mp4" poster="/media/videos/carriere_timelipse.jpg" />
          <span className="voile" />
        </div>
        <Vu className="v-conteneur contenu" seuil={0.3}>
          <p className="v-sur v-monte">{t('appelSur')}</p>
          <h2 id="titre-appel" className="titre v-monte" style={{ ['--d' as string]: '100ms' }}>
            {t('appelTitre')}
          </h2>
          <p className="texte v-monte" style={{ ['--d' as string]: '200ms' }}>
            {t('appelTexte')}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 mt-9 v-monte" style={{ ['--d' as string]: '300ms' }}>
            <Link href={chemin(lang, '/devis')} className="btn btn-blanc">
              {t('devis')}
            </Link>
            <a href={`tel:${contact.commercial.replace(/\s/g, '')}`} className="btn btn-sur-nuit" aria-label={`${t('appeler')}, ${contact.commercial}`}>
              <Telephone className="size-5" />
              {contact.commercial}
            </a>
            <Link href={chemin(lang, '/contact#distributeur')} className="btn btn-sur-nuit">
              {t('distributeur')}
            </Link>
          </div>
        </Vu>
      </section>
    </>
  )
}
