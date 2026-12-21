'use client'

import Link from 'next/link'
import { useState } from 'react'

export type GestePeinture = {
  id: string
  geste: string
  titre: string
  texte: string
  produit: string
  image: string
  href: string
}

const COULEURS = [
  { fond: '#0a5195', encre: '#ffffff' },
  { fond: '#e64f21', encre: '#ffffff' },
  { fond: '#08785d', encre: '#ffffff' },
  { fond: '#d9a51b', encre: '#101b2c' },
]

export default function StoryPeinture({
  gestes,
  etapesLabel,
  voir,
}: {
  gestes: GestePeinture[]
  etapesLabel: string
  voir: string
}) {
  const [active, setActive] = useState(0)
  const geste = gestes[active]
  const couleur = COULEURS[active % COULEURS.length]

  return (
    <div
      className="peinture-story"
      style={{ ['--story-fond' as string]: couleur.fond, ['--story-encre' as string]: couleur.encre }}
    >
      <div className="peinture-story__panneau">
        <div className="peinture-story__texte" aria-live="polite">
          <p className="peinture-story__etape">
            <span>{String(active + 1).padStart(2, '0')}</span>
            {geste.geste}
          </p>
          <h3 key={geste.id}>{geste.titre}</h3>
          <p className="peinture-story__description">{geste.texte}</p>
          <Link className="peinture-story__produit" href={geste.href}>
            <span>{voir}</span>
            <b>{geste.produit}</b>
            <span className="peinture-story__fleche" aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="peinture-story__visuel" aria-hidden="true">
          {gestes.map((item, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={item.id}
              src={item.image}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
              data-actif={index === active}
            />
          ))}
          <span className="peinture-story__index">
            {String(active + 1).padStart(2, '0')} <i>/</i> {String(gestes.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="peinture-story__etapes" role="group" aria-label={etapesLabel}>
        {gestes.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <b>{item.geste}</b>
          </button>
        ))}
      </div>
    </div>
  )
}
