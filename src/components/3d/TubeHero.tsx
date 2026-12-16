'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import TubePoster from './TubePoster'
import { marquage } from './tubes'

// three.js n'est téléchargé que si la 3D est réellement affichée
const TubeScene = dynamic(() => import('./TubeScene'), { ssr: false })

type Connexion = { saveData?: boolean; effectiveType?: string }

function peutAfficher3D() {
  const nav = navigator as Navigator & { connection?: Connexion }
  const c = nav.connection
  if (c?.saveData) return false
  if (c?.effectiveType && ['slow-2g', '2g', '3g'].includes(c.effectiveType)) return false
  try {
    const canvas = document.createElement('canvas')
    return !!canvas.getContext('webgl2')
  } catch {
    return false
  }
}

const SANS_DATE = 'SIPPEC  RCI  PVC-U  110 × 6,6  PN16  ISO 1452-2'

export default function TubeHero({ legende, libelle }: { legende: string; libelle: string }) {
  // Rendu serveur sans date (page statique) ; la date et l'heure de la visite sont ajoutées au montage
  const [texte, setTexte] = useState(SANS_DATE)
  const [charger, setCharger] = useState(false)
  const [pret, setPret] = useState(false)
  const [reduit, setReduit] = useState(false)

  useEffect(() => {
    setTexte(marquage())
    setReduit(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    if (!peutAfficher3D()) return
    const ric = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 600))
    const id = ric(() => setCharger(true))
    return () => {
      if (window.cancelIdleCallback && typeof id === 'number') window.cancelIdleCallback(id)
    }
  }, [])

  return (
    <figure className="m-0">
      <div className="relative h-[clamp(15rem,34vw,32rem)] overflow-hidden bg-gradient-to-b from-blanc to-surface">
        <div className={`absolute inset-0 transition-opacity duration-300 ${pret ? 'opacity-0' : 'opacity-100'}`}>
          <TubePoster texte={texte} />
        </div>
        {charger && (
          <div className="absolute inset-0">
            <TubeScene texte={texte} reduit={reduit} onPret={() => setPret(true)} />
          </div>
        )}
      </div>
      <figcaption className="conteneur mt-4 grid gap-1 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-8">
        <p className="m-0 text-sm text-gris max-w-[62ch]">{legende}</p>
        <p className="m-0 text-sm font-semibold text-encre chiffres whitespace-pre-wrap">
          <span className="sr-only">{libelle} : </span>
          {texte}
        </p>
      </figcaption>
    </figure>
  )
}
