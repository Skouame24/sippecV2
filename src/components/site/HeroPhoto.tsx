import type { ReactNode } from 'react'
import Fil from './Fil'

/**
  Début de page avec une vraie photo (demande du 26/12/2026 : les pages secondaires ne doivent plus se ressembler).
  - « coupe » : écran coupé en deux, texte sur fond bleu SIPPEC à gauche, photo à droite jusqu'au bord de l'écran.
  - « pleine » : photo sur toute la largeur, bloc blanc en bas à gauche (placé sous les visages : régler `cadrage`).
  Pas de rail de sections à gauche sur ces pages (il n'est monté que par EnTete).
  Aucune animation : le texte est là tout de suite.
*/
export default function HeroPhoto({
  variante,
  fil,
  filLabel,
  sur,
  titre,
  texte,
  actions,
  image,
  cadrage,
  note,
}: {
  variante: 'coupe' | 'pleine'
  fil: { href?: string; nom: string }[]
  filLabel: string
  sur?: string
  titre: string
  texte?: string
  actions?: ReactNode
  image: string
  /** object-position de la photo */
  cadrage?: string
  /** Petite ligne sous les boutons (ex. le numéro de téléphone) */
  note?: ReactNode
}) {
  const photo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt="" fetchPriority="high" style={cadrage ? { objectPosition: cadrage } : undefined} />
  )

  if (variante === 'coupe')
    return (
      <section className="hero-photo hero-photo--coupe" data-ton="sombre">
        <div className="hero-photo__panneau">
          <Fil etapes={fil} label={filLabel} clair />
          <div className="hero-photo__texte">
            {sur && <p className="hero-photo__sur">{sur}</p>}
            <h1 className="hero-photo__titre">{titre}</h1>
            {texte && <p className="hero-photo__chapo">{texte}</p>}
            {actions && <div className="hero-photo__actions">{actions}</div>}
            {note && <p className="hero-photo__note">{note}</p>}
          </div>
        </div>
        <div className="hero-photo__image">{photo}</div>
      </section>
    )

  return (
    <section className="hero-photo hero-photo--pleine" data-ton="clair">
      <div className="hero-photo__cadre">
        <div className="hero-photo__image">{photo}</div>
        <div className="conteneur hero-photo__calage">
          <div className="hero-photo__bloc">
            <Fil etapes={fil} label={filLabel} />
            {sur && <p className="hero-photo__sur">{sur}</p>}
            <h1 className="hero-photo__titre">{titre}</h1>
            {texte && <p className="hero-photo__chapo">{texte}</p>}
            {actions && <div className="hero-photo__actions">{actions}</div>}
          </div>
        </div>
      </div>
    </section>
  )
}
