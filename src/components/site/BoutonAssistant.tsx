'use client'

import type { ReactNode } from 'react'
import { ouvrirAssistant } from './Assistant'

/** Ouvre l'assistant avec une question déjà posée */
export default function BoutonAssistant({ question, children, className = 'btn btn-trait' }: { question: string; children: ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => ouvrirAssistant(question)}>
      {children}
    </button>
  )
}
