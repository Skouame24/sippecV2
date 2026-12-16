import Link from 'next/link'
import type { produits } from '@/content/catalogue'
import { cotesDe } from '@/content/cotes'
import { localiser } from '@/content/traductions'
import type { Locale } from '@/i18n/config'
import { carte, TEXTES_TROUVER } from '@/lib/vues'

type P = (typeof produits)[number]

/**
  Index de produits : une ligne par produit (vignette, nom, famille ou résumé, première cote de la fiche, lien PDF).
  Remplace la grille de cartes. Pages métier, catalogue, solutions, fiche produit, outils.
*/
export default function ListeProduits({ liste, lang, famille = true }: { liste: P[]; lang: Locale; famille?: boolean }) {
  const t = TEXTES_TROUVER[lang]
  return (
    <ul className="liste-produits">
      {liste.map((p) => {
        const c = carte(p, lang)
        const l = localiser(p, lang)
        const cote = cotesDe(p, lang, l.caracteristiques)[0]
        return (
          <li key={p.slug}>
            <span className="vignette" aria-hidden="true">
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt="" loading="lazy" decoding="async" />
              )}
            </span>
            <Link href={c.href} className="nom">
              {c.nom}
            </Link>
            <span className="desc">{famille ? c.famille : c.resume}</span>
            {cote && (
              <span className="val">
                {cote[0]}
                <small>{cote[1]}</small>
              </span>
            )}
            {c.fiche && (
              <a href={c.fiche} className="pdf" download>
                {t.fiche}
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}
