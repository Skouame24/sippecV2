'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

/**
  Mobile : « Demander un devis » collé en bas de l'écran tant que le bouton de la fiche n'est pas à l'écran
  (il n'arrive qu'après la photo et le texte). Rangé dès que le bouton ou le pied de page apparaît.
  La droite reste libre pour le bouton de l'assistant.
*/
export default function DevisCollant({ href, texte, cible }: { href: string; texte: string; cible: string }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const bouton = document.getElementById(cible)
    const pied = document.querySelector('body > footer, footer')
    if (!bouton) return
    const vus = new Map<Element, boolean>()
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) vus.set(e.target, e.isIntersecting)
      setVisible(!vus.get(bouton) && !(pied && vus.get(pied)))
    })
    io.observe(bouton)
    if (pied) io.observe(pied)
    return () => io.disconnect()
  }, [cible])
  return (
    <div
      className={`lg:hidden fixed inset-x-0 bottom-0 z-30 pl-4 pr-[84px] py-3 bg-platre/95 backdrop-blur-sm border-t border-trait transition-transform duration-300 ease-[var(--ease-tiroir)] motion-reduce:transition-none ${visible ? '' : 'translate-y-full'}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <Link href={href} className="btn btn-plein w-full justify-center">
        {texte}
      </Link>
    </div>
  )
}
