'use client'

import { useEffect, useRef, useState } from 'react'
import { Chiffre, type EtapeRecit } from './RecitComplexe'
import { usePause, useMouvementReduit, useVisible } from './pause'

const deux = (n: number) => String(n).padStart(2, '0')

/**
 * Le récit du complexe raconté au défilement (page Groupe).
 * Sur grand écran, la scène reste à l'écran pendant que les étapes défilent à côté : l'étape qui passe
 * au milieu de l'écran s'allume, son verbe reçoit le trait orange, sa vidéo ou sa photo monte dans la scène
 * et son chiffre compte. Sur mobile, chaque étape porte sa propre image, l'une sous l'autre.
 */
export default function RecitDefile({ etapes, lang, etapesLabel }: { etapes: EtapeRecit[]; lang: string; etapesLabel: string }) {
  const n = etapes.length
  const [i, setI] = useState(0)
  const [avant, setAvant] = useState(-1)
  const iRef = useRef(0)
  const zone = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLLIElement | null)[]>([])
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const visible = useVisible(zone)
  const pause = usePause()
  const reduit = useMouvementReduit()

  // l'étape active est celle qui traverse la bande du milieu de l'écran
  useEffect(() => {
    const io = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (!e.isIntersecting) return
          const k = Number((e.target as HTMLElement).dataset.k)
          if (k === iRef.current) return
          setAvant(iRef.current)
          iRef.current = k
          setI(k)
        })
      },
      { rootMargin: '-46% 0px -46% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (avant < 0) return
    const t = window.setTimeout(() => setAvant(-1), 1000)
    return () => window.clearTimeout(t)
  }, [avant, i])

  useEffect(() => {
    videos.current.forEach((el, k) => {
      if (!el) return
      if (k === i && visible && !pause && !reduit) el.play().catch(() => {})
      else el.pause()
    })
  }, [i, visible, pause, reduit])

  return (
    <div ref={zone} className="rd">
      <div className="rd-scene" aria-hidden="true">
        <div className="recit-medias">
          {etapes.map((x, k) => {
            const cls = k === i ? 'actif' : k === avant ? 'avant' : ''
            return x.media.type === 'video' ? (
              <video
                key={k}
                ref={(el) => {
                  videos.current[k] = el
                }}
                className={cls}
                src={x.media.src}
                poster={x.media.poster}
                muted
                loop
                playsInline
                preload={k === 0 ? 'metadata' : 'none'}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={k} className={cls} src={x.media.src} alt="" loading="lazy" decoding="async" />
            )
          })}
        </div>
        <p className="rd-compte">
          {deux(i + 1)} / {deux(n)}
        </p>
        <div className="rd-segments">
          {etapes.map((_, k) => (
            <span key={k} className={k <= i ? 'fait' : ''} />
          ))}
        </div>
      </div>

      <ol className="rd-etapes" aria-label={etapesLabel}>
        {etapes.map((x, k) => {
          const actif = k === i
          const image = x.media.type === 'video' ? x.media.poster : x.media.src
          return (
            <li
              key={k}
              data-k={k}
              ref={(el) => {
                items.current[k] = el
              }}
              className={`rd-etape${actif ? ' actif' : ''}`}
            >
              {image && (
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={x.media.alt} loading="lazy" decoding="async" />
                </figure>
              )}
              <p className="etape-n">
                {deux(k + 1)} / {deux(n)}
              </p>
              <p className="rd-verbe">
                <span className="rouleau dessous" aria-hidden="true" />
                <span>{x.verbe}.</span>
              </p>
              <h3>{x.titre}</h3>
              <p className="texte">{x.texte}</p>
              <p className="recit-chiffre">
                <Chiffre key={actif ? 'on' : 'off'} {...x.chiffre} lang={lang} anime={actif && !reduit} />
                <span>{x.legende}</span>
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
