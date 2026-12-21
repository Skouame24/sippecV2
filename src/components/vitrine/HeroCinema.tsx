'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'

/*
  Grand écran d'accueil : une diapositive par univers, vidéo ou photo plein cadre,
  accroche en très grand, onglets numérotés qui se remplissent, et une carte de chiffres
  qui déborde sur la section suivante.
  Défilement automatique (7 s), en pause au survol, au focus, ou sur demande (bouton pause).
  Mouvement réduit : pas de défilement automatique ni de zoom lent.
*/

export type DiapoAffichee = {
  id: string
  ton: 'sombre' | 'clair'
  libelle: string
  titre: [string, string]
  texte: string
  video?: string
  image: string
  cadrage?: string
  href: string
  cta: string
}

export type Chiffre = { valeur: string; legende: string }

const DUREE = 7000

export default function HeroCinema({
  diapos,
  chiffres,
  devis,
  textes,
}: {
  diapos: DiapoAffichee[]
  chiffres: Chiffre[]
  devis: { href: string; label: string }
  textes: { pause: string; lecture: string; precedent: string; suivant: string; region: string }
}) {
  const [actif, setActif] = useState(0)
  // Le grand écran défile tout seul, même sous la souris : seul le bouton pause l'arrête
  const [arret, setArret] = useState(false)
  const [focus, setFocus] = useState(false)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const n = diapos.length

  const aller = useCallback((i: number) => setActif(((i % n) + n) % n), [n])

  // Minuterie en JS (et non fin d'animation CSS) : elle marche aussi quand Windows coupe les animations
  const pause = arret || focus
  useEffect(() => {
    if (pause) return
    const id = setTimeout(() => setActif((a) => (a + 1) % n), DUREE)
    return () => clearTimeout(id)
  }, [actif, pause, n])

  // Seule la vidéo de la diapositive active joue
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    const econome = nav.connection?.saveData
    videos.current.forEach((v, i) => {
      if (!v) return
      if (i === actif && !econome) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src
        v.currentTime = 0
        v.play().catch(() => {})
      } else v.pause()
    })
  }, [actif])

  // L'en-tête se fait transparent au-dessus du grand écran, en clair ou en sombre selon la diapositive
  useEffect(() => {
    document.documentElement.dataset.hero = diapos[actif].ton
  }, [actif, diapos])
  useEffect(() => () => void delete document.documentElement.dataset.hero, [])

  const d = diapos[actif]

  return (
    <section
      className="h-cine"
      data-ton={d.ton}
      aria-roledescription="carousel"
      aria-label={textes.region}
      // Au clavier, le défilement attend que le focus quitte le grand écran
      onFocus={(e) => e.target.matches(':focus-visible') && setFocus(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocus(false)}
    >
      <div className="h-cine-cadre">
        {diapos.map((s, i) => (
          <div
            key={s.id}
            className="h-cine-diapo"
            data-actif={i === actif}
            data-ton={s.ton}
            data-u={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${n}, ${s.libelle}`}
            aria-hidden={i !== actif}
            inert={i !== actif}
          >
            <div className="media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt="" style={{ objectPosition: s.cadrage }} fetchPriority={i === 0 ? 'high' : 'low'} />
              {s.video && (
                <video
                  ref={(el) => {
                    videos.current[i] = el
                  }}
                  data-src={s.video}
                  poster={s.image}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  style={{ objectPosition: s.cadrage }}
                />
              )}
            </div>
            <div className="voile" />

            <div className="contenu v-conteneur">
              <p className="sur">
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                {s.libelle}
              </p>
              <h2 className="titre">
                <span className="ligne">
                  <span style={{ ['--d' as string]: '80ms' }}>{s.titre[0]}</span>
                </span>
                <span className="ligne">
                  <span style={{ ['--d' as string]: '200ms' }}>
                    <em>{s.titre[1]}</em>
                  </span>
                </span>
              </h2>
              <p className="texte">{s.texte}</p>
              <div className="actions">
                <Link href={s.href} className="btn h-cine-btn">
                  {s.cta}
                  <svg viewBox="0 0 20 20" className="size-[18px]" aria-hidden="true">
                    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link href={devis.href} className="btn h-cine-btn-trait">
                  {devis.label}
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Onglets numérotés, flèches et pause */}
        <div className="h-cine-barre v-conteneur">
          <div className="onglets" role="tablist" aria-label={textes.region}>
            {diapos.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === actif}
                className="onglet"
                onClick={() => aller(i)}
              >
                <span className="trait">
                  <span
                    key={`${actif}-${i}-${pause}`}
                    className="plein"
                    data-etat={i < actif ? 'fait' : i === actif ? 'cours' : 'avant'}
                    style={{ animationDuration: `${DUREE}ms`, animationPlayState: pause ? 'paused' : 'running' }}
                  />
                </span>
                <span className="nom">
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span>{s.libelle}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="fleches">
            <button type="button" onClick={() => setArret(!arret)} aria-label={arret ? textes.lecture : textes.pause} aria-pressed={arret}>
              {arret ? (
                <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                  <path d="M6.5 4.5v11l9-5.5Z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                  <path d="M6.5 4.5v11M13.5 4.5v11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              )}
            </button>
            <button type="button" onClick={() => aller(actif - 1)} aria-label={textes.precedent}>
              <svg viewBox="0 0 20 20" className="size-[18px]" aria-hidden="true">
                <path d="M16 10H5M9 5.5 4.5 10 9 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" onClick={() => aller(actif + 1)} aria-label={textes.suivant}>
              <svg viewBox="0 0 20 20" className="size-[18px]" aria-hidden="true">
                <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Carte de chiffres, à cheval sur la section suivante */}
      <div className="h-cine-chiffres v-conteneur">
        <ul>
          {chiffres.map((c) => (
            <li key={c.legende}>
              <b>
                {c.valeur.replace(/\s*m²$/, '')}
                {/m²$/.test(c.valeur) && <small> m²</small>}
              </b>
              <span>{c.legende}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
