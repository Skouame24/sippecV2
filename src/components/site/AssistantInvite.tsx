'use client'

import { useState } from 'react'
import { ouvrirAssistant } from './Assistant'

/** Entrée vers l'assistant depuis une page : une question tapée ici s'ouvre dans la fenêtre de l'assistant */
export default function AssistantInvite({
  suggestions,
  textes,
}: {
  suggestions: string[]
  textes: { placeholder: string; envoyer: string; mention: string }
}) {
  const [q, setQ] = useState('')
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      <form
        className="rounded-[1.25rem] bg-papier p-2 pl-5 flex items-center gap-2 ring-1 ring-trait focus-within:ring-encre transition-shadow"
        onSubmit={(e) => {
          e.preventDefault()
          if (q.trim()) ouvrirAssistant(q.trim())
          setQ('')
        }}
      >
        <label className="flex-1 min-w-0">
          <span className="sr-only">{textes.placeholder}</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={textes.placeholder} className="w-full h-12 bg-transparent outline-none text-[0.9375rem] placeholder:text-gris" />
        </label>
        <button type="submit" className="btn btn-plein" disabled={!q.trim()}>
          {textes.envoyer}
        </button>
      </form>
      <div>
        <ul className="m-0 p-0 list-none grid gap-2">
          {suggestions.map((s) => (
            <li key={s}>
              <button type="button" onClick={() => ouvrirAssistant(s)} className="assistant-suggestion">
                {s}
              </button>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-3 text-[0.8125rem] text-gris">{textes.mention}</p>
      </div>
    </div>
  )
}
