'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { Fleche } from './Icones'

/*
  « Travailler avec SIPPEC » : cinq services, une seule vitrine.
  À gauche la liste ; au survol ou au clic, la photo du service glisse doucement à droite
  et une carte blanche donne la preuve (un chiffre), le texte et le lien.
*/

export type ServiceAffiche = {
  id: string
  nom: string
  texte: string
  lien: string
  href: string
  image: string
  plan?: boolean
  valeur: string
  legende: string
}

export default function EquipeSippec({ services, label }: { services: ServiceAffiche[]; label: string }) {
  const [actif, setActif] = useState(0)
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null)

  const survoler = (i: number) => {
    if (minuterie.current) clearTimeout(minuterie.current)
    minuterie.current = setTimeout(() => setActif(i), 90)
  }
  const quitter = () => {
    if (minuterie.current) clearTimeout(minuterie.current)
  }

  const s = services[actif]
  return (
    <div className="v-equipe">
      <div role="tablist" aria-label={label} className="choix">
        {services.map((x, i) => (
          <button
            key={x.id}
            id={`equipe-${x.id}`}
            type="button"
            role="tab"
            aria-selected={i === actif}
            aria-controls="equipe-carte"
            onClick={() => setActif(i)}
            onMouseEnter={() => survoler(i)}
            onMouseLeave={quitter}
            onFocus={() => setActif(i)}
          >
            <span className="rang-service">{String(i + 1).padStart(2, '0')}</span>
            <span className="nom">{x.nom}</span>
            <span className="fl" aria-hidden="true">
              <Fleche className="size-4" />
            </span>
          </button>
        ))}
      </div>

      <div className="vitrine">
        <div className="photos" aria-hidden="true">
          {services.map((x, i) => (
            <figure key={x.id} data-actif={i === actif ? '1' : '0'} data-plan={x.plan ? '1' : '0'}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.image} alt="" loading="lazy" />
            </figure>
          ))}
        </div>

        <div key={s.id} id="equipe-carte" role="tabpanel" aria-labelledby={`equipe-${s.id}`} className="carte">
          <p className="preuve">
            <b>{s.valeur}</b>
            <span>{s.legende}</span>
          </p>
          <p className="texte">{s.texte}</p>
          <Link href={s.href} className="v-lien">
            {s.lien}
            <span className="fl">
              <Fleche />
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}
