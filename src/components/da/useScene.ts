'use client'

import { useEffect, useRef } from 'react'

type Module = typeof import('./scenes')

let webgl: boolean | undefined
/** Teste une fois par page si le navigateur sait créer un contexte WebGL, puis libère ce contexte. */
function webglDisponible() {
  if (webgl !== undefined) return webgl
  try {
    const gl = document.createElement('canvas').getContext('webgl2') ?? document.createElement('canvas').getContext('webgl')
    webgl = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webgl = false
  }
  return webgl
}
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
    const el = zone.current
    if (!el) return
    // État lu par le CSS : « charge » et « echec » gardent l'image de repli, « pret » fait apparaître la scène en fondu
    const echec = () => {
      if (zone.current) zone.current.dataset.scene = 'echec'
    }
    // Sans WebGL (poste verrouillé, vieux téléphone), on garde l'image de repli et on ne charge pas three.js
    if (!webglDisponible()) {
      echec()
      return
    }
    el.dataset.scene = 'charge'
    // Contexte WebGL perdu en cours de route (pilote, mémoire) : l'image de repli revient
    const toile = el.querySelector('canvas')
    toile?.addEventListener('webglcontextlost', echec)
    import('./scenes')
      .then((m) => {
        if (annule || !zone.current) return
        instance.current = monterRef.current(zone.current, m)
        // La première image est dessinée à l'image suivante
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (!annule && zone.current?.dataset.scene === 'charge') zone.current.dataset.scene = 'pret'
          }),
        )
      })
      .catch((err) => {
        console.error('Scène 3D indisponible', err)
        // Sans 3D, le contenu HTML de la zone et l'image de repli restent
        echec()
      })
    return () => {
      annule = true
      toile?.removeEventListener('webglcontextlost', echec)
      const i = instance.current
      instance.current = null
      if (typeof i === 'function') i()
      else i?.detruire()
    }
  }, [])
  return { zone, instance }
}
