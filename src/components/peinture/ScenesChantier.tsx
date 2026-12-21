import Link from 'next/link'
import { chemin, tr, type Locale } from '@/i18n/config'
import { produits, type UniversId } from '@/content/catalogue'
import { localiser } from '@/content/traductions'
import { SCENES } from '@/content/scenes'

/*
  Galerie « Sur le chantier » d'une page métier : mosaïque éditoriale sur fond blanc.
  Chaque scène montre les produits en situation et renvoie à leurs fiches.
*/
export default function ScenesChantier({ univers, lang, rail }: { univers: UniversId; lang: Locale; rail: string }) {
  const g = SCENES[univers]
  const id = `titre-chantier-${univers}`
  return (
    <section className="chantier" aria-labelledby={id} data-rail={rail} data-ton="clair" data-scene="" data-u={univers}>
      <div className="conteneur">
        <header className="chantier__tete">
          <p className="chantier__sur" data-revele="">
            {tr(g.sur, lang)}
          </p>
          <h2 id={id} data-revele="" style={{ ['--i' as string]: 1 }}>
            {tr(g.titre, lang)}
          </h2>
          <p className="chantier__texte" data-revele="" style={{ ['--i' as string]: 2 }}>
            {tr(g.texte, lang)}
          </p>
        </header>
        <ul className="chantier__grille">
          {g.scenes.map((s, i) => {
            const liens = s.produits
              .map((slug) => produits.find((p) => p.slug === slug))
              .filter((p) => p !== undefined)
              .map((p) => ({ href: chemin(lang, `/produits/${p.slug}`), nom: localiser(p, lang).nom }))
            const principal = s.lien ? chemin(lang, s.lien.href) : liens[0]?.href
            const titre = tr(s.titre, lang)
            return (
              <li key={s.src + i} className="chantier__tuile" data-format={s.format} data-revele="" style={{ ['--i' as string]: i % 3 }}>
                <figure>
                  {principal ? (
                    <Link href={principal} className="chantier__cadre" tabIndex={-1} aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: s.cadrage }} />
                    </Link>
                  ) : (
                    <div className="chantier__cadre">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: s.cadrage }} />
                    </div>
                  )}
                  <figcaption>
                    <span className="chantier__titre">{titre}</span>
                    <span className="chantier__liens">
                      {s.lien ? (
                        <Link href={chemin(lang, s.lien.href)} className="cible">
                          {tr(s.lien.libelle, lang)} <span aria-hidden="true">›</span>
                        </Link>
                      ) : (
                        liens.map((l) => (
                          <Link key={l.href} href={l.href} className="cible">
                            {l.nom}
                          </Link>
                        ))
                      )}
                    </span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
