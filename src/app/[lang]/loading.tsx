'use client'

import { useParams } from 'next/navigation'

/** Changement de page : invisible avant 300 ms, puis un fin trait orange en haut de l'écran. */
export default function Chargement() {
  const { lang } = useParams<{ lang: string }>()
  return (
    <div className="chargement" role="status">
      <span className="sr-only">{lang === 'en' ? 'Loading the page' : 'Chargement de la page'}</span>
      <span className="chargement-trait" aria-hidden="true" />
    </div>
  )
}
