'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

/** Défilement amorti (Lenis), coupé si l'utilisateur limite les animations */
export default function DefilementDoux() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -96 }, lerp: 0.11, wheelMultiplier: 0.95 })
    ;(window as unknown as { lenis?: Lenis }).lenis = lenis
    return () => {
      lenis.destroy()
      delete (window as unknown as { lenis?: Lenis }).lenis
    }
  }, [])
  return null
}
