'use client'

import { useEffect } from 'react'

/**
  L'enchaînement des sections façon Sapec (« skin on scroll ») :
  - chaque section marquée data-scene reste épinglée quand son bas atteint le bas de l'écran,
    puis s'efface vers le blanc et recule légèrement pendant que la section suivante monte par-dessus
    (variable CSS --sortie, de 0 à 1) ;
  - les éléments marqués data-revele apparaissent en montant quand ils entrent à l'écran, l'un après l'autre (--i).
  Rien de tout cela en mouvement réduit ; pas d'épinglage sur téléphone (le défilement reste simple).
  Sans JavaScript, la page s'affiche normalement : les styles ne s'appliquent que sous html[data-scenes].
*/
export default function ScenesPeinture() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const racine = document.documentElement
    const epingler = window.matchMedia('(min-width: 768px)').matches
    racine.dataset.revele = 'on'
    if (epingler) racine.dataset.scenes = 'on'

    // Apparitions
    const io = new IntersectionObserver(
      (entrees) =>
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).dataset.vu = 'true'
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    )
    document.querySelectorAll('[data-revele]').forEach((el) => io.observe(el))

    if (!epingler) {
      return () => {
        io.disconnect()
        delete racine.dataset.revele
      }
    }

    // Épinglage et sortie
    const scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')]
    const caler = () => {
      const h = window.innerHeight
      // Une section plus haute que l'écran s'épingle quand son bas arrive en bas de l'écran
      scenes.forEach((s) => (s.style.top = `${Math.min(0, h - s.offsetHeight)}px`))
    }
    let cadre = 0
    const lire = () => {
      cadre = 0
      const h = window.innerHeight
      scenes.forEach((s) => {
        const suivante = s.nextElementSibling as HTMLElement | null
        if (!suivante) return
        const haut = suivante.getBoundingClientRect().top
        const sortie = Math.min(1, Math.max(0, 1 - haut / h))
        s.style.setProperty('--sortie', sortie.toFixed(3))
      })
    }
    const planifier = () => {
      if (!cadre) cadre = requestAnimationFrame(lire)
    }
    const ro = new ResizeObserver(() => {
      caler()
      planifier()
    })
    scenes.forEach((s) => ro.observe(s))
    caler()
    lire()
    window.addEventListener('scroll', planifier, { passive: true })
    window.addEventListener('resize', planifier)
    return () => {
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', planifier)
      window.removeEventListener('resize', planifier)
      if (cadre) cancelAnimationFrame(cadre)
      scenes.forEach((s) => {
        s.style.removeProperty('top')
        s.style.removeProperty('--sortie')
      })
      delete racine.dataset.scenes
      delete racine.dataset.revele
    }
  }, [])
  return null
}
