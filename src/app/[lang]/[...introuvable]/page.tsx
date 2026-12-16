import { notFound } from 'next/navigation'

/** Toute adresse inconnue sous /fr ou /en : la page 404 du site, dans la mise en page (en-tête, pied de page) */
export default function Introuvable() {
  notFound()
}
