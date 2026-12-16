/*
  Solutions par destination, reprises de l'arborescence de sippec.ci
  (« Les solutions pour l'intérieur / pour l'extérieur » → catégorie → sous-catégorie → produit),
  complétées des produits des fiches techniques et du nouveau métier Finition.
*/
import type { T } from '@/i18n/config'
import type { UniversId } from './catalogue'

export type Destination = 'interieur' | 'exterieur'

export type SousCategorie = { id: string; nom: T; produits: string[] }
export type Categorie = { id: string; nom: T; texte: T; image?: string; sous: SousCategorie[] }

export const destinations: { id: Destination; nom: T; titre: T }[] = [
  { id: 'interieur', nom: { fr: 'Intérieur', en: 'Interior' }, titre: { fr: 'Les solutions pour l’intérieur', en: 'Interior solutions' } },
  { id: 'exterieur', nom: { fr: 'Extérieur', en: 'Exterior' }, titre: { fr: 'Les solutions pour l’extérieur', en: 'Exterior solutions' } },
]

const IMG = '/media/pages/accueil/solutions'

export const solutions: Record<UniversId, Record<Destination, Categorie[]>> = {
  peinture: {
    interieur: [
      {
        id: 'traitement-de-surface',
        nom: { fr: 'Traitement de surface', en: 'Surface preparation' },
        texte: { fr: 'Fixer, reboucher et lisser le support avant de peindre.', en: 'Seal, fill and smooth the surface before painting.' },
        image: `${IMG}/peinture/traitement-de-surface.webp`,
        sous: [
          { id: 'impressions', nom: { fr: 'Impressions', en: 'Primers' }, produits: ['fixoprim'] },
          { id: 'enduits', nom: { fr: 'Enduits', en: 'Fillers' }, produits: ['enduit-pate-77', 'enduit-pate-76', 'star-enduit-ciment'] },
        ],
      },
      {
        id: 'revetement-et-top-coat',
        nom: { fr: 'Revêtement et top coat', en: 'Wall paints and top coats' },
        texte: { fr: 'Peintures vinyliques et glycérophtaliques, du mat au brillant.', en: 'Vinyl and alkyd paints, from matt to gloss.' },
        image: `${IMG}/peinture/revetement-top-coat.webp`,
        sous: [
          {
            id: 'vinyliques',
            nom: { fr: 'Peintures vinyliques', en: 'Vinyl paints' },
            produits: ['royal-vinylique-mat', 'royal-vinylique-satine', 'royal-mat-int-ext', 'champion-vinylique-interieur', 'prince-vinylique', 'star-vinylique-mat'],
          },
          {
            id: 'glycerophtaliques',
            nom: { fr: 'Peintures glycérophtaliques', en: 'Alkyd paints' },
            produits: ['royal-glycero-brillant', 'royal-glycero-mat', 'champion-glycero-brillant', 'prince-glycero-brillant', 'email-laquee-brillant'],
          },
        ],
      },
      {
        id: 'boiseries',
        nom: { fr: 'Boiseries', en: 'Woodwork' },
        texte: { fr: 'Vernis, teintes, traitement et collage du bois.', en: 'Varnishes, stains, treatment and wood glue.' },
        image: `${IMG}/peinture/boiserie.webp`,
        sous: [
          { id: 'vernis-concentres', nom: { fr: 'Vernis concentrés', en: 'Concentrated varnishes' }, produits: ['vernis-cellulosique-brillant', 'vernis-cellulosique-mat'] },
          { id: 'teintes-a-vernis', nom: { fr: 'Teintes à vernis', en: 'Varnish stains' }, produits: ['vernis-teinte'] },
          { id: 'traitement-des-bois', nom: { fr: 'Traitement des bois', en: 'Wood treatment' }, produits: ['traitement-des-bois'] },
          { id: 'colle-a-bois', nom: { fr: 'Colle à bois', en: 'Wood glue' }, produits: ['colle-a-bois'] },
        ],
      },
      {
        id: 'chimie',
        nom: { fr: 'Chimie et ardoisines', en: 'Chemicals and chalkboard paint' },
        texte: { fr: 'Peinture à tableau, acides, colorants, diluants et colles.', en: 'Chalkboard paint, acids, tints, thinners and glues.' },
        image: `${IMG}/peinture/ardoisine.webp`,
        sous: [
          { id: 'peinture-a-tableau', nom: { fr: 'Peinture à tableau', en: 'Chalkboard paint' }, produits: ['peinture-a-tableau-glycero', 'peinture-a-tableau-vinylique'] },
          { id: 'acides', nom: { fr: 'Acides', en: 'Acids' }, produits: ['acide-chlorhydrique', 'acide-muriatique'] },
          { id: 'colorants', nom: { fr: 'Colorants', en: 'Tints' }, produits: ['colorant-universel'] },
          { id: 'diluants', nom: { fr: 'Diluants', en: 'Thinners' }, produits: ['diluant-a', 'diluant-c'] },
          { id: 'colles', nom: { fr: 'Colles', en: 'Glues' }, produits: ['colle-carton'] },
        ],
      },
    ],
    exterieur: [
      {
        id: 'revetement-facade',
        nom: { fr: 'Revêtement façade', en: 'Façade coatings' },
        texte: { fr: 'Peintures et revêtements décoratifs qui tiennent au soleil et à la pluie.', en: 'Paints and decorative coatings that stand up to sun and rain.' },
        image: `${IMG}/peinture/revetement-facade.webp`,
        sous: [
          { id: 'peintures-facade', nom: { fr: 'Peintures de façade', en: 'Façade paints' }, produits: ['royal-mat-int-ext', 'champion-vinylique-exterieur', 'royal-vinylique-veloutee', 'star-enduit-ciment'] },
          { id: 'decoratifs', nom: { fr: 'Revêtements décoratifs', en: 'Decorative coatings' }, produits: ['graffiato', 'granipro', 'mamorex', 'aquaflex'] },
        ],
      },
      {
        id: 'revetement-etanche',
        nom: { fr: 'Revêtement étanche', en: 'Waterproofing' },
        texte: { fr: 'Protéger toitures, terrasses et murs contre les infiltrations.', en: 'Protect roofs, terraces and walls against leaks.' },
        image: `${IMG}/peinture/revetement-etanche.webp`,
        sous: [{ id: 'etancheite', nom: { fr: 'Peinture d’étanchéité', en: 'Waterproofing paint' }, produits: ['isoplast'] }],
      },
      {
        id: 'anticorrosion',
        nom: { fr: 'Anticorrosion et voirie', en: 'Anti-corrosion and roads' },
        texte: { fr: 'Antirouille pour le métal et peinture de marquage routier.', en: 'Rust primer for metal and road-marking paint.' },
        image: `${IMG}/peinture/antocorrosion.webp`,
        sous: [
          { id: 'antirouilles', nom: { fr: 'Antirouilles', en: 'Rust primers' }, produits: ['anti-rouille-primaire'] },
          { id: 'voirie', nom: { fr: 'Marquage routier', en: 'Road marking' }, produits: ['peinture-routiere'] },
        ],
      },
      {
        id: 'boiseries-exterieures',
        nom: { fr: 'Boiseries extérieures', en: 'Exterior woodwork' },
        texte: { fr: 'Lasures et vernis pour portes, fenêtres et charpentes.', en: 'Stains and varnishes for doors, windows and roof timbers.' },
        image: `${IMG}/peinture/boiserie-exterieur.webp`,
        sous: [
          { id: 'lasures', nom: { fr: 'Lasures', en: 'Wood stains' }, produits: ['vernis-teinte'] },
          { id: 'vernis', nom: { fr: 'Vernis', en: 'Varnishes' }, produits: ['vernis-a-eau', 'vernis-marin-concentree', 'vernis-pae-clair', 'vernis-pae-rouge'] },
        ],
      },
    ],
  },
  plasturgie: {
    interieur: [
      {
        id: 'eau-potable',
        nom: { fr: 'Eau potable', en: 'Drinking water' },
        texte: { fr: 'Distribution d’eau froide et chaude dans le bâtiment.', en: 'Hot and cold water distribution inside the building.' },
        image: `${IMG}/plasturgie/int-eau-potable.webp`,
        sous: [
          { id: 'adduction', nom: { fr: 'Adduction et distribution', en: 'Supply and distribution' }, produits: ['pvc-u-pression'] },
          { id: 'eau-chaude', nom: { fr: 'Eau chaude, eau froide', en: 'Hot and cold water' }, produits: ['tubes-ppr'] },
        ],
      },
      {
        id: 'eaux-usees',
        nom: { fr: 'Eaux usées', en: 'Wastewater' },
        texte: { fr: 'Évacuation des eaux vannes et ménagères.', en: 'Soil and waste water drainage.' },
        image: `${IMG}/plasturgie/int-eaux-usees.webp`,
        sous: [{ id: 'evacuation', nom: { fr: 'Évacuation', en: 'Drainage' }, produits: ['pvc-u-evacuation'] }],
      },
      {
        id: 'electricite',
        nom: { fr: 'Électricité', en: 'Electrical' },
        texte: { fr: 'Conduits pour passer et protéger les câbles.', en: 'Conduits to route and protect cables.' },
        image: `${IMG}/plasturgie/int-electricite.webp`,
        sous: [{ id: 'conduit-des-cables', nom: { fr: 'Conduit des câbles', en: 'Cable conduits' }, produits: ['gaine-annelee', 'tube-orange'] }],
      },
      {
        id: 'decoration',
        nom: { fr: 'Décoration', en: 'Interior fittings' },
        texte: { fr: 'Lambris, goulottes et colle pour murs et plafonds.', en: 'PVC panels, trunking and glue for walls and ceilings.' },
        image: `${IMG}/plasturgie/inte-deco.webp`,
        sous: [
          { id: 'murs-plafonds', nom: { fr: 'Murs et plafonds', en: 'Walls and ceilings' }, produits: ['lambris'] },
          { id: 'cache-cable', nom: { fr: 'Protection et cache-câble', en: 'Trunking and cable covers' }, produits: ['goulotte-pvc', 'colle-neoprene'] },
        ],
      },
    ],
    exterieur: [
      {
        id: 'eau-potable-ext',
        nom: { fr: 'Eau potable', en: 'Drinking water' },
        texte: { fr: 'Du forage au réservoir, puis au réseau de distribution.', en: 'From the borehole to the tank, then to the distribution network.' },
        image: `${IMG}/plasturgie/ex-eau-potable.webp`,
        sous: [
          { id: 'adduction', nom: { fr: 'Adduction et distribution', en: 'Supply and distribution' }, produits: ['pvc-u-pression'] },
          { id: 'forage', nom: { fr: 'Forage', en: 'Boreholes' }, produits: ['tube-crepine-forage'] },
          { id: 'irrigation', nom: { fr: 'Irrigation', en: 'Irrigation' }, produits: ['pehd'] },
          { id: 'stockage', nom: { fr: 'Stockage', en: 'Storage' }, produits: ['roto-cuve'] },
        ],
      },
      {
        id: 'eaux-usees-ext',
        nom: { fr: 'Eaux usées', en: 'Wastewater' },
        texte: { fr: 'Assainissement, eaux pluviales et fosses.', en: 'Sewerage, rainwater and septic tanks.' },
        image: `${IMG}/plasturgie/ext-eaux-usees.webp`,
        sous: [
          { id: 'assainissement', nom: { fr: 'Assainissement', en: 'Sewerage' }, produits: ['pvc-u-assainissement'] },
          { id: 'evacuation', nom: { fr: 'Évacuation', en: 'Drainage' }, produits: ['pvc-u-evacuation'] },
          { id: 'eau-pluviale', nom: { fr: 'Eau pluviale', en: 'Rainwater' }, produits: ['gouttiere-pvc'] },
          { id: 'fosses', nom: { fr: 'Fosses', en: 'Septic tanks' }, produits: ['roto-fs'] },
        ],
      },
      {
        id: 'reseaux-secs',
        nom: { fr: 'Réseaux secs et télécoms', en: 'Cable and telecom networks' },
        texte: { fr: 'Fourreaux, tubes télécoms et grillage avertisseur.', en: 'Ducts, telecom pipes and warning mesh.' },
        image: `${IMG}/plasturgie/telecommunication.webp`,
        sous: [
          { id: 'conduit-des-cables', nom: { fr: 'Conduit des câbles', en: 'Cable ducts' }, produits: ['pvc-u-telecom', 'tube-irl-iro', 'pehd'] },
          { id: 'protection', nom: { fr: 'Protection des ouvrages', en: 'Network protection' }, produits: ['grillage-avertisseur'] },
        ],
      },
      {
        id: 'amenagement',
        nom: { fr: 'Aménagement et chantier', en: 'Landscaping and site supplies' },
        texte: { fr: 'Arrosage du jardin et équipement de protection.', en: 'Garden watering and protective equipment.' },
        image: `${IMG}/plasturgie/ex-amenagement-exterieur-sippec.webp`,
        sous: [
          { id: 'arrosage', nom: { fr: 'Arrosage', en: 'Watering' }, produits: ['tube-arrosage'] },
          { id: 'epi', nom: { fr: 'Équipement de protection', en: 'Protective equipment' }, produits: ['casque-de-securite'] },
        ],
      },
    ],
  },
  finition: {
    interieur: [
      {
        id: 'cloisons-plafonds',
        nom: { fr: 'Cloisons et plafonds', en: 'Partitions and ceilings' },
        texte: { fr: 'Plaques BA13 et plâtres pour monter, doubler et reboucher.', en: 'BA13 boards and plasters to build, line and fill.' },
        sous: [
          { id: 'plaques', nom: { fr: 'Plaques de plâtre', en: 'Plasterboards' }, produits: ['plakivoire-standard', 'plakivoire-hydro', 'plakivoire-anti-feu'] },
          { id: 'platres', nom: { fr: 'Plâtres', en: 'Plasters' }, produits: ['platre-d-ivoire', 'platre-force'] },
        ],
      },
      {
        id: 'carrelage',
        nom: { fr: 'Carrelage', en: 'Tiling' },
        texte: { fr: 'Colles ciment pour poser le carrelage au mur et au sol.', en: 'Cement adhesives to fix wall and floor tiles.' },
        sous: [{ id: 'colles-carrelage', nom: { fr: 'Colles à carrelage', en: 'Tile adhesives' }, produits: ['starcol', 'isocol', 'champion-colle'] }],
      },
    ],
    exterieur: [
      {
        id: 'facades-finition',
        nom: { fr: 'Façades et sols extérieurs', en: 'Façades and outdoor floors' },
        texte: { fr: 'Mortier de crépissage et colle pour carrelage extérieur.', en: 'Rendering mortar and adhesive for outdoor tiles.' },
        sous: [
          { id: 'crepissage', nom: { fr: 'Mortiers de crépissage', en: 'Rendering mortars' }, produits: ['crepi'] },
          { id: 'colles-exterieur', nom: { fr: 'Colles à carrelage', en: 'Tile adhesives' }, produits: ['starcol'] },
        ],
      },
    ],
  },
}

/** Tous les produits d'une catégorie, sans doublon */
export const produitsDeCategorie = (c: Categorie) => [...new Set(c.sous.flatMap((s) => s.produits))]
