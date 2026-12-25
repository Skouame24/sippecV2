/* Traduction anglaise du catalogue, partie 1 : plasturgie, peintures murales, laques, façades, préparation des fonds */
import type { TraductionProduit } from '../traductions'

export const PREPARATION_MUR =
  'Depending on the type and condition of the surface, scrape, rub down or sand to remove any loose material.\nMake sure walls are dry and free of damp and mould.\nA coat of Fixoprim is nevertheless recommended.'
export const AVERTISSEMENT = 'This advice is for guidance only and cannot replace a specification suited to the type and condition of the surfaces to be painted.'
export const CONTROLE_MURS = 'Check the condition of walls and ceilings for damp, mould, holes and the state of the old paint.\nWash the walls to remove mould.'
export const PROTECTION = 'Lay a plastic sheet.\nTape skirting boards, window and door surrounds and woodwork.'
export const MATER = 'Old gloss or satin paints should be dulled by sanding or washing and rinsed with clean water.'
export const SUPPORTS_INT_EXT =
  'Exterior: can be applied to vertical masonry walls, concrete and hydraulic-binder renders.\nInterior: in properly ventilated rooms, on wood and derivatives, hydraulic-binder renders, plaster and derivatives, and any sound old paint.'

export const PARTIE1: Record<string, TraductionProduit> = {
  'pvc-u-pression': {
    nom: 'PVC-U pressure pipe',
    resume: 'Unplasticised PVC pipe for pressurised water networks and water intended for human consumption, from PN6 to PN25.',
    caracteristiques: [
      ['Material', 'PVC-U (unplasticised)'],
      ['Nominal pressures', 'PN6 to PN25'],
      ['Diameters', '20 to 400 mm'],
      ['Lengths', '5.8 m or 6 m, others on request'],
      ['Jointing', 'Solvent cement or Anger ring seal'],
      ['Food contact', 'Food grade certified by Eurofins, certificate of sanitary compliance on request'],
    ],
    usages: ['Drinking water distribution networks', 'Pressurised connections and installations', 'Conveying food-grade liquids'],
    tableau: {
      titre: 'Wall thickness (mm) by diameter and nominal pressure',
      colonnes: ['Diameter (mm)', 'PN6', 'PN8', 'PN10', 'PN12.5', 'PN16', 'PN20', 'PN25'],
      note: 'Up to 125 mm: solvent-cement jointing. From 140 to 400 mm: ring-seal or solvent-cement jointing.',
    },
  },
  pehd: {
    nom: 'PE100 HDPE pipe',
    resume: 'Semi-rigid black PE100 polyethylene pipe whose stripe colour shows its use: blue for drinking water, green for telecoms.',
    caracteristiques: [
      ['Material', 'High-density polyethylene PE100 (MRS 10 MPa)'],
      ['Straight lengths', '5.8 m, 6 m, 11.8 m, 12 m'],
      ['Coils', '50 m, 100 m, 300 m, 500 m'],
      ['Identification', 'Blue stripes: drinking water. Green stripes: telecoms. No stripe: irrigation'],
      ['Abrasion', 'Six times lower than steel'],
      ['Food contact', 'Food grade certified by Eurofins, certificate of sanitary compliance on request'],
    ],
    usages: ['Buried drinking water supply networks', 'Building service connections', 'Irrigation', 'Cable and optical fibre ducting (silicone-lined)'],
  },
  'tube-crepine-forage': {
    nom: 'PVC-U borehole casing and screen',
    resume: 'Blue plain casing and slotted screens, with male and female threads cut in the wall, for temporary or permanent casing of water boreholes.',
    caracteristiques: [
      ['Material', 'PVC-U, blue'],
      ['Jointing', 'Trapezoidal male / female thread'],
      ['Screen slots', '0.5 / 1 / 1.5 / 2 / 2.5 / 3 mm'],
      ['Depth', 'From 10 to 500 m'],
      ['Food contact', 'Food grade'],
    ],
    usages: ['Water boreholes for towns, villages, households and farmers', 'Groundwater lowering', 'Test drilling and environmental works'],
    tableau: { titre: 'Pipe range (mm)', colonnes: ['Outside diameter', 'Inside diameter', 'Standard wall', 'Reinforced wall'] },
  },
  'pvc-u-assainissement': {
    nom: 'PVC-U sewer pipe',
    resume: 'Light-grey 6 m pipe for wastewater networks, solvent-welded up to 160 mm and joined with an Anger ring seal above.',
    caracteristiques: [
      ['Material', 'PVC-U, light grey'],
      ['Length', '6 m, other lengths on request'],
      ['Jointing', 'Solvent cement (≤ 160 mm) or EPDM Anger ring seal (> 160 mm)'],
    ],
    usages: ['Buried sewer networks', 'Connection to concrete structures'],
  },
  'pvc-u-evacuation': {
    nom: 'PVC-U drainage pipe',
    resume: 'Lightweight pipe for wastewater, soil water and rainwater drainage, inside and outside buildings.',
    usages: ['Wastewater downpipes and stacks', 'Rainwater', 'Under-slab networks'],
  },
  'tubes-ppr': {
    nom: 'PPR pipe',
    resume: 'Green random polypropylene pipe, joined by heat fusion, for hot and cold domestic water and closed pressurised circuits.',
    caracteristiques: [
      ['Material', 'Random polypropylene (PP-R), green'],
      ['Length', '4 m'],
      ['Jointing', 'Heat fusion, plain ends'],
    ],
    usages: ['Hot and cold drinking water', 'Air conditioning and compressed air', 'Swimming pools and industrial installations'],
  },
  'pvc-u-telecom': {
    nom: 'PVC-U telecom duct',
    resume: 'Light-grey pre-socketed pipe that protects buried telecommunication networks, including in difficult ground.',
  },
  'gaine-annelee': {
    nom: 'ICTA corrugated conduit',
    resume: 'Insulating, bendable corrugated conduit that protects electrical cables embedded in walls or slabs, or buried.',
  },
  'grillage-avertisseur': {
    nom: 'Warning mesh',
    resume: 'Polypropylene mesh laid above buried pipes to mark them and keep them from being torn out.',
  },
  lambris: {
    nom: 'PVC-U cladding panels',
    resume: '5.8 m hollow-core panels for ceilings, roof overhangs and wet rooms, in fourteen colours.',
    caracteristiques: [
      ['Length', '5.8 m'],
      ['Packaging', '10 panels per pack, i.e. 11.3 m²'],
      ['Service temperature', 'From −20 °C to +60 °C'],
    ],
  },
  'royal-vinylique-mat': {
    nom: 'Royal Vinyl Matt',
    resume: 'Deep matt paint made with acrylic copolymers, for interior and exterior use.',
    caracteristiques: [
      ['Finish', 'Deep matt'],
      ['Coverage', '6 to 8 m²/kg per coat'],
      ['Colours', 'White in stock, SIPPEC colour chart on the tinting machine'],
      ['Use', 'Interior and exterior'],
    ],
    infos: {
      aspect: 'Textured matt',
      dilution: 'With water',
      rendement:
        'In the can: smooth, creamy liquid\nDry film: textured matt\nDensity*: 1.50 ± 0.05 kg/l\nSolids content**: 50 ± 2% by weight\nSpecular gloss at 85°: < 3%\nCoverage: 6 to 8 m²/kg per coat depending on the surface and the application method.\nRecoatable: 4 h\nStorage: 2 years in a full, closed container, protected from frost and high heat\nColours: recommended in pastel shades only',
      format: '30 kg / 15 kg / 5 kg',
      support: 'Interior, Matt, Walls',
      sechage: 'Drying (25 °C, 80% RH): dry in 50 min',
      preparation: `${PREPARATION_MUR}\n${AVERTISSEMENT}`,
      application:
        'Thinning: with water\nTools: brush or roller\nThinning rate: 15 to 20% for the first coat, 15 to 20% for the second coat\nApplication: 2 coats of Royal Vinyl\nSurfaces: new surfaces, plaster and derivatives, wood joinery and derivatives, hydraulic-binder renders and smoothing coats',
    },
    systeme: ['1 coat of Fixoprim', '2 coats of P77 Int filler', '2 coats of Royal Vinyl Matt'],
  },
  'royal-vinylique-satine': {
    nom: 'Royal Vinyl Satin',
    resume: 'Washable satin paint made with acrylic copolymers, highly weather-resistant.',
    caracteristiques: [
      ['Finish', 'Semi-smooth satin'],
      ['Coverage', '8 to 10 m²/kg in two coats'],
      ['Drying time', '60 min at 25 °C, recoatable after 4 h'],
      ['Thinning', 'With water, 20% maximum'],
      ['Packaging', '25 kg and 5 kg'],
      ['Shelf life', '2 years in the original container'],
    ],
    infos: {
      aspect: 'Satin',
      dilution: 'Ready to use',
      rendement: 'Time between coats: 4 to 8 hours.\nCoverage: 8 to 10 m²/kg in 2 coats depending on the surface',
      format: 'Plastic bucket: 30 kg',
      support: 'Interior, Exterior, Woodwork',
      sechage: 'Dry after 60 min',
      preparation:
        'New work: the product is designed to be applied on the surfaces listed in the properties, following our application process.\nMaintenance: remove loose material by scraping, brushing or sanding. On old gloss paints, wash with a strong alkaline detergent to break the gloss, then rinse thoroughly with water.',
      application: SUPPORTS_INT_EXT,
    },
    systeme: ['1 coat of Fixoprim', '2 coats of P77 Int filler', '2 coats of satin paint'],
  },
  'royal-vinylique-veloute': {
    nom: 'Royal Vinyl Velvet',
    resume: 'Velvet-finish paint made with acrylic copolymers for interior and exterior walls.',
    caracteristiques: [['Coverage', '7 to 9 m²/kg per coat']],
    infos: {
      aspect: 'Velvet matt',
      dilution: '10 to 15%',
      rendement: '7 to 9 m²/kg per coat depending on the surface and the application method',
      format: 'Plastic bucket: 25 kg',
      support: 'Walls, Façades',
      sechage: 'Dry: 60 to 90 min\nRecoatable: 6 h',
      preparation: SUPPORTS_INT_EXT,
      application: `${CONTROLE_MURS}\nApply a coat of primer.\n${PROTECTION}\n${MATER}`,
    },
    systeme: ['1 coat of Fixoprim', '2 coats of P77 Int filler', '2 coats of velvet paint'],
  },
  'royal-mat-int-ext': {
    nom: 'Royal Matt Interior and Exterior',
    resume: 'Royal matt paint for decorating interior walls and façades.',
    infos: {
      aspect: 'Dry film: textured matt',
      dilution: '15 to 20% for the first coat, 15 to 20% for the second coat',
      rendement:
        'In the can: smooth, creamy liquid\nDry film: textured matt\nDensity*: 1.72 ± 0.05 kg/l\nSolids content**: 50 ± 2% by weight\nSpecular gloss at 85°: < 3%\nCoverage: 6 to 8 m²/kg per coat depending on the surface and the application method.\nDrying (25 °C, 80% RH): dry in 30 to 40 min\nRecoatable: 4 h\nStorage: 2 years in a full, closed container, protected from frost and high heat\nColours: recommended in pastel and deep shades',
      support: 'Exterior, Matt, Walls, Façades',
      preparation: `${PREPARATION_MUR}\n${AVERTISSEMENT}`,
      application: '',
    },
  },
  'champion-vinylique-interieur': {
    nom: 'Champion Vinyl Interior',
    resume: 'Matt paint made with acrylic copolymers for everyday interior work.',
    caracteristiques: [['Coverage', '4 to 6 m²/kg per coat']],
    infos: {
      aspect: 'Textured matt',
      dilution: 'With water',
      rendement: 'Coverage: 4 to 6 m²/kg per coat depending on the surface and the application method.',
      format: '5 kg / 15 kg / 30 kg',
      support: 'Interior',
      sechage: 'Drying (25 °C, 80% RH)\nDry: 30 to 40 min\nRecoatable: 4 h',
      preparation: PREPARATION_MUR,
      application: 'Thinning: with water\nTools: brush or roller\nFirst coat: thin by 10 to 20%\nSecond coat: thin by 10 to 20%',
    },
    systeme: ['1 coat of Fixoprim', '2 coats of filler paste', '2 coats of Champion Vinyl'],
  },
  'champion-vinylique-exterieur': {
    nom: 'Champion Vinyl Exterior',
    resume: 'High-build, high-opacity matt paint for façades and everyday exterior work.',
    caracteristiques: [['Coverage', '4 to 6 m²/kg per coat']],
    infos: {
      aspect: 'Matt',
      support: 'Exterior, Matt, Walls',
      preparation: `${PREPARATION_MUR}\n${AVERTISSEMENT}`,
      application: 'Recommended for new walls and for exterior renovation work.',
    },
  },
  'prince-vinylique': {
    nom: 'Prince Vinyl',
    resume: 'Matt interior paint, easy to apply and quick-drying.',
    caracteristiques: [['Coverage', '6 m²/kg per coat']],
    infos: {
      aspect: 'Matt',
      dilution: 'With water',
      rendement: 'Coverage: 3 to 5 m²/kg per coat depending on the surface and the application method.',
      format: '30 kg',
      support: 'Interior, Matt, Walls',
      sechage: 'Drying (25 °C, 80% RH): dry in 30 to 40 min\nRecoatable: 4 h',
      preparation: `${CONTROLE_MURS}\nApply a coat of primer.\n${PROTECTION}`,
      application: `${MATER}\n${AVERTISSEMENT}`,
    },
  },
  'royal-glycero-brillant': {
    nom: 'Royal Alkyd Gloss',
    resume: 'Smooth-finish alkyd resin enamel for walls, wood and metal.',
    caracteristiques: [
      ['Coverage', '8 to 10 m²/kg per coat'],
      ['Packaging', '20 kg'],
    ],
    infos: {
      aspect: 'Smooth gloss',
      dilution: 'White spirit',
      rendement: 'Coverage: 8 to 10 m²/kg per coat depending on the surface and the application method.',
      format: '20 kg / 10 kg / 4 kg / 1 kg',
      support: 'Interior',
      sechage: 'Drying (25 °C, 80% RH):\nDry: 5 to 6 h\nRecoatable: 24 h',
      preparation: `${CONTROLE_MURS}\nSand or scrape the old paint.\nFill holes with SIPPEC filler mixed with plaster.\n${PROTECTION}`,
      application:
        'Thin with white spirit\nTools: brush or roller\nBrush or roller: thin by 10 to 15%\nSpray gun: thin by 20%\nApplication: 2 coats of Royal Alkyd\nSurfaces: new surfaces, plaster and derivatives, wood joinery and derivatives, hydraulic-binder renders and smoothing coats, ferrous metals coated with a SIPPEC anti-rust primer',
    },
    systeme: ['2 coats of P77 Int filler', '1 coat of Fixoprim', '2 coats of Royal Alkyd Gloss'],
  },
  'royal-glycero-mat': {
    nom: 'Royal Alkyd Matt',
    resume: 'High-opacity, high-build matt finishing paint made with alkyd resins.',
    caracteristiques: [['Coverage', '8 to 10 m²/kg per coat']],
    infos: {
      aspect: 'Matt',
      dilution: '10 to 15% (brush, roller); 20 to 25% (spray gun)',
      rendement:
        'In the can: slightly gelled paint\nDry film: matt\nDensity*: 1.72 ± 0.05 kg/l\nSolids content**: 75 ± 2% by weight\nSpecular gloss at 60°: matt\nCoverage: 8 to 10 m²/kg per coat depending on the surface and the application method.\nDrying (25 °C, 80% RH): dry in 2 to 3 h\nRecoatable: 24 h',
      format: '25 kg',
      support: 'Interior, Exterior, Matt, Walls, Façades, Woodwork, Metal',
      preparation: 'On surfaces being renovated, remove loose material by stripping, scraping, brushing or sanding.',
      application: `${CONTROLE_MURS}\nApply a coat of primer.\n${PROTECTION}\n${MATER}`,
    },
  },
  'champion-glycero-brillant': {
    nom: 'Champion Alkyd Gloss',
    resume: 'Economical smooth-finish enamel for everyday work.',
    caracteristiques: [['Coverage', '6 to 8 m²/kg per coat']],
    infos: {
      aspect: 'Gloss',
      dilution: 'White spirit',
      rendement: 'Coverage: 6 to 8 m²/kg per coat depending on the surface and the application method',
      format: '20 kg / 10 kg / 4 kg / 1 kg',
      support: 'Interior',
      sechage: 'Drying at 20 °C\nDry: 6 to 8 h\nRecoatable: 24 h minimum',
      preparation: `${CONTROLE_MURS}\nSand or scrape the old paint.\nFill holes with SIPPEC filler mixed with plaster.\n${PROTECTION}`,
      application:
        'Thinning: with white spirit\nTools: brush or roller\nBrush or roller: thin by 5 to 10%\nSpray gun: thin by 20%\nApplication: 2 coats of Champion Alkyd\nSurfaces: new surfaces, plaster and derivatives, wood joinery and derivatives, hydraulic-binder renders and smoothing coats, ferrous metals coated with a SIPPEC anti-rust primer.',
    },
    systeme: ['2 coats of P77 Int filler', '1 coat of Fixoprim', '2 coats of Champion Alkyd Gloss'],
  },
  'prince-glycero-brillant': {
    nom: 'Prince Alkyd Gloss',
    resume: 'Smooth gloss finishing enamel made with alkyd resins.',
    caracteristiques: [['Coverage', '8 to 10 m²/kg per coat']],
  },
  'email-laque-brillant': {
    nom: 'Gloss enamel lacquer',
    resume: 'High-build gloss decorative paint made with alkyd resins.',
    caracteristiques: [['Coverage', '5 to 7 m²/kg per coat']],
    infos: {
      aspect: 'Gloss',
      dilution: 'White spirit',
      rendement: 'Coverage: 5 to 7 m²/kg per coat depending on the surface and the application method.',
      format: '200 g',
      support: 'Gloss, Metal',
      sechage: 'Drying (25 °C, 80% RH):\nDry: 6 to 8 h\nRecoatable: 24 h',
      preparation: `${CONTROLE_MURS}\nFill holes with SIPPEC filler.\n${PROTECTION}`,
      application: `${CONTROLE_MURS}\nFill holes with SIPPEC filler.\n${PROTECTION}`,
    },
  },
  graffiato: {
    nom: 'Graffiato',
    resume: 'Thick textured coating that decorates and protects new or renovated façades, applied with a float.',
    caracteristiques: [
      ['Finish', 'Matt, sand-textured or ribbed'],
      ['Coverage', '2.5 to 3.5 kg/m² in one coat'],
      ['Colours', 'Graffiato colour chart, others to order'],
      ['Application', 'Stainless steel float, then plastic float'],
    ],
    infos: {
      aspect: 'Matt, textured, sand-ribbed finish.',
      dilution: 'Ready to use; add a little water if needed to adjust the consistency.',
      rendement:
        'Dry film: matt, textured, sand-ribbed finish\nIn the can: thick paste\nCoverage: 2.5 to 3.5 kg/m² depending on the surface and the grain size (fine, medium, coarse)\nDensity: 1.76 ± 0.03\nRecoatable: 12 to 24 hours.\nThe coating reaches its full properties after 3 to 4 weeks.\nPackaging: 30 kg, original colour.',
      support: 'Exterior, Matt, Walls, Façades',
      sechage: 'About 5 to 6 hours. Varies with the weather: longer in cold, damp conditions.',
      preparation:
        'Interior and exterior: plaster and derivatives, masonry, concrete, cement render, with or without sound old paint, fair-faced reinforced concrete, precast concrete panels, fibre cement.\nApply between +5 °C and +40 °C, with relative humidity of 80% maximum. Surfaces must not be frozen or damp.\nA prior survey is needed to decide on the preparation.',
      application:
        'Apply GRAFFIATO with a steel trowel in a single, even, continuous coat, then float with a stainless steel smoother and remove the excess.\nAbout 5 minutes later, before it dries, texture it with a plastic float, moving vertically, horizontally or in circles, to obtain the effect you want.\nNote: the information above is based on our current technical knowledge and experience.',
    },
  },
  granipro: { nom: 'Granipro', resume: 'Decorative façade coating from the SIPPEC range.' },
  marmorex: { nom: 'Marmorex', resume: 'Thick decorative plastic coating made with acrylic copolymers, for façades.' },
  aquaflex: {
    nom: 'Aquaflex',
    resume: 'Semi-thick, high-build velvet-finish coating that hides crazing and lets the surface breathe.',
    caracteristiques: [['Coverage', '1 to 1.5 m²/kg per coat']],
  },
  isoplast: {
    nom: 'Isoplast',
    resume: 'High-build waterproofing coating for walls and flat roofs.',
    caracteristiques: [['Coverage', 'Walls: 8 m²/kg per coat']],
    infos: {
      aspect: 'Velvet',
      dilution: 'Ready to use',
      rendement: 'Coverage:\nWalls: 8 m²/kg per coat\nFloors: 1 to 1.5 kg/m² in two or three coats, depending on the surface and the membrane thickness required',
      format: '25 kg',
      support: 'Interior, Exterior',
      sechage: 'Dry: 60 to 90 min\nRecoatable: 6 h',
      preparation:
        'Check that the surface is sound, dry and free of mould or other contaminants.\nBefore application, clean the surface thoroughly and remove all dust and loose aggregate.\nOn flat surfaces with micro-cracks, dilute Isoplast with 40% water and brush it in until the surface is fully saturated.',
      application:
        'Avoid working in very hot weather or on surfaces in direct sun, so the membrane has time to dry and keeps its elasticity.\nDo not apply in rain; make sure the weather is suitable.\nUse a brush for upstands and corners the roller cannot reach.\nOn old or previously painted surfaces, sand, dust off and wash with clean water.',
    },
    systeme: ['1 cross coat diluted 50%', '1 cross coat diluted 25%', '1 undiluted cross coat'],
  },
  fixoprim: {
    resume: 'Pigmented acrylic primer to apply before any vinyl paint.',
    infos: {
      aspect: 'Smooth matt',
      dilution: '20 to 25%',
      rendement: '6 to 8 m²/kg per coat depending on the surface and the application method.',
      format: 'Plastic bucket: 30 kg',
      support: 'Interior, Exterior',
      sechage: 'Drying at 20 °C\nDry: 1 hour\nRecoatable: 4 hours',
      preparation: `Make sure surfaces are dry, clean and well rubbed down.\nFor renovation work, remove loose material by scraping, brushing or sanding, then dust the surface.\n${AVERTISSEMENT}`,
      application: 'Priming and sealing undercoat for absorbent and powdery surfaces, before a water-based or alkyd finishing paint:\nPlaster and derivatives\nConcrete',
    },
    systeme: ['1 coat of Fixoprim', '2 coats of paint'],
  },
  'enduit-pate-77': {
    nom: 'P77 filler paste',
    resume: 'Fine acrylic copolymer smoothing filler for a smooth finish.',
    caracteristiques: [['Coverage', '0.35 to 0.5 kg/m² per pass']],
    infos: {
      aspect: 'Matt',
      dilution: 'Ready to use',
      rendement: '0.35 to 0.5 kg/m² per coat depending on the surface.',
      support: 'Interior, Matt, Walls',
      sechage: 'Drying at 20 °C\nDry: 30 to 40 min\nRecoatable: 4 h minimum',
      preparation: `${CONTROLE_MURS}\n${PROTECTION}\n${MATER}\nFor renovation work, a coat of Fixoprim is recommended before applying the filler.`,
      application:
        'Ready to use, or thin with water\nTools: filling knives\nApplication: 2 thin, successive coats of P77 filler paste; once dry, sand with very fine abrasive paper for a perfectly smooth finish\nSurfaces: new surfaces, wood and derivatives, plaster and derivatives, plasterboard, all sanded and dusted beforehand\nFiller residue comes off by rubbing once dry; no water is needed',
    },
    systeme: ['1 coat of Fixoprim', '2 coats of filler paste', '2 coats of vinyl paint'],
  },
  'enduit-pate-76': {
    nom: 'P76 filler paste',
    resume: 'Extra-fine white acrylic copolymer smoothing filler.',
    caracteristiques: [['Coverage', '0.35 to 0.5 kg/m² per pass']],
    infos: {
      aspect: 'Matt',
      dilution: 'Ready to use',
      rendement: '0.35 to 0.5 kg/m² per coat depending on the surface and the application method',
      format: '30 kg',
      support: 'Exterior, Matt, Walls, Façades',
      sechage: 'Dry: 30 to 40 min\nRecoatable: 4 h',
      preparation: `${CONTROLE_MURS}\n${PROTECTION}\n${MATER}\nFor renovation work, a coat of Fixoprim is recommended before applying the filler.`,
      application: AVERTISSEMENT,
    },
  },
  'star-enduit-ciment': {
    nom: 'Star cement filler',
    resume: 'Acrylic matt paint mixed with cement for raw surfaces.',
    caracteristiques: [['Coverage', '0.3 to 0.5 kg/m² of mix per coat']],
  },
  'anti-rouille-primaire': {
    nom: 'Anti-rust primer',
    resume: 'Alkyd resin anti-rust primer for steel, recoatable with any enamel.',
    caracteristiques: [['Coverage', '6 to 7 m²/kg per coat']],
    infos: {
      aspect: 'Satin',
      dilution: 'White spirit',
      rendement: 'Coverage: 6 to 7 m²/kg per coat depending on the surface',
      format: '1 kg / 4 kg / 20 kg',
      support: 'Matt, Metal',
      sechage: 'Drying (25 °C, 80% RH): dry in 4 to 6 h\nRecoatable: 24 h',
      preparation:
        'On bare metal, descaling may be needed, followed by dusting and degreasing.\nIf the surface is already coated, first remove loose material by brushing, sanding and/or stripping (sandblasting if needed).',
      application:
        'Surfaces must be sound, clean and degreased\nTools: brush, roller, spray gun\nAnti-rust paint is applied in a thick coat, whatever its type.\nSolvent-based, it is applied by brush or with a 5 mm enamel roller in cross passes.\nLet it dry and apply a second coat when working outdoors.',
    },
  },
}
