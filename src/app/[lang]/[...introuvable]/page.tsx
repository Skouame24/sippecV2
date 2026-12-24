import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

/* Titre d'onglet propre à la 404 (sans lui, l'onglet reprenait celui de l'accueil) */
export const metadata: Metadata = { title: 'Page introuvable · Page not found', robots: { index: false } }

/** Toute adresse inconnue sous /fr ou /en : la page 404 du site, dans la mise en page (en-tête, pied de page) */
export default function Introuvable() {
  notFound()
}
