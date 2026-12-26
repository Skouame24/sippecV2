'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

/**
  Hero de la page Peintures, façon Sapec : média plein écran, titre centré, une devise, un bouton.
  La vidéo (si elle existe) se lit muette en boucle, avec un bouton pause ; jamais en mouvement réduit
  ni en économie de données : l'image fixe suffit.
*/
export default function HeroPeinture({
  image,
  video,
  sur,
  titre,
  devise,
  action,
  actionHref,
  second,
  secondHref,
  compte,
  cadrage,
  decaler,
  voile,
  fond,
  t,
}: {
  image: string
  video?: string
  sur: string
  titre: string
  devise: string
  action: string
  actionHref: string
  second: string
  secondHref: string
  compte: string
  /** Point de cadrage de l'image fixe (object-position), quand le sujet n'est pas au centre */
  cadrage?: string
  /** Grand écran : image décalée vers la droite, quand le sujet passerait sous le titre (le seau de la page Peinture) */
  decaler?: boolean
  /** Opacité du voile encre sur l'image (0,42 par défaut) : plus fort sur une vidéo claire */
  voile?: number
  /**
   * Couleur de fond d'une image composée (mur uni) : sur téléphone, l'image entière passe en bas
   * et le texte se pose sur le mur, sans voile.
   */
  fond?: string
  t: { pause: string; lecture: string; defiler: string }
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [lecture, setLecture] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v || !video) return
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (nav.connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.src = video
    v.play()
      .then(() => setLecture(true))
      .catch(() => {})
  }, [video])

  const basculer = () => {
    const v = ref.current
    if (!v || !video) return
    if (!v.src) v.src = video
    if (v.paused) v.play().then(() => setLecture(true)).catch(() => {})
    else {
      v.pause()
      setLecture(false)
    }
  }

  return (
    <section className="hero-peinture" aria-labelledby="titre-univers" data-rail={sur} data-ton="sombre" data-scene="" data-decale={decaler || undefined} data-fond={fond ? '' : undefined} style={{ ...(voile !== undefined && { ['--voile' as string]: voile }), ...(fond && { ['--fond' as string]: fond }) }}>
      <div className="hero-peinture__media" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" fetchPriority="high" style={cadrage ? { objectPosition: cadrage } : undefined} />
        {video && <video ref={ref} poster={image} muted loop playsInline preload="none" data-lecture={lecture} />}
      </div>
      <div className="hero-peinture__texte">
        <p className="hero-peinture__sur">{sur}</p>
        <h1 id="titre-univers">{titre}</h1>
        <p className="hero-peinture__devise">{devise}</p>
        <div className="hero-peinture__actions">
          <a href={actionHref} className="hero-peinture__bouton">
            {action} <span aria-hidden="true">›</span>
          </a>
          <Link href={secondHref} className="hero-peinture__lien">
            {second}
          </Link>
        </div>
        <p className="hero-peinture__compte">{compte}</p>
      </div>
      <a href={actionHref} className="hero-peinture__defiler" aria-label={t.defiler}>
        <span aria-hidden="true" />
      </a>
      {video && (
        <button type="button" className="hero-peinture__pause" onClick={basculer} aria-pressed={!lecture}>
          {lecture ? t.pause : t.lecture}
        </button>
      )}
    </section>
  )
}
