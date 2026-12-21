import type { ReactNode } from 'react'
import Fil from './Fil'
import RailSections from '@/components/peinture/RailSections'
import ScenesPeinture from '@/components/peinture/ScenesPeinture'

/**
  En-tête des pages intérieures, dans le langage des pages métier (refonte du 20/12/2026) :
  fond blanc, petit sur-titre orange en capitales espacées, grand titre encre dont les mots montent l'un après l'autre,
  chapeau et actions calés en bas à droite, filet encre.
  Avec visuel :
  - « bande » (défaut) : la photo passe sous le texte, sur toute la largeur du conteneur. Elle s'ouvre à l'arrivée,
    puis se recadre doucement au défilement (pas en mouvement réduit). Pour les images d'au moins 1 000 px de large.
  - « cote » : la photo reste à droite, pour les images trop petites pour une bande (moins de 1 000 px).
  « souligne » est gardé pour compatibilité : le titre n'a plus de mot en couleur (une seule couleur vive par écran).
*/

function Titre({ titre }: { titre: string }) {
  const mots = titre.split(' ')
  return (
    <h1 className="entete-page__titre">
      {mots.map((m, k) => (
        <span key={k}>
          <span className="entete-page__mot" style={{ ['--m' as string]: k }}>
            {m}
          </span>
          {k < mots.length - 1 ? ' ' : ''}
        </span>
      ))}
    </h1>
  )
}

export default function EnTete({
  fil,
  filLabel,
  sur,
  titre,
  intro,
  image,
  format = 'bande',
  cadrage,
  actions,
  enfants,
}: {
  fil: { href?: string; nom: string }[]
  filLabel: string
  /** Petit sur-titre au-dessus du titre (ex. « Services · Devis gratuit ») */
  sur?: string
  titre: string
  souligne?: string | false
  intro?: string
  image?: string
  format?: 'bande' | 'cote'
  /** object-position de la photo (ex. « 50% 30% ») */
  cadrage?: string
  actions?: ReactNode
  enfants?: ReactNode
}) {
  const cote = Boolean(image) && format === 'cote'
  const photo = image && (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image}
      alt=""
      fetchPriority="high"
      style={cadrage ? { objectPosition: cadrage } : undefined}
    />
  )
  const bande = Boolean(image) && !cote
  return (
    <>
      <RailSections />
      <ScenesPeinture />
      <section
        className="entete-page"
        data-rail={fil[fil.length - 1]?.nom ?? titre}
        data-ton="clair"
        data-format={cote ? 'cote' : undefined}
        /* Avec une bande photo, l'en-tête dépasse l'écran : il s'épingle et s'efface quand la section suivante monte */
        data-scene={bande ? '' : undefined}
      >
        <div className="conteneur">
          <Fil label={filLabel} etapes={fil} />
          <div className="entete-page__corps">
            <div className="entete-page__texte">
              {sur && <p className="entete-page__sur">{sur}</p>}
              <Titre titre={titre} />
            </div>
            {(intro || actions) && (
              <div className="entete-page__cote">
                {intro && <p className="entete-page__intro">{intro}</p>}
                {actions && (
                  <div className="entete-page__actions">{actions}</div>
                )}
              </div>
            )}
            {cote && <div className="entete-page__photo">{photo}</div>}
          </div>
          {enfants}
        </div>
        {bande && (
          <div className="conteneur">
            <div className="entete-page__visuel">{photo}</div>
          </div>
        )}
      </section>
    </>
  )
}
