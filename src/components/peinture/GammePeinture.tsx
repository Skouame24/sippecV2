'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import type { CartePeinture } from '@/lib/peinture'
import type { Aspect, Lieu } from '@/content/peintures'

type Rayon = { id: string; nom: string; image: string }

export type TextesGamme = {
  rayons: string
  tous: string
  ou: string
  partout: string
  interieur: string
  exterieur: string
  aspect: string
  aspects: Record<Aspect, string>
  produit: string
  produits: string
  aucun: string
  effacer: string
  fiche: string
  rendement: string
  plus: string
}

/** Cartes visibles avant « voir plus » : une rangée de plus à chaque clic sur grand écran */
const PAS = 12

/**
  La gamme peinture en cartes, rangée par rayons du livret peinture, filtrable par destination et par aspect.
  Le lien #rayon-… d'un menu ouvre directement le bon rayon.
*/
export default function GammePeinture({
  cartes,
  rayons,
  t,
  filtreLieu = true,
}: {
  cartes: CartePeinture[]
  rayons: Rayon[]
  t: TextesGamme
  /** Filtre intérieur / extérieur (peintures) ; les tubes n'en ont pas */
  filtreLieu?: boolean
}) {
  const [rayon, setRayon] = useState<string>('tous')
  const [lieu, setLieu] = useState<Lieu | 'tous'>('tous')
  const [aspect, setAspect] = useState<Aspect | 'tous'>('tous')
  const [max, setMax] = useState(PAS)

  useEffect(() => {
    const lire = () => {
      const m = window.location.hash.match(/^#rayon-(.+)$/)
      if (m && rayons.some((r) => r.id === m[1])) {
        setRayon(m[1])
        setMax(PAS)
        document.getElementById('gamme')?.scrollIntoView({ block: 'start' })
      }
    }
    lire()
    window.addEventListener('hashchange', lire)
    return () => window.removeEventListener('hashchange', lire)
  }, [rayons])

  const dansRayon = useMemo(() => (rayon === 'tous' ? cartes : cartes.filter((c) => c.rayon === rayon)), [cartes, rayon])
  const liste = dansRayon.filter((c) => (lieu === 'tous' || c.lieux.includes(lieu)) && (aspect === 'tous' || c.aspect === aspect))
  const aspectsPresents = (Object.keys(t.aspects) as Aspect[]).filter((a) => dansRayon.some((c) => c.aspect === a))
  const filtre = lieu !== 'tous' || aspect !== 'tous'

  const choisirRayon = (id: string) => {
    setRayon(id)
    setAspect('tous')
    setMax(PAS)
  }

  return (
    <div className="gamme-peinture">
      <div className="gamme-peinture__rayons" role="group" aria-label={t.rayons}>
        <button type="button" aria-pressed={rayon === 'tous'} onClick={() => choisirRayon('tous')}>
          {t.tous} <small>{cartes.length}</small>
        </button>
        {rayons.map((r) => (
          <button key={r.id} type="button" aria-pressed={rayon === r.id} onClick={() => choisirRayon(r.id)}>
            {r.nom} <small>{cartes.filter((c) => c.rayon === r.id).length}</small>
          </button>
        ))}
      </div>

      <div className="gamme-peinture__filtres">
        {filtreLieu && (
        <div role="group" aria-label={t.ou}>
          <span className="gamme-peinture__legende" aria-hidden="true">
            {t.ou}
          </span>
          {(['tous', 'interieur', 'exterieur'] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lieu === l} onClick={() => (setLieu(l), setMax(PAS))}>
              {l === 'tous' ? t.partout : l === 'interieur' ? t.interieur : t.exterieur}
            </button>
          ))}
        </div>
        )}
        {aspectsPresents.length > 1 && (
          <div role="group" aria-label={t.aspect}>
            <span className="gamme-peinture__legende" aria-hidden="true">
              {t.aspect}
            </span>
            <button type="button" aria-pressed={aspect === 'tous'} onClick={() => (setAspect('tous'), setMax(PAS))}>
              {t.tous}
            </button>
            {aspectsPresents.map((a) => (
              <button key={a} type="button" aria-pressed={aspect === a} onClick={() => (setAspect(a), setMax(PAS))}>
                <span className={`gamme-peinture__eclat gamme-peinture__eclat--${a}`} aria-hidden="true" />
                {t.aspects[a]}
              </button>
            ))}
          </div>
        )}
        <p className="gamme-peinture__compte" aria-live="polite">
          <b>{liste.length}</b> {liste.length > 1 ? t.produits : t.produit}
          {filtre && (
            <button
              type="button"
              className="lien"
              onClick={() => {
                setLieu('tous')
                setAspect('tous')
              }}
            >
              {t.effacer}
            </button>
          )}
        </p>
      </div>

      {liste.length === 0 ? (
        <p className="gamme-peinture__vide">{t.aucun}</p>
      ) : (
        <ul className="gamme-peinture__grille">
          {liste.slice(0, max).map((c) => (
            <li key={c.slug}>
              <article className="carte-peinture">
                <div className="carte-peinture__image">
                  {c.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.image} alt="" loading="lazy" decoding="async" />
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
                        <small>{t.rendement}</small>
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
      )}
      {liste.length > max && (
        <p className="gamme-peinture__plus">
          <button type="button" className="btn btn-trait" onClick={() => setMax((m) => m + PAS)}>
            {t.plus.replace('{n}', String(Math.min(PAS, liste.length - max)))}
            <span aria-hidden="true">↓</span>
          </button>
          <small>
            {Math.min(max, liste.length)} / {liste.length}
          </small>
        </p>
      )}
    </div>
  )
}
