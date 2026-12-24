/*
  Le mur éclaté (signature 3) : du parpaing à la peinture, chaque couche est un produit SIPPEC.
  Partagé par l'accueil et la page Finition. Dosages repris des fiches techniques (cotes.ts).
*/
import { chemin, type Locale } from '@/i18n/config'
import type { Couche } from '@/components/da/MurEclate'

export const MUR = {
  titre: {
    fr: 'Du parpaing à la peinture, un seul fabricant.',
    en: 'From block wall to paint, one manufacturer.',
  },
  intro: {
    fr: 'Un mur fini, c’est quatre produits SIPPEC posés dans l’ordre. Écartez les couches pour les voir, survolez-en une pour la soulever.',
    en: 'A finished wall is four SIPPEC products applied in order. Spread the layers to see them, hover over one to lift it.',
  },
  label: {
    fr: 'Mur éclaté en 3D : parpaing, Crépi, Fixoprim, Enduit pâte P77 et Royal Vinylique Mat, couche par couche.',
    en: 'Exploded 3D wall: concrete block, Crépi, Fixoprim, P77 filler paste and Royal Vinyl Matt, layer by layer.',
  },
  ecart: { fr: 'Écarter les couches', en: 'Spread the layers' },
}

export function couchesMur(lang: Locale): Couche[] {
  const fr = lang === 'fr'
  const href = (slug: string) => chemin(lang, `/produits/${slug}`)
  return [
    {
      nom: fr ? 'Parpaing' : 'Concrete block',
      texte: fr ? 'Le support, maçonné sur le chantier.' : 'The substrate, laid on site.',
    },
    {
      nom: 'Crépi',
      texte: fr ? 'Mortier de crépissage, 10 à 25 mm par couche.' : 'Rendering mortar, 10 to 25 mm per coat.',
      href: href('crepi'),
    },
    {
      nom: 'Fixoprim',
      texte: fr ? 'Impression du support, une couche diluée avant l’enduit, 6 à 8 m²/kg.' : 'Surface primer, one thinned coat before the filler, 6 to 8 m²/kg.',
      href: href('fixoprim'),
    },
    {
      nom: fr ? 'Enduit pâte P77' : 'P77 filler paste',
      texte: fr ? 'Enduit de lissage, deux couches de 0,35 à 0,5 kg/m², puis ponçage.' : 'Smoothing filler, two coats of 0.35 to 0.5 kg/m², then sanding.',
      href: href('enduit-pate-77'),
    },
    {
      nom: 'Royal Vinylique Mat',
      texte: fr ? 'Finition mat profond, 6 à 8 m²/kg par couche.' : 'Deep matt finish, 6 to 8 m²/kg per coat.',
      href: href('royal-vinylique-mat'),
    },
  ]
}
