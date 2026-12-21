'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import VideoLecteur from '@/components/site/VideoLecteur'

export type Film = { src: string; poster: string; duree: string; nom: string; href: string }

/*
  Les films du catalogue plasturgie (kakemonos verticaux), en rangée.
  Une seule vidéo joue à la fois sur la page : lancer un film met les autres en pause.
*/
export default function FilmsCatalogue({
  films,
  sur,
  titre,
  texte,
  lire,
  fiche,
  note,
  rail,
}: {
  films: Film[]
  sur: string
  titre: string
  texte: string
  lire: string
  fiche: string
  note: string
  rail: string
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const zone = ref.current
    if (!zone) return
    const surLecture = (e: Event) => {
      document.querySelectorAll('video').forEach((v) => {
        if (v !== e.target && !v.paused) v.pause()
      })
    }
    // « play » ne remonte pas : on l'écoute en phase de capture
    zone.addEventListener('play', surLecture, true)
    return () => zone.removeEventListener('play', surLecture, true)
  }, [])

  return (
    <section ref={ref} className="films-catalogue" aria-labelledby="titre-films" data-rail={rail} data-ton="clair" data-scene="">
      <div className="conteneur">
        <header className="chantier__tete">
          <p className="chantier__sur" data-revele="">
            {sur}
          </p>
          <h2 id="titre-films" data-revele="" style={{ ['--i' as string]: 1 }}>
            {titre}
          </h2>
          <p className="chantier__texte" data-revele="" style={{ ['--i' as string]: 2 }}>
            {texte}
          </p>
        </header>
        <ul className="films-catalogue__liste" data-revele="" style={{ ['--i' as string]: 3 }}>
          {films.map((f) => (
            <li key={f.src}>
              <div className="film-kakemono">
                <VideoLecteur src={f.src} poster={f.poster} titre={f.nom} lire={lire} />
              </div>
              <p className="films-catalogue__nom">
                <Link href={f.href} className="cible">
                  {f.nom}
                </Link>
                <span className="num">{f.duree}</span>
              </p>
              <Link href={f.href} className="films-catalogue__fiche cible">
                {fiche} <span aria-hidden="true">›</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="films-catalogue__note">{note}</p>
      </div>
    </section>
  )
}
