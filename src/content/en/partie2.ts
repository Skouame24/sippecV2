/* Traduction anglaise du catalogue, partie 2 : voirie, bois et vernis, chimie, plâtre, colles, mortiers, plasturgie du bâtiment */
import type { TraductionProduit } from '../traductions'
import { AVERTISSEMENT, CONTROLE_MURS, MATER, PROTECTION } from './partie1'

const PREPARATION_CELLULOSIQUE =
  'Surfaces must be clean, dusted and completely dry.\nDegrease first with a suitable degreaser.\nOn previously varnished wood: clean before application, sand with 100-grit abrasive paper and dust.\nOn new wood: clean before application, sand and dust.'
const APPLICATION_CELLULOSIQUE = `${AVERTISSEMENT}\nIf needed, treat the wood first with Wood treatment.`
const PONCAGE_BOIS =
  'Sand both faces of the wood along the grain, first with coarse sandpaper, then with medium sandpaper.\nWipe with a damp sponge to remove the dust.\nStir the product before use.'
const ZONES_COLLAGE = 'Mark out the areas to be glued and make sure the surfaces are flat; plane them if they are not.\nClean the surfaces to be glued with a cloth.'
const SECHAGE_PAE = 'Drying (25 °C, 80% RH):\nDry: 30 to 60 min\nRecoatable: 4 h'
const VERNIS_A_EAU =
  'Wait until the surface is completely dry.\nApply the water-based varnish with a brush or roller.\nFor better protection, apply 2 successive cross coats and spread the varnish well.'

const PAE: TraductionProduit['infos'] = {
  aspect: 'Gloss',
  dilution: 'Ready to use',
  rendement: '6 to 8 m²/L depending on the surface and the application method.',
  format: '1 L',
  sechage: SECHAGE_PAE,
  preparation: PREPARATION_CELLULOSIQUE,
  application: AVERTISSEMENT,
}

