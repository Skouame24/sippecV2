'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

/*
  « Une maison, trois métiers » : une maison en coupe se construit au défilement.
  Étape 1, l'eau circule dans les tubes et remplit la cuve ; étape 2, la peinture couvre les murs ;
  étape 3, la finition pose le plafond, la cloison, la moulure et le carrelage.
  Les étapes défilent à gauche, l'illustration reste fixe à droite (en haut sur mobile).
*/

export type ChapitreMaison = { id: 'plasturgie' | 'peinture' | 'finition'; sur: string; titre: string; texte: string; href: string; cta: string }
export type EtiquetteMaison = { texte: string; etape: number; x: number; y: number }

export default function MaisonSippec({ chapitres, etiquettes }: { chapitres: ChapitreMaison[]; etiquettes: EtiquetteMaison[] }) {
  const [etape, setEtape] = useState(0)
  const blocs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) setEtape(Number((e.target as HTMLElement).dataset.i) + 1)
        })
      },
      { rootMargin: '-40% 0px -40% 0px' },
    )
    blocs.current.forEach((b) => b && io.observe(b))
    return () => io.disconnect()
  }, [])

  return (
    <div className="v-maison" data-etape={etape}>
      <div className="scene" aria-hidden="true">
        <div className="cadre">
          <svg viewBox="0 0 640 520" className="dessin">
            <defs>
              <linearGradient id="m-ciel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#eaf4fb" />
                <stop offset="1" stopColor="#ffffff" />
              </linearGradient>
              <pattern id="m-terre" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="4" r="1.3" fill="#d9ccb8" />
                <circle cx="10" cy="10" r="1" fill="#d9ccb8" />
              </pattern>
            </defs>

            {/* ciel, soleil, sol */}
            <rect width="640" height="430" fill="url(#m-ciel)" />
            <circle className="soleil" cx="96" cy="96" r="34" fill="#f7c928" opacity=".85" />
            <rect y="430" width="640" height="90" fill="#efe7dc" />
            <rect y="430" width="640" height="90" fill="url(#m-terre)" />
            <line x1="0" y1="430" x2="640" y2="430" stroke="#0e1a2b" strokeWidth="2" />

            {/* ── 2. la peinture : murs intérieurs et façade ── */}
            <g className="couche peinture">
              <rect className="rouleau-g" x="84" y="254" width="208" height="174" fill="#fcd9c2" />
              <rect className="rouleau-d" x="308" y="254" width="208" height="174" fill="#d3ebf7" />
              <rect className="facade" x="70" y="250" width="14" height="180" fill="#f15e22" />
              <rect className="facade" x="516" y="250" width="14" height="180" fill="#f15e22" />
            </g>

            {/* la maison */}
            <rect x="70" y="250" width="460" height="180" fill="none" stroke="#0e1a2b" strokeWidth="2.5" />
            <path d="M48 254 300 118l252 136" fill="#0a5195" stroke="#0e1a2b" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M84 250h432" stroke="#0e1a2b" strokeWidth="2.5" />
            {/* fenêtre du salon */}
            <rect x="112" y="286" width="72" height="62" rx="3" fill="#ffffff" stroke="#0e1a2b" strokeWidth="2" />
            <path d="M148 286v62M112 317h72" stroke="#0e1a2b" strokeWidth="1.6" />
            <rect x="112" y="286" width="72" height="62" rx="3" fill="#bfe1f3" opacity=".45" />

            {/* cuisine : plan de travail et robinet */}
            <rect x="204" y="372" width="84" height="10" rx="2" fill="#ffffff" stroke="#0e1a2b" strokeWidth="2" />
            <rect x="208" y="382" width="76" height="46" fill="#ffffff" stroke="#0e1a2b" strokeWidth="2" />
            <path d="M246 382v46" stroke="#0e1a2b" strokeWidth="1.4" />
            <path d="M232 372v-20q0-8 8-8h10q6 0 6 6v4" fill="none" stroke="#0e1a2b" strokeWidth="3" strokeLinecap="round" />
            <circle className="goutte" cx="256" cy="360" r="3.2" fill="#008cc8" />

            {/* chambre : lit et lampe */}
            <rect x="392" y="380" width="110" height="34" rx="6" fill="#ffffff" stroke="#0e1a2b" strokeWidth="2" />
            <rect x="398" y="368" width="34" height="16" rx="5" fill="#ffffff" stroke="#0e1a2b" strokeWidth="1.8" />
            <path d="M392 414v14M502 414v14" stroke="#0e1a2b" strokeWidth="2.5" />
            <path d="M340 428v-58M326 370h28l-6-22h-16z" fill="#ffffff" stroke="#0e1a2b" strokeWidth="2" strokeLinejoin="round" />
            <ellipse className="halo" cx="340" cy="362" rx="34" ry="26" fill="#f7c928" opacity="0" />

            {/* ── 3. la finition ── */}
            <g className="couche finition">
              {/* faux plafond en plaques */}
              <rect className="plafond" x="84" y="252" width="432" height="10" fill="#e7e2d8" />
              <path className="moulure" pathLength={1} d="M84 266h208M308 266h208" fill="none" stroke="#0e1a2b" strokeWidth="2" strokeDasharray="1" />
              {/* cloison Plakivoire entre les deux pièces */}
              <g className="cloison">
                <rect x="292" y="262" width="16" height="166" fill="#2a9daa" />
                <path d="M292 318h16M292 374h16" stroke="#ffffff" strokeWidth="1.4" />
              </g>
              {/* crédence et sol carrelés */}
              <g className="carreaux">
                {[0, 1, 2, 3].flatMap((c) =>
                  [0, 1].map((l) => (
                    <rect key={`c${c}${l}`} x={206 + c * 21} y={330 + l * 20} width="19" height="18" rx="1.5" fill="#ffffff" stroke="#9e2a35" strokeWidth="1.3" style={{ ['--k' as string]: c + l * 4 }} />
                  )),
                )}
                {Array.from({ length: 16 }, (_, c) => (
                  <rect key={`s${c}`} x={86 + c * 27} y={421} width="25" height="7" rx="1" fill="#f6d3d0" stroke="#9e2a35" strokeWidth="1" style={{ ['--k' as string]: c }} />
                ))}
              </g>
            </g>

            {/* ── 1. l'eau : cuve Roto, arrivée et évacuation ── */}
            <g className="couche eau">
              <g className="cuve">
                <path d="M566 430V312M614 430V312M566 372h48" stroke="#0e1a2b" strokeWidth="2.5" />
                <rect x="556" y="246" width="68" height="66" rx="12" fill="#ffffff" stroke="#0e1a2b" strokeWidth="2.5" />
                <clipPath id="m-cuve">
                  <rect x="558" y="248" width="64" height="62" rx="10" />
                </clipPath>
                <rect className="niveau" x="556" y="246" width="68" height="66" fill="#1b4fdc" clipPath="url(#m-cuve)" />
                <path d="M572 262h36" stroke="#ffffff" strokeWidth="2" opacity=".6" strokeLinecap="round" />
              </g>
              <path className="tube" pathLength={1} d="M590 312V456H246V382" fill="none" stroke="#008cc8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" />
              <path className="flux" d="M590 312V456H246V382" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 16" />
              <path className="tube evac" pathLength={1} d="M270 428V488H22" fill="none" stroke="#6c7880" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" />
              <rect className="regard" x="8" y="470" width="28" height="36" rx="3" fill="#c9ced6" stroke="#0e1a2b" strokeWidth="2" />
            </g>
          </svg>

          {etiquettes.map((e) => (
            <span key={e.texte} className="etiquette" data-etape={e.etape} style={{ left: `${e.x}%`, top: `${e.y}%` }}>
              {e.texte}
            </span>
          ))}
        </div>
        <ol className="jalons">
          {chapitres.map((c, i) => (
            <li key={c.id} data-u={c.id} data-actif={etape >= i + 1}>
              <span>{String(i + 1).padStart(2, '0')}</span>
            </li>
          ))}
        </ol>
      </div>

      <ol className="chapitres">
        {chapitres.map((c, i) => (
          <li
            key={c.id}
            ref={(el) => {
              blocs.current[i] = el
            }}
            data-i={i}
            data-u={c.id}
            data-actif={etape === i + 1}
          >
            <p className="v-sur" data-u={c.id}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span> {c.sur}
            </p>
            <h3>{c.titre}</h3>
            <p className="texte">{c.texte}</p>
            <Link href={c.href} className="v-lien">
              {c.cta}
              <span className="fl">
                <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                  <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
