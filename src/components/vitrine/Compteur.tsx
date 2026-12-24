'use client'

import { useEffect, useRef, useState } from 'react'

/** Chiffre qui compte jusqu'à sa valeur quand il entre à l'écran (« 50 000 m² », « 600 », « +1 500 »). */
export default function Compteur({ valeur, duree = 1600 }: { valeur: string; duree?: number }) {
  const m = valeur.match(/^(\D*)([\d\s  .,]*\d)(.*)$/)
  const cible = m ? Number(m[2].replace(/[^\d]/g, '')) : NaN
  const sep = m && /\d[\s  ]\d/.test(m[2]) ? ' ' : m && /\d,\d/.test(m[2]) ? ',' : ''
  const [n, setN] = useState<number | null>(null)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !Number.isFinite(cible) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let image = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const pas = (t: number) => {
          // L'horodatage de la première image peut précéder t0 : sans borne, le compteur affichait un instant un nombre négatif
          const p = Math.min(1, Math.max(0, (t - t0) / duree))
          setN(Math.min(cible, Math.max(0, Math.round(cible * (1 - Math.pow(1 - p, 4))))))
          if (p < 1) image = requestAnimationFrame(pas)
        }
        image = requestAnimationFrame(pas)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(image)
    }
  }, [cible, duree])

  if (!m || !Number.isFinite(cible)) return <span>{valeur}</span>
  const affiche = n === null ? m[2] : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep)
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{valeur}</span>
      <span aria-hidden="true">
        {m[1]}
        {affiche}
        {m[3]}
      </span>
    </span>
  )
}
