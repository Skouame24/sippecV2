'use client'

import Link from 'next/link'
import { useEffect, useRef, type CSSProperties } from 'react'

export type TuileProduit = { slug: string; nom: string; famille: string; href: string; image: string }

function Tuile({ t }: { t: TuileProduit }) {
  return (
    <Link href={t.href} className="tuile-produit" draggable={false}>
      <span className="img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.image} alt="" loading="lazy" decoding="async" draggable={false} />
      </span>
      <b>{t.nom}</b>
      <small>{t.famille}</small>
    </Link>
  )
}

/**
 * Tous les produits, en deux rangées qui défilent en sens inverse.
 * Elles accélèrent quand on fait défiler la page, s'arrêtent au survol et sur la pause générale.
 * La seconde copie de chaque rangée (pour la boucle) est inerte : on ne la parcourt pas au clavier.
 */
export default function DefileProduits({ rangees, label }: { rangees: TuileProduit[][]; label: string }) {
  const zone = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = zone.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let actif = false
    let dernier = window.scrollY
    let elan = 0
    let anims: Animation[] = []
    const boucle = () => {
      raf = 0
      if (!actif) return
      const y = window.scrollY
      const v = Math.abs(y - dernier)
      dernier = y
      elan += (Math.min(v, 60) - elan) * 0.08
      const vitesse = 1 + elan * 0.09
      for (const a of anims) if (Math.abs(a.playbackRate - vitesse) > 0.01) a.playbackRate = vitesse
      raf = requestAnimationFrame(boucle)
    }
    const io = new IntersectionObserver(([e]) => {
      actif = e.isIntersecting
      if (actif && !raf) {
        anims = el.getAnimations({ subtree: true }).filter((a) => (a as CSSAnimation).animationName === 'rail')
        dernier = window.scrollY
        raf = requestAnimationFrame(boucle)
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={zone} className="defile" role="region" aria-label={label}>
      {rangees.map((r, k) => (
        <div key={k} className={`rail${k % 2 ? ' inverse' : ''}`} style={{ '--duree-rail': `${r.length * 3.4}s` } as CSSProperties}>
          {r.map((t) => (
            <Tuile key={t.slug} t={t} />
          ))}
          <div inert aria-hidden="true" style={{ display: 'contents' }}>
            {r.map((t) => (
              <Tuile key={`b-${t.slug}`} t={t} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
