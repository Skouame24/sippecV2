'use client'

import Link from 'next/link'
import { useState } from 'react'

export type ArticleSpecimen = {
  nom: string
  famille: string
  href: string
  image?: string
  /** Valeur montrée à droite de la ligne d'index */
  valeur?: string
  /** Jusqu'à trois données réelles de la fiche technique : [valeur, légende] */
  donnees: [string, string][]
}

// Position des étiquettes et de leurs traits de rappel, en % du spécimen.
const POS = [
  { l: 70, t: 13, de: [58, 34], a: [69, 18] },
  { l: 76, t: 60, de: [69, 58], a: [75, 63] },
  { l: 5, t: 79, de: [35, 76], a: [21, 83] },
]

/** Fiche cotée : l'index des produits à droite, le spécimen à gauche, coté avec les données de la fiche. */
export default function Specimen({ articles, inverse = false }: { articles: ArticleSpecimen[]; inverse?: boolean }) {
  const [i, setI] = useState(0)
  const a = articles[i] ?? articles[0]
  if (!a) return null
  const donnees = a.donnees.slice(0, 3)
  return (
    <div className={`grid gap-[var(--gouttiere)] md:grid-cols-2 items-stretch ${inverse ? 'md:[&>figure]:order-2' : ''}`}>
      <figure className="specimen m-0 max-md:min-h-[380px]">
        <p className="nom-specimen">{a.nom}</p>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {donnees.map((_, k) => (
            <g key={k}>
              <line x1={POS[k].de[0]} y1={POS[k].de[1]} x2={POS[k].a[0]} y2={POS[k].a[1]} />
              <circle cx={POS[k].de[0]} cy={POS[k].de[1]} r=".6" fill="#1A1C1F" />
            </g>
          ))}
        </svg>
        {a.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={a.image} src={a.image} alt="" className="animate-[fondu_220ms_var(--ease-rigide)_both]" />
        )}
        {donnees.map((d, k) => (
          <div key={k} className="etiq" style={{ left: `${POS[k].l}%`, top: `${POS[k].t}%` }}>
            <b>{d[0]}</b>
            {d[1]}
          </div>
        ))}
      </figure>
      <ul className="index self-start">
        {articles.map((x, k) => (
          <li key={x.href} className={k === i ? 'actif' : ''}>
            <Link href={x.href} className="ligne" onPointerEnter={() => setI(k)} onFocus={() => setI(k)}>
              <span className="nom">{x.nom}</span>
              <span className="fam">{x.famille}</span>
              {x.valeur && <span className="val">{x.valeur}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
