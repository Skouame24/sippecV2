'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { useEffect, useId, useRef, useState } from 'react'
import { useScene } from './useScene'
import Repli from './Repli'
import { usePause, useMouvementReduit, useVisible } from '@/components/site/pause'

export type Couche = { nom: string; texte: string; href?: string }

/**
 * Signature 3 : le mur éclaté, du parpaing à la peinture. Chaque couche est un produit SIPPEC.
 * À l'arrivée, le mur se présente seul, couche après couche (barre de progression sous la couche en cours) ;
 * dès qu'on survole une couche ou qu'on touche la réglette, on reprend la main.
 */
export default function MurEclate({
  couches,
  textes,
  children,
}: {
  couches: Couche[]
  textes: { ecart: string; label: string }
  children?: ReactNode
}) {
  const [actif, setActif] = useState(-1)
  const [auto, setAuto] = useState(true)
  const reglette = useRef<HTMLInputElement>(null)
  const id = useId()
  const { zone, instance } = useScene((el, m) =>
    m.monterMur(el, {
      surEcart: (v: number) => {
        if (reglette.current) reglette.current.value = String(Math.round(v * 100))
      },
    }),
  )
  const visible = useVisible(zone)
  const pause = usePause()
  const reduit = useMouvementReduit()
  const demo = auto && !reduit

  const activer = (i: number) => {
    setActif(i)
    instance.current?.activer(i)
  }
  const prendreLaMain = () => setAuto(false)

  // première couche peu après l'arrivée à l'écran ; ensuite, la fin de chaque barre passe à la suivante
  useEffect(() => {
    if (!demo || !visible || pause || actif >= 0) return
    const t = window.setTimeout(() => {
      setActif(0)
      instance.current?.activer(0)
    }, 1100)
    return () => window.clearTimeout(t)
  }, [demo, visible, pause, actif, instance])

  return (
    <div className="grille items-start">
      <div ref={zone} className="scene-mur lg:col-span-7 max-lg:-mx-[var(--marge)]" role="img" aria-label={textes.label}>
        <Repli nom="mur" />
        <canvas aria-hidden="true" />
        <div data-reperes="" className="absolute inset-0 pointer-events-none" />
      </div>
      <div className="lg:col-span-5 max-lg:mt-6">
        {children}
        <ol
          className={`couches${demo ? ' auto' : ''}${!visible || pause ? ' arrete' : ''}`}
          onAnimationEnd={(e) => {
            if (demo && e.animationName === 'barre-progres') activer((actif + 1) % couches.length)
          }}
        >
          {couches.map((c, i) => (
            <li
              key={c.nom}
              className={actif === i ? 'actif' : ''}
              onPointerEnter={() => {
                prendreLaMain()
                activer(i)
              }}
              onPointerLeave={() => activer(-1)}
              onFocus={() => {
                prendreLaMain()
                activer(i)
              }}
              onBlur={() => activer(-1)}
            >
              <span className="n" aria-hidden="true">
                {i + 1}
              </span>
              <b>{c.href ? <Link href={c.href}>{c.nom}</Link> : c.nom}</b>
              <span>{c.texte}</span>
            </li>
          ))}
        </ol>
        <div className="curseur">
          <label htmlFor={id}>{textes.ecart}</label>
          <input
            ref={reglette}
            id={id}
            type="range"
            className="reglette"
            min={0}
            max={100}
            defaultValue={0}
            onInput={(e) => {
              prendreLaMain()
              instance.current?.regler(Number(e.currentTarget.value) / 100)
            }}
          />
        </div>
      </div>
    </div>
  )
}
