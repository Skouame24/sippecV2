'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import IconeService from './IconeService'

export type Outil = { id: string; nom: string; texte: string; href: string }
export type TextesAtelier = {
  question: string
  interieur: string
  exterieur: string
  surface: string
  couches: string
  produit: string
  fiche: string
  telecharger: string
  formes: string
  reponse: string
  controle: string
}

/* Inclinaison et profondeur de chaque carte (la profondeur règle le décalage avec la souris) */
const POSE: Record<string, { r: number; z: number }> = {
  trouver: { r: -1.6, z: 1.1 },
  calculette: { r: 1.1, z: 0.6 },
  simulateur: { r: -0.9, z: 1.3 },
  documents: { r: 2, z: 0.9 },
  academie: { r: -1, z: 0.5 },
  configurateur: { r: 1.4, z: 1.2 },
  garanties: { r: -1.7, z: 0.8 },
}

const TEINTES = ['#EBC3A1', '#C9D8C5', '#F2E6C9', '#B9C7D6', '#E4AEA9', '#D9D4CC']

/** Le petit aperçu d'interface de chaque outil (décoratif : le lien porte déjà le nom et le texte) */
function Apercu({ id, x, image, academiciens }: { id: string; x: TextesAtelier; image: string; academiciens: string }): ReactNode {
  switch (id) {
    case 'trouver':
      return (
        <div className="mini">
          <span className="mini-barres">
            <i className="fait" />
            <i />
            <i />
          </span>
          <p className="mini-q">{x.question}</p>
          <span className="mini-choix">
            <span className="choisi">{x.interieur}</span>
            <span>{x.exterieur}</span>
          </span>
        </div>
      )
    case 'calculette':
      return (
        <div className="mini">
          <span className="mini-champ">
            <small>{x.surface}</small>
            <b className="num">
              40 <em>m²</em>
            </b>
          </span>
          <span className="mini-ligne">
            <small>{x.couches}</small>
            <span className="mini-choix">
              <span>1</span>
              <span className="choisi">2</span>
              <span>3</span>
            </span>
          </span>
          <span className="mini-ligne">
            <small>{x.produit}</small>
            <b>Royal Vinylique Mat</b>
          </span>
        </div>
      )
    case 'simulateur':
      return (
        <div className="mini mini-mur">
          <span className="mur" style={{ background: TEINTES[0] }} />
          <span className="nuancier">
            {TEINTES.map((c, k) => (
              <i key={c} className={k === 0 ? 'choisi' : ''} style={{ background: c }} />
            ))}
          </span>
        </div>
      )
    case 'configurateur':
      return (
        <div className="mini mini-tube">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="50" fill="#45494B" />
            <circle cx="60" cy="60" r="41" fill="#EDEFEC" />
            <path d="M10 60h-6M116 60h-6" stroke="#1A1C1F" strokeWidth="1" />
          </svg>
          <span>
            <b className="num">Ø 110 mm</b>
            <small>PN16, 6,6 mm</small>
          </span>
        </div>
      )
    case 'documents':
      return (
        <div className="mini mini-pdf">
          <span className="feuille dessous" />
          <span className="feuille">
            <b>PDF</b>
            <small>{x.fiche}</small>
            <strong>Royal Vinylique Mat</strong>
            <em>{x.telecharger}</em>
          </span>
        </div>
      )
    case 'academie':
      return (
        <div className="mini mini-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" loading="lazy" />
          <span>
            <b className="num">{academiciens}</b> {x.formes}
          </span>
        </div>
      )
    case 'garanties':
      return (
        <div className="mini mini-garantie">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.5 4 5.5v6c0 4.6 3.3 8.6 8 10 4.7-1.4 8-5.4 8-10v-6z" fill="#E87A00" />
            <path d="m8.2 12 2.6 2.6 5-5.2" fill="none" stroke="#1A1C1F" strokeWidth="1.8" />
          </svg>
          <span>
            <b>{x.reponse}</b>
            <small>{x.controle}</small>
          </span>
        </div>
      )
    default:
      return null
  }
}

/**
 * Les outils du chantier, posés sur un plan de travail : chaque outil est une carte inclinée avec un aperçu
 * de son interface. Les cartes se posent l'une après l'autre à l'arrivée, puis suivent légèrement la souris.
 */
export default function Atelier({ outils, textes, image, academiciens }: { outils: Outil[]; textes: TextesAtelier; image: string; academiciens: string }) {
  const zone = useRef<HTMLDivElement>(null)
  const [etat, setEtat] = useState<'' | 'attente' | 'entree'>('')

  useEffect(() => {
    const el = zone.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return
    setEtat('attente')
    let fin = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        setEtat('entree')
        fin = window.setTimeout(() => setEtat(''), 1400)
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(fin)
    }
  }, [])

  useEffect(() => {
    const el = zone.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let mx = 0
    let my = 0
    const poser = () => {
      raf = 0
      el.style.setProperty('--mx', mx.toFixed(3))
      el.style.setProperty('--my', my.toFixed(3))
    }
    const bouger = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mx = ((e.clientX - r.left) / r.width) * 2 - 1
      my = ((e.clientY - r.top) / r.height) * 2 - 1
      if (!raf) raf = requestAnimationFrame(poser)
    }
    const quitter = () => {
      mx = 0
      my = 0
      if (!raf) raf = requestAnimationFrame(poser)
    }
    el.addEventListener('pointermove', bouger)
    el.addEventListener('pointerleave', quitter)
    return () => {
      el.removeEventListener('pointermove', bouger)
      el.removeEventListener('pointerleave', quitter)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={zone} className={`atelier ${etat}`}>
      <div className="atelier-grille">
        {outils.map((o, k) => {
          const pose = POSE[o.id] ?? { r: 0, z: 1 }
          return (
            <Link
              key={o.id}
              href={o.href}
              data-id={o.id}
              className="outil"
              style={{ '--r': `${pose.r}deg`, '--z': pose.z, '--i': k } as CSSProperties}
            >
              <span className="tete">
                <IconeService id={o.id} className="size-7" />
                <b>{o.nom}</b>
                <small>{o.texte}</small>
              </span>
              <div aria-hidden="true" style={{ display: 'contents' }}>
                <Apercu id={o.id} x={textes} image={image} academiciens={academiciens} />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
