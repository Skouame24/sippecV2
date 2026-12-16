import { univers, produits, poids } from './catalogue'
import { localiser } from './traductions'
import { tr, type Locale } from '@/i18n/config'
import type { FicheLigne } from '@/components/site/RechercheFiches'

export function fichesPourRecherche(lang: Locale): FicheLigne[] {
  const nomUnivers = Object.fromEntries(univers.map((u) => [u.id, tr(u.nom, lang)]))
  return produits.map((p) => {
    const l = localiser(p, lang)
    return {
      slug: p.slug,
      nom: l.nom,
      univers: nomUnivers[p.univers],
      universId: p.univers,
      famille: l.famille,
      poids: poids(p.fiche.octets),
      disponible: p.fiche.disponible,
    }
  })
}
