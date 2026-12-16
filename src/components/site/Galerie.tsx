'use client'

import { useRef, useState } from 'react'

type Media = { type: 'image' | 'video'; src: string; poster?: string }

/**
 * Galerie produit : grande scène qui s'incline vers le pointeur (CSS 3D),
 * vignettes photos et vidéos de démonstration.
 */
export default function Galerie({
  medias,
  nom,
  logo,
  libelles,
}: {
  medias: Media[]
  nom: string
  logo?: string
  libelles: { video: string; vue: string }
}) {
  const [i, setI] = useState(0)
  const [incl, setIncl] = useState({ x: 0, y: 0 })
  const scene = useRef<HTMLDivElement>(null)
  const courant = medias[i]

  const bouger = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !scene.current) return
    const r = scene.current.getBoundingClientRect()
    setIncl({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 })
  }

  return (
    <div>
      <div
        ref={scene}
        onPointerMove={bouger}
        onPointerLeave={() => setIncl({ x: 0, y: 0 })}
        className="tuile relative aspect-square bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#f4f3ef_60%,#e7e3da_100%)] [perspective:1200px]"
      >
        <div
          className="absolute inset-0 grid place-items-center transition-transform duration-500 ease-[var(--ease-out)] [transform-style:preserve-3d]"
          style={{ transform: `rotateX(${incl.y * -6}deg) rotateY(${incl.x * 8}deg)` }}
        >
          {!courant ? (
            <div className="grid place-items-center gap-6 p-12 text-center [transform:translateZ(40px)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo ?? '/marque/logo-sippec.svg'} alt="" className="max-h-28 max-w-[70%] object-contain" />
              <span className="h-affiche text-[clamp(1.6rem,3vw,2.4rem)]">{nom}</span>
            </div>
          ) : courant.type === 'video' ? (
            <video
              key={courant.src}
              src={courant.src}
              poster={courant.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="size-full object-cover"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={courant.src}
              src={courant.src}
              alt={`${nom}, ${libelles.vue} ${i + 1}`}
              className="max-h-[86%] max-w-[86%] object-contain drop-shadow-[0_40px_36px_rgba(22,24,27,0.28)] [transform:translateZ(50px)] animate-[mega-item_420ms_var(--ease-out)_both]"
            />
          )}
        </div>
        {logo && courant && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt="" className="absolute left-6 top-6 h-9 w-auto max-w-[40%] object-contain" />
        )}
      </div>

      {medias.length > 1 && (
        <ul className="mt-4 flex gap-3 overflow-x-auto sans-barre pb-1">
          {medias.map((m, k) => (
            <li key={m.src} className="shrink-0">
              <button
                type="button"
                aria-pressed={k === i}
                aria-label={m.type === 'video' ? libelles.video : `${libelles.vue} ${k + 1}`}
                onClick={() => setI(k)}
                className={`relative block size-20 rounded-2xl overflow-hidden bg-blanc ring-2 transition-[box-shadow,transform] duration-200 active:scale-[0.96] ${
                  k === i ? 'ring-encre' : 'ring-trait hover:ring-trait'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.type === 'video' ? m.poster : m.src} alt="" loading="lazy" className="size-full object-cover" />
                {m.type === 'video' && (
                  <span className="absolute inset-0 grid place-items-center bg-nuit/35">
                    <svg viewBox="0 0 24 24" className="size-7 text-blanc" aria-hidden="true">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
                    </svg>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