export const PARTIE2: Record<string, TraductionProduit> = {
  'peinture-routiere': {
    nom: 'Road marking paint',
    resume: 'Approved acrylic coating for road marking.',
    caracteristiques: [['Coverage', '2 to 3 m²/kg']],
    infos: {
      aspect: 'Matt',
      dilution: 'Toluene',
      rendement: 'Practical coverage: 2 to 3 m²/kg (350 to 500 g/m² in 1 coat)\nGlass beads: 350 to 400 g/m²',
      format: '20 kg',
      support: 'Matt',
      sechage: 'Dust-dry after 10 to 20 min at 30 °C\nCan be driven on after 180 min',
      preparation:
        'Tar asphalt, concrete and cement surfaces.\nFor signs and markings on roads and car parks in concrete or bituminous surfacing.\nMainly suited to medium traffic loads.',
      application: 'Pre-treatment: concrete and asphalt surfaces must be dry and clean (free of dust).',
    },
  },
  'vernis-marin-concentree': {
    nom: 'Concentrated marine varnish',
    resume: 'High-gloss alkyd resin varnish, highly weather resistant.',
    caracteristiques: [['Coverage', '10 to 12 m²/L per coat']],
    infos: {
      aspect: 'Gloss',
      dilution: 'White spirit',
      rendement: '10 to 12 m²/L depending on the surface and the application method.',
      format: '18 L / 4 L / 1 L',
      support: 'Woodwork',
      sechage: 'Drying (25 °C, 80% RH):\nDry: 6 to 8 h\nRecoatable: 24 h',
      preparation: 'On previously varnished wood, rub down lightly with 100-grit abrasive paper, then dust.\nIf needed, treat the wood first with Wood treatment.',
      application:
        'Surfaces must be clean, dusted and completely dry.\nDegrease first with a suitable degreaser.\nWash and rinse thoroughly, or clean, sand and wipe carefully.\nWhere needed, fully strip old stains, paints and varnishes, remove resin exudations and seal the wood.',
    },
    systeme: ['2 coats of wood treatment', '2 coats of marine varnish'],
  },
  'vernis-teinte': {
    nom: 'Tinted varnish',
    resume: 'Satin alkyd resin wood stain.',
    caracteristiques: [['Coverage', '10 m²/L per coat']],
    infos: {
      aspect: 'Gloss',
      dilution: 'White spirit',
      rendement: '8 to 10 m²/L\nColours: depending on the shade',
      format: '170 g / 0.75 L',
      support: 'Woodwork',
      sechage: 'Drying at 25 °C: 4 hours',
      preparation: PONCAGE_BOIS,
      application:
        'Apply the varnish by brush, without overloading it, along the grain of the wood.\nLet the first coat dry for 24 to 48 hours.\nSand with very fine abrasive paper, then clean the surface with water and dry it with a chamois leather.\nApply a second coat of varnish and sand again.\nA minimum of two or three coats is recommended.',
    },
    systeme: ['2 coats of wood treatment', '2 coats of tinted varnish of your choice'],
  },
  'vernis-a-eau': {
    nom: 'Water-based varnish',
    resume: 'Gloss acrylic varnish for protection and decoration.',
    caracteristiques: [['Coverage', '10 to 12 m²/L per coat']],
    infos: {
      aspect: 'Gloss',
      dilution: 'Water',
      rendement: '10 to 12 m²/L per coat depending on the surface and the application method.',
      format: '1 kg / 4 kg',
      support: 'Gloss, Woodwork',
      sechage: 'Drying (25 °C, 80% RH): dry in 30 to 40 min\nRecoatable: 6 h',
      preparation: VERNIS_A_EAU,
      application: VERNIS_A_EAU,
    },
  },
  'vernis-cellulosique-brillant': {
    nom: 'Gloss cellulose varnish',
    resume: 'Colourless gloss nitrocellulose resin varnish.',
    infos: {
      aspect: 'Gloss',
      dilution: 'Cellulose thinner',
      rendement: '8 to 10 m²/L depending on the surface and the application method.',
      format: '18 L / 4 L / 1 L',
      support: 'Woodwork',
      sechage: 'Drying (25 °C, 80% RH): dry in 30 to 60 min\nRecoatable: 4 to 6 hours',
      preparation: PREPARATION_CELLULOSIQUE,
      application: APPLICATION_CELLULOSIQUE,
    },
    systeme: ['2 coats of wood treatment', '2 coats of Gloss cellulose varnish'],
  },
  'vernis-cellulosique-mat': {
    nom: 'Matt cellulose varnish',
    resume: 'Colourless matt nitrocellulose resin varnish.',
    caracteristiques: [['Coverage', '8 to 10 m²/L per coat']],
    infos: {
      aspect: 'Semi-transparent liquid',
      dilution: 'Cellulose thinner',
      rendement: '8 to 10 m²/L depending on the surface and the application method.',
      format: '18 L / 4 L / 1 L',
      support: 'Woodwork',
      sechage: 'Drying (25 °C, 80% RH): dry in 30 to 60 min\nRecoatable: 4 h',
      preparation: PREPARATION_CELLULOSIQUE,
      application: APPLICATION_CELLULOSIQUE,
    },
    systeme: ['2 coats of wood treatment', '2 coats of Matt cellulose varnish'],
  },
  'vernis-pae-clair': {
    nom: 'PAE clear varnish',
    resume: 'Clear gloss nitrocellulose resin varnish.',
    infos: PAE,
  },
  'vernis-pae-rouge': {
    nom: 'PAE red varnish',
    resume: 'Red gloss nitrocellulose resin varnish.',
    infos: PAE,
  },
  'colle-a-bois': {
    nom: 'Wood glue',
    resume: 'One-component vinyl glue, transparent once dry.',
    infos: {
      aspect: 'Matt',
      dilution: 'Ready to use',
      rendement: 'About 150 to 180 g/m² (solid wood), 100 to 140 g/m² (melamine laminates on MDF)',
      format: '20 kg / 4 kg / 700 g',
      support: 'Woodwork, Cardboard, Paper & Textile',
      sechage: 'Drying: fast',
      preparation: ZONES_COLLAGE,
      application: 'Ideal for assembling or gluing furniture and woodwork:\nThe surface must be sound, clean and degreased\nApply with a spatula or brush',
    },
  },
  'colorant-universel': {
    nom: 'Universal colourant',
    resume: 'Concentrated colourant for tinting paints, up to 5% of the volume.',
    infos: {
      aspect: 'Viscous liquid',
      rendement: 'Density: 1.1 to 2.1 depending on the shade',
      application:
        'To avoid slowing the drying of the paint, do not exceed 5% colourant relative to the paint volume.\nIf possible, pre-disperse the colourant in a small quantity of paint, then add the mix to the full volume.\nStir vigorously until the final shade is reached.',
    },
  },
  'diluant-a': {
    nom: 'Thinner A',
    resume: 'Solvent blend for thinning all alkyd systems.',
    infos: {
      aspect: 'Transparent liquid',
      dilution: 'Ready to use',
      rendement: 'Density: 0.81 ± 0.02 at 25 °C',
      format: '18 L / 4 L / 0.75 L',
      application:
        'Run a test with the paints or varnishes first to check compatibility.\nWipe off any splashes on sensitive surfaces immediately. Never mix with other solvents without testing first.\nClose the container tightly after use to prevent evaporation.\nDo not clean skin with the thinner, as it can cause harmful irritation.',
    },
  },
  'diluant-c': {
    nom: 'Thinner C',
    resume: 'High-strength thinner for cellulose bases, also used to clean painting tools.',
    infos: {
      aspect: 'Clear',
      dilution: 'Ready to use',
      rendement: 'Density: 0.85 ± 0.02 kg/dm³ at 25 °C',
      format: '18 L / 4 L / 0.75 L',
      application:
        'Specially designed for cellulose bases.\nFor cleaning painting tools such as brushes, spray guns and cups.\nClean, rinse and dry the tools.\nDo not leave them to soak.\nThis product is not a degreaser for parts.\nIt can be used to thin cellulose bases.',
    },
  },
  'acide-chlorhydrique': {
    nom: 'Hydrochloric acid',
    resume: 'Acid for cleaning and stripping mineral surfaces.',
    infos: {
      aspect: 'Clear, colourless liquid',
      dilution: 'Ready to use',
      rendement: 'Density: 1.16 ± 0.015',
      format: '1 L / 4 L / 18 L cans',
      preparation:
        'For application, make a solution of 100 mL in a 10 L bucket and spread it over the water.\nWhen preparing the solution, never pour water into the acid.',
      application:
        'Descaling\nHydrochloric acid is used as a 10 to 20% solution, depending on the quantity and type of deposits to remove.\nRinse thoroughly with clean water.\nLowering total alkalinity (TAC): about 180 mL of hydrochloric acid lowers the TAC by 1 °f (10 mg/L) for 10 m³ of water.\nFor application, make a 10% solution and spread it over the surface of the water.\nLowering pH: 100 mL of hydrochloric acid for 10 m³ lowers the pH by 0.2 to 0.3 units.',
    },
  },
  'peinture-a-tableau-glycero': {
    nom: 'Alkyd chalkboard paint',
    resume: 'Special alkyd resin paint for school chalkboards.',
    infos: {
      aspect: 'Anti-glare matt',
      dilution: 'White spirit',
      rendement: '6 to 7 m²/kg per coat depending on the surface',
      format: '1 kg / 500 g',
      support: 'Walls, Woodwork',
      sechage: 'Drying (25 °C, 80% RH): dry in 4 to 6 h minimum\nRecoatable: 24 h',
      preparation: 'Surfaces to be painted must be flat; sand them if they are not.\nClean the surfaces with a cloth.\nStir the product before use.',
      application:
        'Surfaces must be sound, clean, dry and free of grease.\nOn new wood, once the first coat is dry, sand lightly (120 to 180 grit) and dust again.\nOn previously painted surfaces: sand lightly (120 to 180 grit), then apply 2 coats.',
    },
    systeme: ['2 coats of P77 interior filler', '2 coats of chalkboard paint'],
  },
  'peinture-a-tableau-vinylique': {
    nom: 'Vinyl chalkboard paint',
    resume: 'Water-based matt paint for school chalkboards.',
  },
  'colle-carton': {
    nom: 'Cardboard glue',
    resume: 'One-component vinyl glue for cardboard and paper.',
  },
  'plakivoire-standard': {
    resume: 'Ivory-faced plasterboard for partitions, linings, service ducts and ceilings.',
    caracteristiques: [
      ['Type', 'Type A board, tapered edge (BA)'],
      ['Thickness', '12.5 mm'],
      ['Size', '1,200 × 2,400 mm'],
      ['Weight', '22 to 29 kg'],
      ['Facing', 'Ivory'],
    ],
  },
  'plakivoire-hydro': {
    resume: 'Green-faced, moisture-resistant plasterboard for bathrooms and kitchens.',
    caracteristiques: [
      ['Type', 'Type H board, tapered edge (BA)'],
      ['Thickness', '12.5 mm'],
      ['Size', '1,200 × 2,400 mm'],
      ['Facing', 'Green'],
    ],
  },
  'plakivoire-anti-feu': {
    nom: 'Plakivoire Fire-resistant BA13',
    resume: 'Pink-faced, reinforced plasterboard for rooms that require fire resistance.',
    caracteristiques: [
      ['Type', 'Type F board, tapered edge (BA)'],
      ['Thickness', '12.5 mm'],
      ['Size', '1,200 × 2,400 mm'],
      ['Facing', 'Pink'],
    ],
  },
  'platre-d-ivoire': {
    resume: 'Building plaster for interior coatings, filling and jointing.',
  },
  'platre-force': {
    resume: 'Extra-fine natural plaster for filling, setting fixings and casting mouldings.',
    caracteristiques: [
      ['Type', 'B1, extra fine'],
      ['Colour', 'White'],
      ['Mixing ratio', '70%'],
    ],
  },
  starcol: {
    resume: 'Standard cement-based adhesive, grey or white, for tiles up to 30 × 30 cm on walls and floors, indoors and outdoors.',
    caracteristiques: [
      ['Class', 'C1'],
      ['Tiles', 'Up to 30 × 30 cm'],
      ['Mixing', 'With water only, 3 to 4 min'],
      ['Colours', 'Grey, white (marble and stone)'],
    ],
  },
  isocol: {
    resume: 'Improved non-slump cement-based adhesive for tiles, marble and swimming pools.',
    caracteristiques: [
      ['Class', 'C2'],
      ['Uses', 'Walls, floors and swimming pools'],
    ],
  },
  'champion-colle': {
    nom: 'Champion tile adhesive',
    resume: 'Normal-setting, slip-resistant cement-based adhesive for walls and floors.',
  },
  crepi: {
    nom: 'Crépi render',
    resume: 'Ready-to-use rendering and bricklaying mortar for bricks, blocks and concrete, indoors and outdoors.',
    caracteristiques: [
      ['Composition', 'Cement, lime and 0/2.5 mineral filler'],
      ['Thickness', '10 to 25 mm per coat'],
      ['Application temperature', '+5 °C to +30 °C'],
      ['Reaction to fire', 'A1'],
    ],
  },
  'traitement-des-bois': {
    nom: 'Wood treatment',
    resume: 'Impregnation product that protects wood, with fungicide and anti-termite action.',
    infos: {
      aspect: 'Matt',
      dilution: 'Ready to use',
      rendement: '10 to 12 m² per litre per coat',
      format: '18 L / 4 L / 0.75 L',
      support: 'Woodwork',
      sechage: 'Drying at 25 °C: dust-dry in 30 min, hard in 2 h',
      preparation: PONCAGE_BOIS,
      application: 'Clean, dry surfaces\nTools: brush, sponge, pad\nProduct: ready to use',
    },
    systeme: ['2 coats of wood treatment', '2 coats of varnish of your choice'],
  },
  'acide-muriatique': {
    nom: 'Muriatic acid',
    resume:
      'Used in the plastics industry and for pH control. Muriatic acid dissolves lime and is mainly used to clean surfaces such as tiles, toilets and sanitary ware.',
    infos: {
      aspect: 'Liquid',
      dilution: 'Ready to use',
      rendement: 'Viscosity: N/A',
      format: '18 L, 4 L and 1 L cans',
      support: 'Walls',
      preparation: 'Muriatic acid is always diluted before use.\nThe standard dilution for most applications is one part acid to ten parts water (1:10).',
      application:
        'Using muriatic acid indoors is not recommended.\nAdequate ventilation is required.\nWear suitable protective clothing before use.\nKeep a neutralising agent and a reliable, constant water supply available at all times.\nMuriatic acid can be applied by brush or sprayer, depending on the circumstances.',
    },
  },
  'star-vinylique-mat': {
    nom: 'Star Vinyl Matt',
    resume: 'STAR is an acrylic binder blend which, once mixed with cement, is used to apply a levelling and finishing render.',
    infos: {
      aspect: 'Matt',
      dilution: 'With water',
      rendement: '0.3 to 0.5 kg/m² of mix per coat depending on the surface.',
      format: '30 kg',
      support: 'Interior, Exterior, Matt, Walls, Façades',
      sechage: 'Drying (25 °C, 80% RH):\nDry: 30 to 40 min\nRecoatable: 4 h',
      preparation: `${CONTROLE_MURS}\nApply a coat of primer.\n${PROTECTION}\n${MATER}`,
      application: 'Apply 2 or 3 coats\nMixing ratio:\nFirst coat: 1 kg of STAR for 400 g of cement\nSecond coat: 1 kg of STAR for 200 g of cement',
    },
    systeme: ['2 coats of filler', '1 coat of Fixoprim', '2 coats of Star paint'],
  },
  'tube-arrosage': {
    nom: 'Garden hose',
    resume:
      'SIPPEC garden hoses are recommended for crop irrigation. An anti-twist system stops them kinking under pressure. Extra strong, this yellow hose has several layers of PVC and withstands extreme temperatures from −15 °C to +60 °C.',
  },
  'casque-de-securite': {
    nom: 'Safety helmet',
    resume:
      'SIPPEC safety helmets protect the top of the wearer’s head against impacts from objects falling from a higher level (mainly on building sites or during handling), from knocks against installations or the ground when falling on the level or working at height, and from solid fragments or splashed liquids.',
  },
  'roto-cuve': {
    resume:
      'SIPPEC ROTO CUVE tanks are reliable, high-quality vertical polyethylene water tanks. Their colours are UV-stabilised, which blocks the effect of sunlight and inhibits the growth of micro-organisms, so there is no discolouration, rust, dirt, odour or algae.',
  },
  'gouttiere-pvc': {
    nom: 'PVC gutter',
    resume: 'The traditional gutter solution for small roofs, versatile and easy to fit.',
  },
  'roto-fs': {
    resume:
      'The SIPPEC ROTO FS septic tank collects and treats domestic wastewater: blackwater from toilets and greywater from kitchens and bathrooms. It pre-treats the wastewater, liquefying grease and holding back solids so they do not rise to the surface.',
  },
  'tube-irl-iro': {
    nom: 'IRL / IRO PVC conduit',
    resume: 'Rigid IRL/IRO PVC conduit for surface-mounted electrical wiring, or recessed wiring where needed.',
  },
  'colle-neoprene': {
    nom: 'Neoprene adhesive',
    resume: 'Fast-setting, multi-purpose adhesive.',
    infos: {
      aspect: 'Matt',
      dilution: 'Ready to use',
      rendement: 'Colour: yellow',
      format: '5 kg / 1 kg',
      support: 'Interior, Exterior, Matt, Woodwork, Cardboard, Paper & Textile',
      sechage: 'Drying: fast\nDrying time: 4 hours (at +20 °C)',
      preparation: ZONES_COLLAGE,
      application:
        'Materials must be clean, dry, dust-free, degreased and stored at room temperature\nJoints must be accurate to avoid thick glue lines\nFor assembling all wood species and wood panels\nFor finger-jointing solid wood\nFor interior joinery (furniture, cupboards, chairs, armchairs)\nFor cold and hot laminating on particleboard and MDF panels\nApply the adhesive to the surface in a thin, even layer',
    },
  },
  'goulotte-pvc': {
    nom: 'PVC trunking',
    resume:
      'Protects refrigeration circuits and their accessories, electrical cables and condensate lines from impacts, UV and bad weather outdoors, and covers exposed runs indoors.',
  },
  'tube-orange': {
    nom: 'Orange conduit',
    resume:
      'Made of polyethylene, the orange conduit resists acids, bases and salts well. It carries and protects rigid and flexible low-voltage electrical cables and all kinds of cable networks, and meets electrical insulation and mechanical strength requirements. It is used for installations recessed in buildings and for electrical cable networks.',
  },
}
