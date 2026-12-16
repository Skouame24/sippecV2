'use client'

import { useEffect, useRef, type ElementType } from 'react'

type Props = {
  texte: string
  as?: ElementType
  className?: string
  id?: string
  /** Délai avant le premier mot, en ms */
  delai?: number
  /** Révéler au chargement plutôt qu'à l'entrée dans l'écran (titre du haut de page) */
  immediat?: boolean
}

/**
 * Titre révélé mot par mot : chaque mot monte de son masque.
 * Écarts décroissants entre les mots (une vague, pas un métronome), plafonnés pour les longs titres.
 */
export default function TitreRevele({ texte, as, className, id, delai = 0, immediat = false }: Props) {
  const Balise = (as ?? 'h2') as ElementType
  const ref = useRef<HTMLElement>(null)
  const mots = texte.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (immediat) {
      const r = requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.vu = 'true')))
      return () => cancelAnimationFrame(r)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.vu = 'true'
          io.disconnect()
        }
      },
      { threshold: 0.3, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [immediat])

  let t = delai
  return (
    <Balise ref={ref} id={id} className={className} data-vu="false">
      {mots.map((m, i) => {
        const d = t
        t += Math.max(22, 70 - i * 6)
        return (
          <span key={i}>
            <span className="mot">
              <span style={{ ['--d' as string]: `${Math.round(d)}ms` }}>{m}</span>
            </span>
            {i < mots.length - 1 ? ' ' : null}
          </span>
        )
      })}
    </Balise>
  )
}
