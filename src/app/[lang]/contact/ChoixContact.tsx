'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

/*
  « Que voulez-vous faire ? » (26/12/2026) : quatre choix, un seul formulaire affiché.
  Les quatre formulaires restent montés (cachés) : changer d'avis ne perd aucune saisie.
  Les anciens liens vers la page (#reclamation, #formulaire, #distributeur, #export, ?service=…) ouvrent le bon choix.
*/
export type Choix = { id: string; titre: string; texte: string; delai: string; panneauTitre: string; panneauTexte: string }

const ANCRES: Record<string, string> = {
  devis: 'devis',
  formulaire: 'ecrire',
  ecrire: 'ecrire',
  export: 'ecrire',
  distributeur: 'distributeur',
  reclamation: 'reclamation',
  'formulaire-reclamation': 'reclamation',
}

export default function ChoixContact({ choix, panneaux, label }: { choix: Choix[]; panneaux: Record<string, ReactNode>; label: string }) {
  const [ouvert, setOuvert] = useState<string | null>(null)
  const zone = useRef<HTMLDivElement>(null)

  const aller = useCallback((id: string) => {
    setOuvert(id)
    requestAnimationFrame(() => {
      const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      zone.current?.querySelector<HTMLElement>(`[data-panneau="${id}"]`)?.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'start' })
    })
  }, [])

  // Lien entrant : l'ancre ou le service demandé ouvrent le bon formulaire
  useEffect(() => {
    const lire = () => {
      const ancre = window.location.hash.slice(1)
      const service = new URLSearchParams(window.location.search).get('service')
      const id = ANCRES[ancre] ?? (service === 'distributeur' ? 'distributeur' : service ? 'ecrire' : undefined)
      if (id) aller(id)
    }
    const premier = requestAnimationFrame(lire)
    window.addEventListener('hashchange', lire)
    return () => {
      cancelAnimationFrame(premier)
      window.removeEventListener('hashchange', lire)
    }
  }, [aller])

  return (
    <div ref={zone}>
      <ul className="choix-contact__liste" aria-label={label}>
        {choix.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              aria-expanded={ouvert === c.id}
              aria-controls={`panneau-${c.id}`}
              onClick={() => {
                aller(c.id)
                history.replaceState(null, '', `#${c.id === 'ecrire' ? 'formulaire' : c.id}`)
              }}
            >
              <b>{c.titre}</b>
              <span>{c.texte}</span>
              <em>{c.delai}</em>
            </button>
          </li>
        ))}
      </ul>
      {choix.map((c) => (
        <section key={c.id} id={`panneau-${c.id}`} data-panneau={c.id} className="choix-contact__panneau" hidden={ouvert !== c.id} aria-labelledby={`panneau-${c.id}-titre`}>
          <header>
            <h2 id={`panneau-${c.id}-titre`}>{c.panneauTitre}</h2>
            <p>{c.panneauTexte}</p>
          </header>
          <div className="choix-contact__formulaire">{panneaux[c.id]}</div>
        </section>
      ))}
    </div>
  )
}
