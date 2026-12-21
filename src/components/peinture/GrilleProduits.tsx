import Link from 'next/link'
import type { CartePeinture } from '@/lib/peinture'

/**
  Grille de cartes du catalogue général, rendue côté serveur (les filtres passent par l'adresse).
  Même carte que la gamme des pages métier : grand visuel sur fond gris clair, étiquettes, chiffre à retenir, fiche PDF.
*/
export default function GrilleProduits({
  cartes,
  t,
}: {
  cartes: (CartePeinture & { libelle: string; etape?: string; numero?: number })[]
  t: { fiche: string }
}) {
  return (
    <ul className="gamme-peinture__grille grille-produits">
      {cartes.map((c, k) => (
        <li key={c.slug} className={c.etape ? 'grille-produits__pas' : undefined} data-revele="" style={{ ['--i' as string]: k % 3 }}>
          {c.etape && (
            <p className="grille-produits__etape">
              {c.numero !== undefined && <b>{String(c.numero).padStart(2, '0')}</b>}
              {c.etape}
            </p>
          )}
          <article className="carte-peinture">
            <div className="carte-peinture__image">
              {c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt="" loading={k < 6 ? 'eager' : 'lazy'} decoding="async" />
              ) : (
                <span className="carte-peinture__repli" aria-hidden="true">
                  <small>SIPPEC</small>
                  {c.nom}
                </span>
              )}
            </div>
            <div className="carte-peinture__corps">
              {c.etiquettes.length > 0 && (
                <ul className="carte-peinture__etiquettes">
                  {c.etiquettes.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              )}
              <h3>
                <Link href={c.href}>{c.nom}</Link>
              </h3>
              <p className="carte-peinture__resume">{c.resume}</p>
              <div className="carte-peinture__pied">
                {c.rendement ? (
                  <span>
                    <small>{c.libelle}</small>
                    {c.rendement}
                  </span>
                ) : (
                  <span />
                )}
                {c.fiche && (
                  <a href={c.fiche} download className="carte-peinture__pdf">
                    {t.fiche}
                  </a>
                )}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}
