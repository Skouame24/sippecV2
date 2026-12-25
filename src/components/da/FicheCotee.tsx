'use client'

import { useState } from 'react'

/** image : packshot centré ; photo : scène de chantier en plein cadre ; video : en boucle, sans son */
type Media = { type: 'image' | 'photo' | 'video'; src: string; poster?: string }

// Mêmes positions d'étiquettes que le spécimen de l'accueil, en % du cadre.
const POS = [
  { l: 70, t: 12, de: [60, 32], a: [69, 17] },
  { l: 76, t: 62, de: [71, 60], a: [75, 65] },
  { l: 5, t: 80, de: [33, 77], a: [20, 84] },
]

/**
  Fiche cotée d'un produit : le packshot sur fond blanc, légendé par trois données réelles de la fiche technique.
  Les autres photos et les vidéos s'ouvrent dans le même cadre, sans cotes.
*/
/** « 20 à 400 mm », « PN6 à PN25 » : ni « à » ni l'unité ne restent seuls en bout de ligne */
const insecable = (v: string) => v.replace(/ (à|ou|to|or) /g, '\u00a0$1\u00a0').replace(/ (mm|m|kg|L|m²|bar)\b/g, '\u00a0$1')

export default function FicheCotee({
  medias,
  nom,
  logo,
  cotes,
  libelles,
}: {
  medias: Media[]
  nom: string
  logo?: string
  cotes: [string, string][]
  libelles: { video: string; vue: string }
}) {
  const [i, setI] = useState(0)
  const courant = medias[i]
  const avecCotes = i === 0 && courant?.type === 'image' && cotes.length > 0
  const donnees = avecCotes ? cotes.slice(0, 3) : []

  return (
    <div>
      <figure className="specimen fiche m-0 aspect-square max-md:aspect-[4/5]">
        {/* Le nom n'est plus répété sur le visuel : il est juste à côté, dans le titre de la page */}
        {!courant ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo ?? '/marque/logo-sippec.svg'} alt="" className="!w-[44%] !h-[30%]" />
        ) : courant.type === 'photo' ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={courant.src}
            src={courant.src}
            alt={`${nom}, ${libelles.vue} ${i + 1}`}
            className="animate-[fondu_220ms_var(--ease-rigide)_both] !inset-0 !left-0 !top-0 !w-full !h-full !object-cover !transform-none"
          />
        ) : courant.type === 'video' ? (
          <video key={courant.src} src={courant.src} poster={courant.poster} autoPlay muted loop playsInline controls className="absolute inset-0 size-full object-cover" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={courant.src}
            src={courant.src}
            alt={`${nom}, ${libelles.vue} ${i + 1}`}
            className={`animate-[fondu_220ms_var(--ease-rigide)_both] ${avecCotes ? '' : '!w-[78%] !h-[74%]'}`}
          />
        )}
        {donnees.length > 0 && (
          <>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {donnees.map((_, k) => (
                <g key={k}>
                  <line x1={POS[k].de[0]} y1={POS[k].de[1]} x2={POS[k].a[0]} y2={POS[k].a[1]} />
                  <circle cx={POS[k].de[0]} cy={POS[k].de[1]} r=".6" fill="#1A1C1F" />
                </g>
              ))}
            </svg>
            {donnees.map((d, k) => (
              <div key={k} className="etiq" style={{ left: `${POS[k].l}%`, top: `${POS[k].t}%` }}>
                <b>{insecable(d[0])}</b>
                {d[1]}
              </div>
            ))}
          </>
        )}
        {logo && courant && courant.type !== 'photo' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt="" className="logo-fiche" />
        )}
      </figure>

      {medias.length > 1 && (
        <ul className="mt-3 m-0 p-0 list-none flex gap-2 overflow-x-auto sans-barre pb-1">
          {medias.map((m, k) => (
            <li key={m.src} className="shrink-0">
              <button
                type="button"
                aria-pressed={k === i}
                aria-label={m.type === 'video' ? libelles.video : `${libelles.vue} ${k + 1}`}
                onClick={() => setI(k)}
                className={`relative block size-[72px] rounded-[12px] overflow-hidden bg-blanc transition-shadow duration-200 ${
                  k === i ? 'shadow-[inset_0_0_0_2px_var(--color-encre)]' : 'shadow-[inset_0_0_0_1px_var(--color-trait)] hover:shadow-[inset_0_0_0_1.5px_var(--color-encre)]'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.type === 'video' ? m.poster : m.src}
                  alt=""
                  loading="lazy"
                  className={m.type === 'image' ? 'size-full object-contain p-1.5 mix-blend-multiply' : 'size-full object-cover'}
                />
                {m.type === 'video' && (
                  <span className="absolute inset-0 grid place-items-center bg-encre/40">
                    <svg viewBox="0 0 24 24" className="size-6 text-platre" aria-hidden="true">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
                    </svg>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
