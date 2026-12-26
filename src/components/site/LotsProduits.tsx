'use client'

import { useId, useState } from 'react'

/**
  Catalogue sur téléphone : les produits arrivent par lots de 12 (tour du 26/12, version 3).
  Toutes les cartes restent dans la page (moteurs de recherche, impression) ; seules celles au-delà
  du lot sont masquées, et uniquement sous 1024 px. Sur grand écran, tout s'affiche d'emblée.
*/
export default function LotsProduits({ total, lot = 12, textes, children }: { total: number; lot?: number; textes: { plus: string; reste: string }; children: React.ReactNode }) {
  const [n, setN] = useState(lot)
  const id = useId().replace(/:/g, '')
  const reste = Math.max(0, total - n)
  return (
    <div id={`lots-${id}`}>
      {reste > 0 && <style>{`@media (max-width: 1023px) { #lots-${id} .grille-produits > li:nth-child(n + ${n + 1}) { display: none; } }`}</style>}
      {children}
      {reste > 0 && (
        <div className="lg:hidden mt-8 flex flex-col items-center gap-2">
          <button type="button" className="btn btn-trait" onClick={() => setN((x) => x + lot)}>
            {textes.plus.replace('{n}', String(Math.min(lot, reste)))}
          </button>
          <p className="m-0 text-[14px] second">{textes.reste.replace('{n}', String(reste))}</p>
        </div>
      )}
    </div>
  )
}
