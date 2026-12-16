/*
  Le catalogue feuilletable (accueil et page Documents) : couverture, puis des pages produit
  aux données réelles des fiches techniques. Aucune page n'est inventée : on n'y met que ce que la fiche dit.
*/
import { produits, imageProduit } from './catalogue'
import type { Locale } from '@/i18n/config'
import type { PageLivre } from '@/components/da/Brochure'

export function feuillesBrochure(lang: Locale): [PageLivre, PageLivre][] {
  const p = (slug: string) => produits.find((x) => x.slug === slug)
  const royal = p('royal-vinylique-mat')
  const pvc = p('pvc-u-pression')
  return [
    [
      {
        type: 'couverture',
        haut: 'SIPPEC   YOPOUGON   CÔTE D’IVOIRE',
        titre: lang === 'fr' ? 'Plasturgie, peinture, finition.' : 'Pipes, paint, finishing.',
        bas: lang === 'fr' ? 'CATALOGUE PRODUITS' : 'PRODUCT CATALOGUE',
      },
      {
        type: 'produit',
        titre: 'Royal Vinylique Mat',
        image: royal && imageProduit(royal),
        donnees:
          lang === 'fr'
            ? [
                ['Aspect', 'Mat profond'],
                ['Rendement', '6 à 8 m²/kg par couche'],
                ['Formats', '30, 15 et 5 kg'],
                ['Sec', '50 min'],
              ]
            : [
                ['Finish', 'Deep matt'],
                ['Coverage', '6 to 8 m²/kg per coat'],
                ['Sizes', '30, 15 and 5 kg'],
                ['Dry', '50 min'],
              ],
      },
    ],
    [
      {
        type: 'produit',
        titre: lang === 'fr' ? 'Tubes PVC-U pression' : 'PVC-U pressure pipes',
        image: pvc && imageProduit(pvc),
        cadrage: 'cover',
        donnees:
          lang === 'fr'
            ? [
                ['Classes', 'PN6 à PN25'],
                ['Norme', 'ISO 1452-2:2009'],
                ['Barres', '5,8 m ou 6 m'],
                ['Diamètres', '20 à 400 mm'],
              ]
            : [
                ['Classes', 'PN6 to PN25'],
                ['Standard', 'ISO 1452-2:2009'],
                ['Lengths', '5.8 m or 6 m'],
                ['Diameters', '20 to 400 mm'],
              ],
      },
      {
        type: 'faces',
        titre: 'Plakivoire',
        faces: ['#E6E1D1', '#A3C2A8', '#E4AEA9'],
        donnees:
          lang === 'fr'
            ? [
                ['Faces', 'Ivoire, vert Hydro, rose Anti-feu'],
                ['Format', '1 200 × 2 400 mm'],
                ['Épaisseur', '12,5 mm'],
                ['Norme', 'EN 520'],
              ]
            : [
                ['Faces', 'Ivory, green Hydro, pink Fire'],
                ['Size', '1,200 × 2,400 mm'],
                ['Thickness', '12.5 mm'],
                ['Standard', 'EN 520'],
              ],
      },
    ],
  ]
}
