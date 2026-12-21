'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

/*
  Grand texte qui s'allume mot à mot au défilement.
  Les morceaux marqués d'un accent prennent la couleur de leur univers.
*/

export type Morceau = { texte: string; accent?: 'eau' | 'peinture' | 'finition' }

function Mot({ mot, debut, fin, progres, accent }: { mot: string; debut: number; fin: number; progres: MotionValue<number>; accent?: string }) {
  const opacity = useTransform(progres, [debut, fin], [0.14, 1])
  return (
    <motion.span style={{ opacity }} className={accent ? `mot-${accent}` : undefined}>
      {mot}{' '}
    </motion.span>
  )
}

export default function Manifeste({ morceaux, className = '' }: { morceaux: Morceau[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 55%'] })

  const mots = morceaux.flatMap((m) => m.texte.split(/\s+/).filter(Boolean).map((mot) => ({ mot, accent: m.accent })))
  const total = mots.length

  if (reduit) {
    return (
      <p ref={ref} className={`v-manifeste ${className}`}>
        {morceaux.map((m, i) => (
          <span key={i} className={m.accent ? `mot-${m.accent}` : undefined}>
            {m.texte}{' '}
          </span>
        ))}
      </p>
    )
  }

  return (
    <p ref={ref} className={`v-manifeste ${className}`}>
      {mots.map((m, i) => (
        <Mot key={i} mot={m.mot} accent={m.accent} progres={scrollYProgress} debut={i / total} fin={Math.min(1, (i + 2.5) / total)} />
      ))}
    </p>
  )
}
