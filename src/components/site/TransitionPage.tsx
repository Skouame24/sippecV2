'use client'

import { ViewTransition } from 'react'
import { usePathname } from 'next/navigation'

/*
  Changement de page en douceur (View Transitions de React, activées dans next.config).
  Un repère invisible change de clé à chaque nouvelle adresse : c'est lui qui déclenche la transition,
  et le navigateur fond toute la page (l'ancienne s'efface, la nouvelle monte légèrement, voir globals.css).
  Le contenu lui-même n'est pas remonté : Next garde ses pages préchargées, l'arrivée reste immédiate.
  L'en-tête, le bouton de contact et le trait du menu ont leur propre nom : ils restent en place.
  Les filtres (?metier=…) et les ancres ne changent pas l'adresse de page : rien ne se rejoue.
*/
export default function TransitionPage() {
  const chemin = usePathname()
  return (
    <ViewTransition key={chemin} enter="repere" exit="repere">
      <span className="vt-repere" aria-hidden="true" />
    </ViewTransition>
  )
}
