import { chemin, tr, type Locale } from '@/i18n/config'
import { produits, imageProduit, mini, type UniversId } from '@/content/catalogue'
import { localiser } from '@/content/traductions'
import { SCENES } from '@/content/scenes'
import ChapitresChantier, { type ChapitreAffiche } from './ChapitresChantier'

/*
  « Sur le chantier » d'une page métier : les ouvrages dans l'ordre d'un chantier.
  Chaque chapitre montre le besoin, ses photos, puis les produits SIPPEC à utiliser (pot ou sac, usage, fiche).
*/
export default function ScenesChantier({ univers, lang, rail }: { univers: UniversId; lang: Locale; rail: string }) {
  const g = SCENES[univers]
  const chapitres: ChapitreAffiche[] = g.chapitres.map((c) => ({
    id: c.id,
    titre: tr(c.titre, lang),
    texte: tr(c.texte, lang),
    scenes: c.scenes.map((s) => ({ src: s.src, titre: tr(s.titre, lang), cadrage: s.cadrage })),
    produits: c.produits
      .map((slug) => produits.find((p) => p.slug === slug))
      .filter((p) => p !== undefined)
      .map((p) => {
        const l = localiser(p, lang)
        return { href: chemin(lang, `/produits/${p.slug}`), nom: l.nom, usage: l.resume, image: mini(imageProduit(p)) ?? '' }
      }),
    lien: c.lien ? { href: chemin(lang, c.lien.href), libelle: tr(c.lien.libelle, lang) } : undefined,
  }))

  return (
    <ChapitresChantier
      univers={univers}
      rail={rail}
      sur={tr(g.sur, lang)}
      titre={tr(g.titre, lang)}
      texte={tr(g.texte, lang)}
      chapitres={chapitres}
      t={
        lang === 'fr'
          ? { ouvrages: 'Les ouvrages', produits: 'Les produits à utiliser', fiche: 'Voir la fiche', suivant: 'Ouvrage suivant', photo: 'Photo', sur: 'sur' }
          : { ouvrages: 'The jobs', produits: 'Products to use', fiche: 'View the sheet', suivant: 'Next job', photo: 'Photo', sur: 'of' }
      }
    />
  )
}
