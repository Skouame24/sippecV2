'use client'

import { ViewTransition, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

/*
  Changement de page en douceur (View Transitions de React, activées dans next.config).
  Un repère invisible change de clé à chaque nouvelle adresse : c'est lui qui déclenche la transition,
  et le navigateur fond toute la page (l'ancienne s'efface, la nouvelle monte légèrement, voir globals.css).
  Le contenu lui-même n'est pas remonté : Next garde ses pages préchargées, l'arrivée reste immédiate.
  L'en-tête, le bouton de contact et le trait du menu ont leur propre nom : ils restent en place.
  Les filtres (?metier=…) et les ancres ne changent pas l'adresse de page : rien ne se rejoue.
*/
/*
  Attente d'une page : un fin trait orange en haut de l'écran, visible seulement après 300 ms (délai dans
  .chargement-trait). Il remplace l'ancien loading.tsx global, qui cachait le contenu tant que le script
  n'avait pas tourné et faisait répondre 200 aux pages introuvables. Le trait part au clic sur un lien
  interne vers une autre page, et s'efface de lui-même dès que l'adresse change.
*/
function TraitAttente({ chemin }: { chemin: string }) {
  const [depart, setDepart] = useState<string | null>(null)
  // Nouvelle adresse (lien, retour arrière…) : l'attente est finie
  const [suivi, setSuivi] = useState(chemin)
  if (suivi !== chemin) {
    setSuivi(chemin)
    setDepart(null)
  }
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      setDepart(location.pathname)
    }
    document.addEventListener('click', clic)
    return () => document.removeEventListener('click', clic)
  }, [])
  if (depart === null || depart !== chemin) return null
  return <span className="chargement-trait" aria-hidden="true" />
}

export default function TransitionPage() {
  const chemin = usePathname()
  return (
    <>
      <ViewTransition key={chemin} enter="repere" exit="repere">
        <span className="vt-repere" aria-hidden="true" />
      </ViewTransition>
      <TraitAttente chemin={chemin} />
    </>
  )
}
