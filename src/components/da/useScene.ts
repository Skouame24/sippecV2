'use client'

import { useEffect, useRef } from 'react'

type Module = typeof import('./scenes')
type Detruisible = { detruire: () => void } | (() => void)

/**
 * Monte une scène three.js dans la zone référencée, après import dynamique du module 3D
 * (three.js reste hors du premier chargement). Sans WebGL, la page garde son contenu HTML.
 */
export function useScene<T extends Detruisible>(monter: (zone: HTMLDivElement, m: Module) => T) {
  const zone = useRef<HTMLDivElement>(null)
  const instance = useRef<T | null>(null)
  const monterRef = useRef(monter)
  useEffect(() => {
    monterRef.current = monter
  })
  useEffect(() => {
    let annule = false
    // État lu par le CSS : « charge » affiche le mot imprimé en points, « pret » fait apparaître la scène en fondu
    if (zone.current) zone.current.dataset.scene = 'charge'
    import('./scenes')
      .then((m) => {
        if (annule || !zone.current) return
        instance.current = monterRef.current(zone.current, m)
        // La première image est dessinée à l'image suivante
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (!annule && zone.current) zone.current.dataset.scene = 'pret'
          }),
        )
      })
      .catch((err) => {
        console.error('Scène 3D indisponible', err)
        // Sans 3D, le contenu HTML de la zone reste et le chargement s'efface
        if (zone.current) zone.current.dataset.scene = 'echec'
      })
    return () => {
      annule = true
      const i = instance.current
      instance.current = null
      if (typeof i === 'function') i()
      else i?.detruire()
    }
  }, [])
  return { zone, instance }
}
