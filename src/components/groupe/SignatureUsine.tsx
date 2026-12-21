'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/*
  Ouverture de la page Groupe : le chiffre signature « 50 000 m² » en très grand sur fond blanc,
  et le complexe filmé du ciel à travers les lettres (un calque blanc en mode « screen » : le blanc
  reste blanc, le noir des lettres laisse voir la vidéo).
  Au défilement (grand écran, mouvement autorisé), le calque s'agrandit puis s'efface : le chiffre
  s'ouvre sur la vue aérienne plein cadre, et la phrase « Tout sort d'ici » apparaît.
  Mouvement réduit, économie de données ou téléphone : image fixe, rien n'est épinglé.
*/
export default function SignatureUsine({
  video,
  image,
  chiffre,
  sur,
  titre,
  legende,
  revelation,
  children,
  t,
}: {
  video: string
  image: string
  chiffre: string
  sur: string
  titre: string
  legende: string
  /** Phrase qui apparaît sur la vue aérienne, une fois le chiffre ouvert */
  revelation: string
  children?: ReactNode
  t: { pause: string; lecture: string }
}) {
  const racine = useRef<HTMLElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const [mode, setMode] = useState<'fixe' | 'film'>('fixe')
  const [lecture, setLecture] = useState(true)

  useEffect(() => {
    const el = racine.current
    if (!el) return
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const eco = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    const grand = window.matchMedia('(min-width: 768px)').matches
    if (reduit || eco || !grand) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- préférences du navigateur (mouvement, données, largeur), lues au montage seulement
    setMode('film')

    let raf = 0
    const maj = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const course = Math.max(1, r.height - window.innerHeight)
      const p = Math.min(1, Math.max(0, -r.top / course))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const demander = () => {
      if (!raf) raf = requestAnimationFrame(maj)
    }
    maj()
    window.addEventListener('scroll', demander, { passive: true })
    window.addEventListener('resize', demander)
    // La vidéo ne joue que si la scène est à l'écran (une seule vidéo à la fois sur la page)
    const io = new IntersectionObserver(([e]) => {
      const v = film.current
      if (!v) return
      if (e.isIntersecting && v.dataset.pause !== 'true') v.play().catch(() => {})
      else v.pause()
    })
    io.observe(el)
    return () => {
      window.removeEventListener('scroll', demander)
      window.removeEventListener('resize', demander)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const basculer = () => {
    const v = film.current
    if (!v) return
    if (v.paused) {
      v.dataset.pause = 'false'
      v.play().catch(() => {})
      setLecture(true)
    } else {
      v.dataset.pause = 'true'
      v.pause()
      setLecture(false)
    }
  }

  /* « 50 000 » et « m² » séparés : sur téléphone, l'unité passe à la ligne pour garder un chiffre lisible */
  const [, valeur = chiffre, unite = ''] = /^(.*?)\s*(m²|m2)?$/u.exec(chiffre) ?? []

  return (
    <section ref={racine} className="signature-usine" data-mode={mode} aria-labelledby="titre-groupe" data-rail={sur} data-ton="clair">
      <div className="signature-usine__scene">
        <div className="signature-usine__media" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" fetchPriority="high" />
          {mode === 'film' && <video ref={film} src={video} poster={image} muted loop playsInline autoPlay preload="auto" />}
        </div>
        <div className="signature-usine__masque" aria-hidden="true">
          <span>
            {valeur}
            {unite && <span className="signature-usine__unite"> {unite}</span>}
          </span>
        </div>
        <div className="signature-usine__texte">
          <p className="signature-usine__sur">{sur}</p>
          <p className="sr-only">
            {chiffre} {legende}
          </p>
          <div className="signature-usine__espace" aria-hidden="true" />
          <p className="signature-usine__legende" aria-hidden="true">
            {legende}
          </p>
          <h1 id="titre-groupe">{titre}</h1>
          {children}
        </div>
        <p className="signature-usine__revelation" aria-hidden="true">
          {revelation}
        </p>
        {mode === 'film' && (
          <button type="button" className="signature-usine__pause" onClick={basculer} aria-pressed={!lecture}>
            {lecture ? t.pause : t.lecture}
          </button>
        )}
      </div>
    </section>
  )
}
