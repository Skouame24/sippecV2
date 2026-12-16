'use client'

import { useEffect } from 'react'

/** Titre de l'onglet posé dans le navigateur : la page 404 hérite sinon de celui de l'accueil. */
export default function TitreOnglet({ titre }: { titre: string }) {
  useEffect(() => {
    document.title = titre
  }, [titre])
  return null
}
