'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Chiffre à rouleaux : chaque chiffre défile jusqu'à sa valeur quand le bloc entre dans l'écran.
 * Le nombre complet est lu par les lecteurs d'écran ; les rouleaux sont décoratifs.
 */
export default function Odometre({ valeur, lang, suffixe = '', className = '' }: { valeur: number; lang: 'fr' | 'en'; suffixe?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [vu, setVu] = useState(false)
  const texte = valeur.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB').replace(/ | /g, ' ')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVu(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVu(true)
          io.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const chiffres = [...texte]
  return (
    <span ref={ref} className={`chiffres inline-flex items-baseline ${className}`}>
      <span className="sr-only">
        {texte}
        {suffixe}
      </span>
      <span aria-hidden="true" className="inline-flex overflow-hidden leading-none py-[0.06em]">
        {chiffres.map((c, i) => {
          if (!/\d/.test(c)) return <span key={i}>{c}</span>
          const n = Number(c)
          const rang = chiffres.length - i
          return (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden">
              <span
                className="flex flex-col transition-transform ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `translateY(${vu ? -n * 10 : 0}%)`,
                  transitionDuration: `${1400 + rang * 120}ms`,
                  transitionDelay: `${i * 40}ms`,
                }}
              >
                {Array.from({ length: 10 }, (_, k) => (
                  <span key={k} className="h-[1em] leading-none">
                    {k}
                  </span>
                ))}
              </span>
            </span>
          )
        })}
        {suffixe && <span className="ml-[0.08em]">{suffixe}</span>}
      </span>
    </span>
  )
}
