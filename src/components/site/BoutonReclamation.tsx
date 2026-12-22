'use client'

import { ouvrirReclamation } from './Assistant'

/** Ouvre l'assistant sur la réclamation guidée, question par question */
export default function BoutonReclamation({ children, className = 'btn btn-orange' }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={ouvrirReclamation} className={className} aria-haspopup="dialog" aria-controls="assistant-panneau">
      {children}
    </button>
  )
}
