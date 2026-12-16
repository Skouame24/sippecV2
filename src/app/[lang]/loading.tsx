'use client'

import { useParams } from 'next/navigation'

/** Changement de page : invisible avant 300 ms, puis un trait orange en haut et des blocs à la forme d'un en-tête de page. */
export default function Chargement() {
  const { lang } = useParams<{ lang: string }>()
  return (
    <div className="chargement" role="status">
      <span className="sr-only">{lang === 'en' ? 'Loading the page' : 'Chargement de la page'}</span>
      <span className="chargement-trait" aria-hidden="true" />
      <div className="conteneur pt-[clamp(28px,4vw,64px)] pb-24" aria-hidden="true">
        <span className="bloc w-40 h-3.5" />
        <span className="bloc mt-8 w-[min(26ch,92%)] h-[clamp(44px,6vw,84px)]" />
        <span className="bloc mt-3 w-[min(17ch,70%)] h-[clamp(44px,6vw,84px)]" />
        <span className="bloc mt-9 w-[min(56ch,100%)] h-4" />
        <span className="bloc mt-3 w-[min(48ch,90%)] h-4" />
        <span className="bloc mt-3 w-[min(34ch,66%)] h-4" />
        <span className="bloc mt-12 w-full h-[clamp(220px,30vw,420px)] !rounded-[22px]" />
      </div>
    </div>
  )
}
