'use client'

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { usePause, useMouvementReduit, useVisible } from './pause'

export type EtapeRecit = {
  verbe: string
  titre: string
  texte: string
  chiffre: { valeur: number; avant?: string; apres?: string; annee?: boolean }
  legende: string
  media: { type: 'video' | 'image'; src: string; poster?: string; alt: string }
}

const deux = (n: number) => String(n).padStart(2, '0')
const v = (o: Record<string, string | number>) => o as CSSProperties

/** Le chiffre de l'étape compte jusqu'à sa valeur (une année s'affiche telle quelle). */
export function Chiffre({ valeur, avant = '', apres = '', annee, lang, anime }: EtapeRecit['chiffre'] & { lang: string; anime: boolean }) {
  const [n, setN] = useState(valeur)
  useEffect(() => {
    if (!anime || annee) return
    let raf = 0
    const t0 = performance.now()
    const tic = (t: number) => {
      const p = Math.min(1, (t - t0) / 1100)
      setN(Math.round(valeur * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tic)
    }
    setN(0)
    raf = requestAnimationFrame(tic)
    return () => cancelAnimationFrame(raf)
  }, [valeur, anime, annee])
  const texte = annee ? String(valeur) : n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB').replace(/\s/g, ' ')
  return (
    <span className="num">
      {avant}
      {texte}
      {apres}
    </span>
  )
}

/**
 * Le complexe de Yopougon raconté en étapes : un titre fait des verbes (le verbe en cours est souligné),
 * une scène (vidéo ou photo + chiffre), des onglets qui avancent seuls avec une barre de progression.
 * Pause : bouton du récit, pause générale, hors de l'écran. Mouvement réduit : on avance à la main.
 */
export default function RecitComplexe({
  etapes,
  titreId,
  textes,
  lang,
  children,
}: {
  etapes: EtapeRecit[]
  titreId: string
  textes: { etapes: string; prec: string; suiv: string; pause: string; lecture: string }
  lang: string
  children?: ReactNode
}) {
  const n = etapes.length
  const [i, setI] = useState(0)
  const [avant, setAvant] = useState(-1)
  const [arret, setArret] = useState(false)
  const iRef = useRef(0)
  const scene = useRef<HTMLDivElement>(null)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const visible = useVisible(scene)
  const pauseG = usePause()
  const reduit = useMouvementReduit()
  const enPause = arret || pauseG || !visible

  const aller = (k: number) => {
    const s = (k + n) % n
    if (s === iRef.current) return
    setAvant(iRef.current)
    iRef.current = s
    setI(s)
  }

  // l'image précédente reste dessous le temps que la nouvelle monte
  useEffect(() => {
    if (avant < 0) return
    const t = window.setTimeout(() => setAvant(-1), 1000)
    return () => window.clearTimeout(t)
  }, [avant, i])

  // seule la vidéo de l'étape en cours joue, et seulement à l'écran
  useEffect(() => {
    videos.current.forEach((el, k) => {
      if (!el) return
      if (k === i && !enPause && !reduit) el.play().catch(() => {})
      else el.pause()
    })
  }, [i, enPause, reduit])

  const e = etapes[i]
  const icone = arret ? (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M5 3v12l10-6z" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M4.5 3h3v12h-3zM10.5 3h3v12h-3z" fill="currentColor" />
    </svg>
  )

  return (
    <div className={`recit${enPause ? ' arrete' : ''}${reduit ? ' manuel' : ''}`}>
      <div className="grille items-end">
        <h2 id={titreId} className="t-section recit-titre m-0 lg:col-span-7">
          {etapes.map((x, k) => (
            <Fragment key={k}>
              <span className={`verbe${k === i ? ' actif' : ''}`}>
                <span className="rouleau dessous" aria-hidden="true" />
                <span>{x.verbe}.</span>
              </span>{' '}
            </Fragment>
          ))}
        </h2>
        <div className="lg:col-span-5 max-lg:mt-6">{children}</div>
      </div>

      <div ref={scene} id="recit-scene" className="panneau-nuit scene-recit mt-[clamp(32px,4vw,56px)]">
        {!reduit && (
          <button type="button" className="recit-pause-ecran" onClick={() => setArret((a) => !a)} aria-label={arret ? textes.lecture : textes.pause}>
            {icone}
          </button>
        )}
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
                aria-hidden="true"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={k} className={cls} src={x.media.src} alt={k === i ? x.media.alt : ''} loading="lazy" decoding="async" />
            )
          })}
        </div>
        <div className="recit-texte">
          <div key={`t${i}`}>
            <p className="etape-n entre" style={v({ '--d': 0 })}>
              {deux(i + 1)} / {deux(n)}
            </p>
            <h3 className="entre" style={v({ '--d': 1 })}>
              {e.titre}
            </h3>
            <p className="texte entre" style={v({ '--d': 2 })}>
              {e.texte}
            </p>
          </div>
          <p key={`c${i}`} className="recit-chiffre entre" style={v({ '--d': 3 })}>
            <Chiffre {...e.chiffre} lang={lang} anime={!reduit} />
            <span>{e.legende}</span>
          </p>
        </div>
      </div>

      <div className="recit-onglets" role="group" aria-label={textes.etapes}>
        <button type="button" className="recit-fleche max-md:hidden" onClick={() => aller(i - 1)} aria-label={textes.prec}>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="M11.5 3.5 6 9l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
        {etapes.map((x, k) => (
          <button
            key={k}
            type="button"
            className="recit-onglet"
            aria-current={k === i ? 'step' : undefined}
            aria-controls="recit-scene"
            onClick={() => aller(k)}
          >
            <span className="num">{deux(k + 1)}</span>
            {x.verbe}
            <span className="barre" aria-hidden="true">
              <span onAnimationEnd={k === i ? () => aller(i + 1) : undefined} />
            </span>
          </button>
        ))}
        <button type="button" className="recit-fleche max-md:hidden" onClick={() => aller(i + 1)} aria-label={textes.suiv}>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="M6.5 3.5 12 9l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
        {!reduit && (
          <button type="button" className="recit-fleche" onClick={() => setArret((a) => !a)} aria-label={arret ? textes.lecture : textes.pause}>
            {icone}
          </button>
        )}
      </div>
    </div>
  )
}
