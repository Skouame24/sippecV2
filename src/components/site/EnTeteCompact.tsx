import type { ReactNode } from 'react'
import Fil from './Fil'

/**
  En-tête court (26/12/2026) pour les pages où l'on vient faire quelque chose : catalogue, outils, solutions.
  Titre réduit sur une ligne, phrase d'appui à droite, puis tout de suite le contenu utile (`enfants`).
  Pas d'animation : le texte est là immédiatement.
*/
export default function EnTeteCompact({
  fil,
  filLabel,
  sur,
  titre,
  intro,
  actions,
  enfants,
}: {
  fil: { href?: string; nom: string }[]
  filLabel: string
  sur?: string
  titre: string
  intro?: string
  actions?: ReactNode
  enfants?: ReactNode
}) {
  return (
    <section className="entete-compact" data-ton="clair">
      <div className="conteneur">
        <Fil etapes={fil} label={filLabel} />
        <div className="entete-compact__ligne">
          <div>
            {sur && <p className="entete-compact__sur">{sur}</p>}
            <h1 className="entete-compact__titre">{titre}</h1>
          </div>
          {(intro || actions) && (
            <div className="entete-compact__appui">
              {intro && <p className="m-0">{intro}</p>}
              {actions && <div className="entete-compact__actions">{actions}</div>}
            </div>
          )}
        </div>
        {enfants}
      </div>
    </section>
  )
}
