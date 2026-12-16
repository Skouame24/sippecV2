'use client'

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

export type TuileMur = {
  cle: string
  nom: string
  famille?: string
  href: string
  image?: string
  /** produit : packshot ; marque : logo seul ; logo : produit montré par son logo de marque */
  type: 'produit' | 'marque' | 'logo'
}

const DUREES = [74, 58, 82, 64, 90, 70]
const COLONNES = 6

/**
 * Mur 3D de produits : toute la gamme SIPPEC sur un plan incliné qui défile lentement,
 * s'oriente vers le pointeur (ressort) et se redresse au défilement de la page.
 * Décoratif pour les lecteurs d'écran : la gamme reste accessible par la navigation et le catalogue.
 */
export default function MurProduits({ tuiles }: { tuiles: TuileMur[] }) {
  const reduit = useReducedMotion()
  const zone = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  // Orientation vers le pointeur, amortie par ressort
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const ressort = { stiffness: 60, damping: 18, mass: 0.9 }
  const sx = useSpring(px, ressort)
  const sy = useSpring(py, ressort)

  // Au défilement, le mur se redresse et recule
  const { scrollYProgress } = useScroll({ target: zone, offset: ['start start', 'end start'] })
  const redresse = useTransform(scrollYProgress, [0, 1], [0, -14])
  const recul = useTransform(scrollYProgress, [0, 1], [0, -160])

  const rotateX = useTransform([sy, redresse] as const, ([y, r]: number[]) => 38 + y * -5 + r)
  const rotateY = useTransform(sx, (x) => x * 7)
  const z = recul

  useEffect(() => {
    if (reduit) return
    const fin = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fin.matches) return
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1)
      py.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduit, px, py])

  // Pause du défilement hors écran (batterie, réseau)
  useEffect(() => {
    const el = zone.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const colonnes = Array.from({ length: COLONNES }, (_, c) => tuiles.filter((_, i) => i % COLONNES === c))

  return (
    <div ref={zone} aria-hidden="true" className="absolute inset-0 overflow-hidden [perspective:1700px] [perspective-origin:60%_30%]">
      <motion.div
        style={{ rotateX: reduit ? 38 : rotateX, rotateY: reduit ? 0 : rotateY, rotateZ: -16, z: reduit ? 0 : z }}
        className="absolute left-[-6%] lg:left-[26%] top-[-38%] w-[150%] lg:w-[96%] h-[190%] grid grid-cols-6 gap-4 lg:gap-5 [transform-style:preserve-3d] origin-[50%_40%]"
      >
        {colonnes.map((col, c) => (
          <div key={c} className="relative [transform-style:preserve-3d]">
            <div
              className={`flex flex-col gap-4 lg:gap-5 will-change-transform [transform-style:preserve-3d] ${
                c % 2 ? 'animate-defile-bas' : 'animate-defile-haut'
              }`}
              style={{
                animationDuration: `${DUREES[c]}s`,
                animationPlayState: visible ? 'running' : 'paused',
              }}
            >
              {[0, 1].map((copie) =>
                col.map((t, i) => <Tuile key={`${copie}-${t.cle}`} t={t} prioritaire={copie === 0 && i < 4} />),
              )}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function Tuile({ t, prioritaire }: { t: TuileMur; prioritaire: boolean }) {
  if (t.type === 'marque') {
    return (
      <a
        href={t.href}
        tabIndex={-1}
        className="tuile-mur grid place-items-center aspect-[4/3] rounded-[1.1rem_2.2rem_1.1rem_1.1rem] bg-blanc px-5 shadow-[0_18px_40px_-22px_rgba(10,81,149,0.55)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.image} alt="" loading={prioritaire ? 'eager' : 'lazy'} decoding="async" className="max-h-[60%] w-auto object-contain" />
      </a>
    )
  }
  return (
    <a
      href={t.href}
      tabIndex={-1}
      className="tuile-mur block rounded-[1.1rem_2.2rem_1.1rem_1.1rem] bg-blanc p-3 lg:p-4 shadow-[0_18px_40px_-22px_rgba(10,81,149,0.55)]"
    >
      <span className="block aspect-square rounded-xl bg-blanc overflow-hidden">
        {t.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={t.image}
            alt=""
            loading={prioritaire ? 'eager' : 'lazy'}
            decoding="async"
            className={`size-full object-contain ${t.type === 'logo' ? 'p-[18%]' : 'p-[6%] drop-shadow-[0_14px_12px_rgba(10,81,149,0.25)]'}`}
          />
        )}
      </span>
      <span className="block font-titre font-medium text-encre text-[0.8125rem] lg:text-sm leading-tight mt-2.5 truncate">{t.nom}</span>
      {t.famille && <span className="block text-[0.6875rem] lg:text-xs text-gris truncate">{t.famille}</span>}
    </a>
  )
}
