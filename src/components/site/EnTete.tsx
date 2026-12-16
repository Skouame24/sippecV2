import type { ReactNode } from 'react'
import Fil from './Fil'

/**
  En-tête des pages intérieures : fil d'Ariane, titre en Khand, chapeau et actions.
  Sans visuel, le titre prend huit colonnes et le chapeau se cale en bas à droite ;
  avec visuel, la photo occupe les cinq colonnes de droite (images d'origine en 600 à 1400 px : jamais en pleine largeur).
  Un coup de rouleau orange passe sous un mot du titre : le dernier par défaut, ou celui donné dans « souligne ».
*/

function Titre({ titre, souligne, className }: { titre: string; souligne?: string | false; className: string }) {
  const cible = souligne === false ? '' : souligne ?? titre.split(' ').pop() ?? ''
  const k = cible ? titre.lastIndexOf(cible) : -1
  if (k < 0) return <h1 className={className}>{titre}</h1>
  return (
    <h1 className={className}>
      {titre.slice(0, k)}
      <span className="souligne">
        <span className="rouleau" aria-hidden="true" />
        <span>{cible}</span>
      </span>
      {titre.slice(k + cible.length)}
    </h1>
  )
}
export default function EnTete({
  fil,
  filLabel,
  titre,
  souligne,
  intro,
  image,
  actions,
  enfants,
}: {
  fil: { href?: string; nom: string }[]
  filLabel: string
  titre: string
  souligne?: string | false
  intro?: string
  image?: string
  actions?: ReactNode
  enfants?: ReactNode
}) {
  return (
    <section className="conteneur pt-7 lg:pt-9 pb-[clamp(48px,6vw,88px)]">
      <Fil label={filLabel} etapes={fil} />
      {image ? (
        <div className="grille items-end mt-[clamp(32px,5vw,80px)]">
          <div className="lg:col-span-7">
            <Titre titre={titre} souligne={souligne} className="t-page m-0" />
            {intro && <p className="chapo m-0 mt-7">{intro}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
            {enfants}
          </div>
          <div className="lg:col-span-5 max-lg:mt-10 relative aspect-[4/3] overflow-hidden rounded-[22px] bg-voile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          </div>
        </div>
      ) : (
        <>
          <div className="grille items-start mt-[clamp(32px,5vw,80px)]">
            <Titre titre={titre} souligne={souligne} className="t-page m-0 lg:col-span-8" />
            {(intro || actions) && (
              <div className="lg:col-span-4 max-lg:mt-6">
                {intro && <p className="chapo m-0">{intro}</p>}
                {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
              </div>
            )}
          </div>
          {enfants}
        </>
      )}
    </section>
  )
}
