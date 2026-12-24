'use client'

import { useSearchParams } from 'next/navigation'
import type { Locale } from '@/i18n/config'
import FormulaireDevis, { type MetierDevis, type Rendement } from './FormulaireDevis'

const metierDe = (v: string | null): MetierDevis | undefined =>
  v === 'plasturgie' || v === 'peinture' || v === 'finition' ? v : undefined

export type FicheDevis = { nom: string; rendement?: Rendement; plasturgie: boolean }

/*
  Pré-remplissage du devis depuis l'adresse (?produit=…&detail=…, ?metier=…, ?destination=export),
  lu dans le navigateur : la page Devis reste pré-générée, donc immédiate depuis le bouton du menu.
*/
export default function DevisPrerempli({
  lang,
  pays,
  fiches,
  metiers,
}: {
  lang: Locale
  pays: { nom: string; indicatif?: string }[]
  fiches: Record<string, FicheDevis>
  metiers: Record<string, { nom: string; plasturgie: boolean }>
}) {
  const sp = useSearchParams()
  const p = fiches[sp.get('produit') ?? '']
  const u = metiers[sp.get('metier') ?? '']
  const detail = (sp.get('detail') ?? '').slice(0, 80)
  const prerempli = p ? [p.nom, detail].filter(Boolean).join(', ') : u ? u.nom : ''
  return (
    <FormulaireDevis
      key={sp.toString()}
      lang={lang}
      produits={prerempli}
      destinationInitiale={sp.get('destination') === 'export' ? 'export' : 'local'}
      pays={pays}
      rendement={p?.rendement}
      surfaceUtile={p ? !p.plasturgie : undefined}
      metierInitial={u ? metierDe(sp.get('metier')) : p?.plasturgie ? 'plasturgie' : undefined}
    />
  )
}
