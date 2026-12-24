'use client'

import { useEffect, useRef, type ElementType, type ComponentPropsWithoutRef } from 'react'

type Props<E extends ElementType> = {
  as?: E
  /** Part de l'élément visible avant de déclencher (0 à 1) */
  seuil?: number
  /** Marge de la zone d'observation, ex. « 0px 0px -10% 0px » */
  marge?: string
} & ComponentPropsWithoutRef<E>

/** Pose data-vu="true" une seule fois quand l'élément entre dans l'écran. */
export default function Vu<E extends ElementType = 'div'>({ as, seuil = 0.2, marge = '0px 0px -8% 0px', ...reste }: Props<E>) {
  const Balise = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.dataset.vu = 'true'
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.vu = 'true'
          io.disconnect()
        }
      },
      // Un bloc plus haut que l'écran n'atteint jamais 20 ou 30 % de visibilité : il restait vide.
      // Le seuil est donc borné à ce que l'écran peut montrer du bloc.
      { threshold: Math.min(seuil, (window.innerHeight * 0.6) / Math.max(1, el.offsetHeight)), rootMargin: marge },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seuil, marge])

  return <Balise ref={ref} data-vu="false" {...reste} />
}
