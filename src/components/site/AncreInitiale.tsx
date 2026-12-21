'use client'

import { useEffect } from 'react'

/*
  Ancre à l'arrivée (ex. /fr/contact#reclamation).
  La page arrive en flux après l'écran de chargement : le navigateur ne trouve pas toujours la cible à temps,
  et quand il la trouve, les images au-dessus peuvent encore la repousser. On attend donc la cible,
  puis on la recale sous l'en-tête pendant les deux premières secondes, tant que le visiteur n'a pas touché à la page.
  Les navigations internes sont gérées par Next : ce composant ne joue qu'au premier chargement.
*/
export default function AncreInitiale() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    let touche = false
    const minuteurs: number[] = []
    const stop = () => {
      touche = true
    }
    const evenements = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    evenements.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }))

    const aligner = (cible: HTMLElement) => {
      if (touche) return
      // Position visée : marge de la section + réserve de l'en-tête fixe (scroll-padding de la page)
      const marge = (parseFloat(getComputedStyle(cible).scrollMarginTop) || 0) + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
      if (Math.abs(cible.getBoundingClientRect().top - marge) < 24) return
      const lenis = (window as unknown as { lenis?: { scrollTo: (c: Element, o: object) => void } }).lenis
      if (lenis) lenis.scrollTo(cible, { immediate: true, force: true })
      else cible.scrollIntoView({ block: 'start' })
    }

    let essais = 0
    const chercher = () => {
      const cible = document.getElementById(id)
      if (!cible) {
        if (++essais < 40) minuteurs.push(window.setTimeout(chercher, 100))
        return
      }
      aligner(cible)
      for (const d of [300, 900, 1800]) minuteurs.push(window.setTimeout(() => aligner(cible), d))
    }
    chercher()

    return () => {
      minuteurs.forEach((m) => window.clearTimeout(m))
      evenements.forEach((e) => window.removeEventListener(e, stop))
    }
  }, [])
  return null
}
