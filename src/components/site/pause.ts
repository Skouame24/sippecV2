'use client'

import { useEffect, useState, type RefObject } from 'react'

/*
  Pause des animations qui jouent seules (titre qui change, rangées de produits, récit, mur).
  Un seul interrupteur pour toute la page : <html data-pause="1">, et un événement pour les composants.
*/
const EVT = 'sippec:pause'

export const estEnPause = () => typeof document !== 'undefined' && document.documentElement.dataset.pause === '1'

export function basculerPause() {
  const p = !estEnPause()
  if (p) document.documentElement.dataset.pause = '1'
  else delete document.documentElement.dataset.pause
  window.dispatchEvent(new Event(EVT))
}

/** Vrai si l'utilisateur a mis les animations en pause */
export function usePause() {
  const [p, setP] = useState(false)
  useEffect(() => {
    const maj = () => setP(estEnPause())
    maj()
    window.addEventListener(EVT, maj)
    return () => window.removeEventListener(EVT, maj)
  }, [])
  return p
}

/** Vrai si le système demande de limiter les animations */
export function useMouvementReduit() {
  const [r, setR] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    const maj = () => setR(m.matches)
    maj()
    m.addEventListener('change', maj)
    return () => m.removeEventListener('change', maj)
  }, [])
  return r
}

/** Vrai tant que l'élément est (au moins en partie) à l'écran */
export function useVisible(ref: RefObject<Element | null>, marge = '0px') {
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { rootMargin: marge })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, marge])
  return v
}
