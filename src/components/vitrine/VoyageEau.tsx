'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

/*
  Récits de chantier : la photo fixe suit le chapitre actif sur grand écran.
  Le rail donne accès à chaque étape ; sur mobile, chaque étape porte sa photo.
*/

export type ProduitEtape = { nom: string; detail: string; href: string; image?: string; couleur: string }
export type EtapeAffichee = { id: string; verbe: string; titre: string; texte: string; cote: string; image: string; href: string; couleur?: string; produits?: ProduitEtape[] }

export default function VoyageEau({
  etapes,
  voir,
  etapesLabel,
  theme = 'eau',
}: {
  etapes: EtapeAffichee[]
  voir: string
  etapesLabel: string
  theme?: 'eau' | 'finition'
}) {
  const [actif, setActif] = useState(0)
  const zone = useRef<HTMLDivElement>(null)
  const blocs = useRef<(HTMLLIElement | null)[]>([])
  const mouvementReduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: zone, offset: ['start 60%', 'end 70%'] })
  const remplissage = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const progression = mouvementReduit ? scrollYProgress : remplissage

  useEffect(() => {
    const marge = Math.round(window.innerHeight * 0.4)
    const io = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) setActif(Number((e.target as HTMLElement).dataset.i))
        })
      },
      { rootMargin: `-${marge}px 0px -${marge}px 0px` },
    )
    blocs.current.forEach((b) => b && io.observe(b))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={zone} className="v-voyage" data-theme={theme} style={etapes[actif].couleur ? { ['--c' as string]: etapes[actif].couleur } : undefined}>
      <div className="fixe">
        <div className="cadre" aria-hidden="true">
          {etapes.map((e, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={e.id} src={e.image} alt="" loading="lazy" data-actif={i === actif} />
          ))}
          <span className="numero">
            <span key={actif}>{String(actif + 1).padStart(2, '0')}</span>
            <small>/ {String(etapes.length).padStart(2, '0')}</small>
          </span>
          <span className="verbe" key={`v-${actif}`}>
            {etapes[actif].verbe}
          </span>
        </div>
        <nav className="tuyau" aria-label={etapesLabel}>
          <motion.span className="eau" style={{ scaleY: progression }} aria-hidden="true" />
          {etapes.map((e, i) => (
            <a
              key={e.id}
              href={`#etape-${theme}-${e.id}`}
              className="point"
              aria-label={`${String(i + 1).padStart(2, '0')} ${e.verbe}`}
              aria-current={i === actif ? 'step' : undefined}
              data-passe={i <= actif}
              style={{ top: `${(i / (etapes.length - 1)) * 100}%`, ['--point-c' as string]: e.couleur }}
            />
          ))}
        </nav>
      </div>

      <ol className="etapes">
        {etapes.map((e, i) => (
          <li
            key={e.id}
            id={`etape-${theme}-${e.id}`}
            ref={(el) => {
              blocs.current[i] = el
            }}
            data-i={i}
            data-actif={i === actif}
            style={e.couleur ? { ['--c' as string]: e.couleur } : undefined}
          >
            <div className="photo-mobile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={e.image} alt="" loading="lazy" />
            </div>
            <p className="sur">
              <span>{String(i + 1).padStart(2, '0')}</span> {e.verbe}
            </p>
            <h3>{e.titre}</h3>
            <p className="texte">{e.texte}</p>
            {e.produits && (
              <ul className="sacs">
                {e.produits.map((x, k) => (
                  <li key={x.href} style={{ ['--f' as string]: x.couleur, ['--k' as string]: k }}>
                    <Link href={x.href}>
                      <span className="visuel">
                        {x.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={x.image} alt="" loading="lazy" />
                        ) : (
                          <span className="plaque" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                        )}
                      </span>
                      <b>{x.nom}</b>
                      <small>{x.detail}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <div className="pied">
              <span className="v-badge">{e.cote}</span>
              <Link href={e.href} className="v-lien">
                {voir}
                <span className="fl">
                  <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
