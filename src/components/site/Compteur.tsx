'use client'

import { useEffect, useRef, useState } from 'react'

/** Chiffre qui défile jusqu'à sa valeur à l'entrée dans l'écran (valeur finale d'emblée en mouvement réduit). */
export default function Compteur({ valeur, suffixe = '', lang }: { valeur: number; suffixe?: string; lang: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(valeur)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(0)
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400)
          setN(Math.round(valeur * (1 - Math.pow(1 - p, 4))))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [valeur])

  return (
    <span ref={ref} className="chiffres">
      {n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB').replace(/\s/g, ' ')}
      {suffixe}
    </span>
  )
}
