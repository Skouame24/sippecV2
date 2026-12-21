'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Fleche } from './Icones'

/*
  « Un mur, quatre gestes » : l'histoire d'un mur, du support brut à la laque de la porte.
  Lisser (enduit), peindre l'intérieur, habiller la façade, sublimer le bois et le métal.
  Le dessin change doucement à chaque geste, le pot du produit flotte devant.
  Les gestes avancent seuls quand la section est à l'écran ; survol, clic ou focus les arrêtent.
  Sans animation (réglage du système), rien n'avance seul et le premier geste reste affiché.
*/

export type GestePeinture = {
  id: string
  geste: string
  titre: string
  texte: string
  produit: string
  image: string
  href: string
}

export default function RecitPeinture({ gestes, etiquette, voir }: { gestes: GestePeinture[]; etiquette: string; voir: string }) {
  const [actif, setActif] = useState(0)
  const [enVue, setEnVue] = useState(false)
  const [vu, setVu] = useState(false)
  const [arret, setArret] = useState(false)
  const [survol, setSurvol] = useState(false)
  const racine = useRef<HTMLDivElement>(null)
  const sansMouvement = useRef(false)

  useEffect(() => {
    sansMouvement.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = racine.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setEnVue(e.isIntersecting)
        if (e.isIntersecting) setVu(true)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const suivant = () => {
    if (sansMouvement.current || arret) return
    setActif((a) => (a + 1) % gestes.length)
  }
  const choisir = (i: number) => {
    setActif(i)
    setArret(true)
  }

  const g = gestes[actif]
  const enPause = !enVue || survol || arret

  return (
    <div
      ref={racine}
      className="v-recit-peinture"
      data-etape={vu ? actif + 1 : 0}
      data-pause={enPause ? '1' : '0'}
      onMouseEnter={() => setSurvol(true)}
      onMouseLeave={() => setSurvol(false)}
    >
      <div className="scene" aria-hidden="true">
        <svg viewBox="0 0 800 600" className="dessin" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="rp-brut" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="5" r="1.4" fill="#b8b0a4" />
              <circle cx="15" cy="13" r="1" fill="#c2bbb0" />
              <circle cx="9" cy="18" r="0.8" fill="#aea699" />
            </pattern>
            <linearGradient id="rp-ciel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dcedf8" />
              <stop offset="1" stopColor="#f7fbfe" />
            </linearGradient>
            <linearGradient id="rp-lumiere" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="rp-reflet" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* ── Intérieur : le mur brut, l'enduit, puis la teinte ── */}
          <g className="interieur">
            <rect width="800" height="470" fill="#d3ccc1" />
            <rect width="800" height="470" fill="url(#rp-brut)" />
            <path className="fissure" d="M210 90l18 34-10 26 22 40M590 230l-14 28 16 22-8 30" fill="none" stroke="#a79e90" strokeWidth="2" strokeLinecap="round" />
            <rect className="enduit" width="800" height="470" fill="#f6f2ec" />
            <rect className="teinte" width="800" height="470" fill="#e9a98b" />
            <polygon className="lumiere" points="470,0 690,0 520,470 260,470" fill="url(#rp-lumiere)" />
            <rect y="470" width="800" height="130" fill="#ece2d3" />
            <path d="M0 500h800M0 540h800M0 580h800" stroke="#dfd2bf" strokeWidth="2" />
            <rect y="458" width="800" height="14" fill="#ffffff" />
            <line x1="0" y1="472" x2="800" y2="472" stroke="#d8ccba" strokeWidth="2" />

            {/* la spatule, puis le rouleau */}
            <g className="outil-spatule">
              <g transform="scale(1.9)">
              <rect x="-26" y="-6" width="96" height="12" rx="3" fill="#c9d3dc" stroke="#0e1a2b" strokeWidth="2" />
              <rect x="10" y="6" width="22" height="46" rx="6" fill="#0a5195" />
              </g>
            </g>
            <g className="outil-rouleau">
              <g className="va-vient">
              <g transform="scale(1.6)">
              <rect x="-50" y="-22" width="100" height="44" rx="22" fill="#e9a98b" stroke="#0e1a2b" strokeWidth="2.5" />
              <path d="M50 0h22v90" fill="none" stroke="#0e1a2b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="62" y="88" width="20" height="70" rx="8" fill="#f15e22" />
              </g>
              </g>
            </g>
          </g>

          {/* ── Extérieur : la façade, puis les menuiseries laquées ── */}
          <g className="exterieur">
            <rect width="800" height="600" fill="url(#rp-ciel)" />
            <circle className="soleil" cx="680" cy="92" r="44" fill="#f7c928" opacity=".85" />
            <rect x="96" y="150" width="608" height="400" fill="#d9d3c9" />
            <rect className="facade" x="96" y="150" width="608" height="400" fill="#f1cf8f" />
            <path d="M96 230h608M96 310h608M96 390h608M96 470h608" stroke="#0e1a2b" strokeOpacity=".05" strokeWidth="2" />
            <rect x="80" y="128" width="640" height="26" rx="4" fill="#ffffff" stroke="#0e1a2b" strokeWidth="2.5" />
            <rect x="96" y="150" width="608" height="400" fill="none" stroke="#0e1a2b" strokeWidth="2.5" />

            {/* fenêtre et volets */}
            <rect x="182" y="230" width="140" height="150" rx="4" fill="#cfe6f2" stroke="#0e1a2b" strokeWidth="2.5" />
            <path d="M252 230v150M182 305h140" stroke="#0e1a2b" strokeWidth="2" />
            <rect className="volet" x="136" y="226" width="42" height="158" rx="3" stroke="#0e1a2b" strokeWidth="2.5" />
            <rect className="volet" x="326" y="226" width="42" height="158" rx="3" stroke="#0e1a2b" strokeWidth="2.5" />

            {/* porte */}
            <path className="porte" d="M470 550V300a70 70 0 0 1 140 0v250Z" stroke="#0e1a2b" strokeWidth="2.5" />
            <path className="porte-cadre" d="M490 550V312a50 50 0 0 1 100 0v238" fill="none" stroke="#0e1a2b" strokeOpacity=".35" strokeWidth="2" />
            <circle cx="586" cy="440" r="6" fill="#f7c928" stroke="#0e1a2b" strokeWidth="2" />
            <rect className="reflet" x="430" y="240" width="60" height="330" fill="url(#rp-reflet)" transform="skewX(-14)" />

            <rect y="548" width="800" height="52" fill="#e6dccd" />
            <line x1="0" y1="550" x2="800" y2="550" stroke="#0e1a2b" strokeWidth="2.5" />
            <g className="plante">
              <rect x="652" y="508" width="40" height="42" rx="6" fill="#f15e22" />
              <circle cx="660" cy="494" r="18" fill="#7fb56b" />
              <circle cx="684" cy="486" r="20" fill="#93c47d" />
              <circle cx="672" cy="470" r="16" fill="#a8d18f" />
            </g>
          </g>
        </svg>

        <p className="etape-geste">
          <b>{String(actif + 1).padStart(2, '0')}</b>
          <span>/ {String(gestes.length).padStart(2, '0')}</span>
          {g.geste}
        </p>

        <div className="pots">
          {gestes.map((x, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={x.id} src={x.image} alt="" data-actif={i === actif ? '1' : '0'} loading="lazy" />
          ))}
        </div>
      </div>

      <div className="recit">
        <div key={g.id} className="texte" id="recit-peinture-texte" role="tabpanel" aria-labelledby={`recit-peinture-${g.id}`}>
          <p className="v-sur" data-u="peinture">
            {etiquette} · {g.geste}
          </p>
          <h3 className="titre">{g.titre}</h3>
          <p className="v-chapo">{g.texte}</p>
          <Link href={g.href} className="produit">
            <span>
              <small>{voir}</small>
              <b>{g.produit}</b>
            </span>
            <span className="rond" aria-hidden="true">
              <Fleche className="size-4" />
            </span>
          </Link>
        </div>

        <div role="tablist" aria-label={etiquette} className="gestes">
          {gestes.map((x, i) => (
            <button
              key={x.id}
              id={`recit-peinture-${x.id}`}
              type="button"
              role="tab"
              aria-selected={i === actif}
              aria-controls="recit-peinture-texte"
              onClick={() => choisir(i)}
              onFocus={() => setArret(true)}
            >
              <span className="rang-geste">{String(i + 1).padStart(2, '0')}</span>
              {x.geste}
              <span className="barre">{i === actif ? <i key={actif} onAnimationEnd={suivant} /> : <i />}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
