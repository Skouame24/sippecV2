'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export type DifferenceVue = {
  id: string
  court: string
  titre: string
  texte: string
  preuves: { valeur: string; legende: string }[]
  visuel: { type: 'photo' | 'detoure' | 'trio' | 'carte'; src?: string; alt: string }
  lien: { libelle: string; href: string }
}

/** Les quatre objets du « trio » : un produit par métier, posés ensemble sur le blanc */
const TRIO = [
  { src: '/media/finition/plaques/plakivoire-standard.webp', classe: 'plaque' },
  { src: '/media/peinture/pots/royal-vinylique-mat.webp', classe: 'pot' },
  { src: '/media/finition/sacs/sac-crepi.webp', classe: 'sac' },
  { src: '/media/repli/tube-fiche.webp', classe: 'tube' },
]

/*
  « Ce qui nous différencie » : à gauche, le sommaire reste fixe pendant la lecture et s'allume
  sur la raison en cours ; à droite, chaque raison a son visuel, son texte et ses preuves chiffrées.
  Le sommaire est une liste de liens (clavier, lecteur d'écran) ; sur téléphone il disparaît.
*/
export default function Differences({ items, titre, sur, intro, preuve }: { items: DifferenceVue[]; titre: string; sur: string; intro: string; preuve: string }) {
  const [actif, setActif] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) setActif(Number((e.target as HTMLElement).dataset.k))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="differences">
      <aside className="differences__sommaire">
        <p className="differences__sur">{sur}</p>
        <h2 id="titre-differences">{titre}</h2>
        <p className="differences__intro">{intro}</p>
        <ol>
          {items.map((d, k) => (
            <li key={d.id}>
              <a href={`#difference-${d.id}`} aria-current={k === actif ? 'true' : undefined}>
                <span className="num">{String(k + 1).padStart(2, '0')}</span>
                {d.court}
              </a>
            </li>
          ))}
        </ol>
      </aside>
      <div className="differences__liste">
        {items.map((d, k) => (
          <article
            key={d.id}
            id={`difference-${d.id}`}
            ref={(el) => {
              refs.current[k] = el
            }}
            data-k={k}
            className="difference scroll-mt-28"
            aria-labelledby={`difference-${d.id}-titre`}
          >
            <div className={`difference__visuel difference__visuel--${d.visuel.type}`} data-revele="">
              <span className="difference__numero" aria-hidden="true">
                {String(k + 1).padStart(2, '0')}
              </span>
              {d.visuel.type === 'trio' ? (
                <span className="difference__trio" role="img" aria-label={d.visuel.alt}>
                  {TRIO.map((o) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={o.classe} src={o.src} alt="" loading="lazy" decoding="async" className={o.classe} />
                  ))}
                </span>
              ) : (
                <span className="difference__cadre">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.visuel.src} alt={d.visuel.alt} loading="lazy" decoding="async" />
                </span>
              )}
            </div>
            <div className="difference__texte">
              <h3 id={`difference-${d.id}-titre`} data-revele="" style={{ ['--i' as string]: 1 }}>
                {d.titre}
              </h3>
              <p data-revele="" style={{ ['--i' as string]: 2 }}>
                {d.texte}
              </p>
              <dl className="difference__preuves" data-revele="" style={{ ['--i' as string]: 3 }} aria-label={preuve}>
                {d.preuves.map((p) => (
                  <div key={p.valeur}>
                    <dt className="num">{p.valeur}</dt>
                    <dd>{p.legende}</dd>
                  </div>
                ))}
              </dl>
              <p data-revele="" style={{ ['--i' as string]: 4 }}>
                <Link href={d.lien.href} className="difference__lien">
                  {d.lien.libelle} <span aria-hidden="true">›</span>
                </Link>
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
