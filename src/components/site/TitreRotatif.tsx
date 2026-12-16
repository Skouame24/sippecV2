'use client'

import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { usePause, useMouvementReduit, useVisible } from './pause'

/**
 * Titre d'accueil : une ligne fixe, puis une destination qui change toutes les trois secondes.
 * Les mots montent de leur fente, le coup de rouleau orange passe dessous, puis tout repart vers le haut.
 * S'arrête hors de l'écran, au survol, sur la pause générale et en mouvement réduit.
 * Des copies invisibles de chaque phrase, empilées sous le titre, lui gardent la hauteur de la plus longue :
 * le contenu en dessous ne saute pas quand une phrase passe sur deux lignes.
 */
export default function TitreRotatif({ id, debut, pour, phrases }: { id: string; debut: string; pour: string; phrases: string[] }) {
  const [i, setI] = useState(0)
  const [sortie, setSortie] = useState(false)
  const [survol, setSurvol] = useState(false)
  const zone = useRef<HTMLHeadingElement>(null)
  const visible = useVisible(zone)
  const pause = usePause()
  const reduit = useMouvementReduit()

  useEffect(() => {
    if (pause || reduit || survol || !visible) return
    const a = window.setTimeout(() => setSortie(true), 3000)
    const b = window.setTimeout(() => {
      setSortie(false)
      setI((n) => (n + 1) % phrases.length)
    }, 3400)
    return () => {
      window.clearTimeout(a)
      window.clearTimeout(b)
    }
  }, [i, pause, reduit, survol, visible, phrases.length])

  const mots = (p: string) =>
    p.split(' ').map((m, k, t) => (
      <Fragment key={k}>
        <span className="masque">
          <span style={{ '--k': k } as CSSProperties}>{m}</span>
        </span>
        {k < t.length - 1 ? ' ' : null}
      </Fragment>
    ))

  return (
    <div className="titre-pile">
      <h1 ref={zone} id={id} className="titre-hero" onPointerEnter={() => setSurvol(true)} onPointerLeave={() => setSurvol(false)}>
        <span>{debut}</span>
        <span>
          {pour}{' '}
          <span key={i} className={`rotatif ${sortie ? 'sort' : ''}`}>
            <span className="rouleau" aria-hidden="true" />
            {mots(phrases[i])}
          </span>
        </span>
      </h1>
      {phrases.map((p, k) => (
        <div key={k} className="titre-hero fantome" aria-hidden="true">
          <span>{debut}</span>
          <span>
            {pour} <span className="rotatif">{mots(p)}</span>
          </span>
        </div>
      ))}
    </div>
  )
}
