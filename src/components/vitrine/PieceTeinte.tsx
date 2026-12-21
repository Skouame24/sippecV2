'use client'

import { useEffect, useRef, useState } from 'react'

/*
  Une pièce illustrée que le rouleau repeint : chaque pastille change la couleur du mur.
  Tant que le visiteur n'a rien choisi, les teintes défilent seules quand la pièce est à l'écran.
  Les noms de teintes sont indicatifs ; le nuancier SIPPEC officiel reste à confirmer.
*/

export type TeintePiece = { nom: string; hex: string }

const DUREE = 3600

export default function PieceTeinte({ teintes, legende }: { teintes: TeintePiece[]; legende: string }) {
  const [i, setI] = useState(0)
  const [avant, setAvant] = useState(teintes[teintes.length - 1].hex)
  const [choisi, setChoisi] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mouvementReduit, setMouvementReduit] = useState(false)
  const boite = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const actualiser = () => setMouvementReduit(preference.matches)
    actualiser()
    preference.addEventListener('change', actualiser)
    return () => preference.removeEventListener('change', actualiser)
  }, [])

  useEffect(() => {
    const el = boite.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const peindre = (n: number) => {
    setAvant(teintes[i].hex)
    setI(n)
  }

  useEffect(() => {
    if (choisi || !visible || mouvementReduit) return
    const id = setTimeout(() => {
      setAvant(teintes[i].hex)
      setI((i + 1) % teintes.length)
    }, DUREE)
    return () => clearTimeout(id)
  }, [i, choisi, visible, mouvementReduit, teintes])

  const t = teintes[i]

  return (
    <div ref={boite} className="v-piece">
      <div className="toile" aria-hidden="true">
        <svg viewBox="0 0 600 430">
          {/* le mur : l'ancienne teinte, puis la nouvelle que le rouleau étale */}
          <rect width="600" height="320" fill={avant} />
          <rect key={`m-${i}`} className="peint" width="600" height="320" fill={t.hex} />
          <rect width="600" height="320" fill="url(#p-lumiere)" />
          <defs>
            <linearGradient id="p-lumiere" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0" stopColor="#ffffff" stopOpacity=".28" />
              <stop offset=".55" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="1" stopColor="#0e1a2b" stopOpacity=".12" />
            </linearGradient>
            <linearGradient id="p-sol" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e9dccb" />
              <stop offset="1" stopColor="#d9c6ad" />
            </linearGradient>
          </defs>

          {/* fenêtre */}
          <rect x="408" y="52" width="132" height="170" rx="4" fill="#ffffff" />
          <rect x="416" y="60" width="116" height="154" rx="2" fill="#cfe8f5" />
          <path d="M474 60v154M416 137h116" stroke="#ffffff" strokeWidth="6" />
          <path d="M392 44h164" stroke="#0e1a2b" strokeOpacity=".25" strokeWidth="5" strokeLinecap="round" />
          <path d="M398 48q-10 90 6 182M550 48q10 90-6 182" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="14" strokeLinecap="round" />

          {/* cadre au mur */}
          <rect x="128" y="70" width="120" height="84" rx="3" fill="#ffffff" />
          <rect x="136" y="78" width="104" height="68" fill="#f3e3cf" />
          <path d="M136 146l34-34 22 20 18-14 30 28z" fill="#f15e22" opacity=".75" />
          <circle cx="216" cy="98" r="9" fill="#f7c928" />

          {/* plinthe et sol */}
          <rect y="314" width="600" height="8" fill="#ffffff" />
          <rect y="322" width="600" height="108" fill="url(#p-sol)" />
          <path d="M0 352h600M0 388h600M120 322v30M300 322v30M480 322v30M60 352v36M240 352v36M420 352v36M180 388v42M360 388v42M540 388v42" stroke="#c9b494" strokeWidth="1.4" />

          {/* tapis, canapé, coussins */}
          <ellipse cx="250" cy="392" rx="190" ry="22" fill="#ffffff" opacity=".7" />
          <rect x="92" y="246" width="320" height="92" rx="26" fill="#f4efe7" />
          <rect x="80" y="282" width="344" height="76" rx="22" fill="#ffffff" />
          <rect x="70" y="270" width="44" height="98" rx="20" fill="#f4efe7" />
          <rect x="390" y="270" width="44" height="98" rx="20" fill="#f4efe7" />
          <rect x="126" y="250" width="64" height="50" rx="14" fill="#0a5195" transform="rotate(-8 158 275)" />
          <rect x="318" y="252" width="58" height="46" rx="14" fill="#f7c928" transform="rotate(7 347 275)" />
          <path d="M100 368v18M404 368v18" stroke="#8a6a4a" strokeWidth="6" strokeLinecap="round" />

          {/* plante */}
          <path d="M520 330h44l-6 58h-32z" fill="#ffffff" />
          <path d="M542 330q-30-50-8-104M542 330q18-60 40-84M542 330q-4-64 6-120M542 330q-36-26-50-70" fill="none" stroke="#2fa043" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="532" cy="228" rx="10" ry="22" fill="#2fa043" transform="rotate(-20 532 228)" />
          <ellipse cx="580" cy="248" rx="9" ry="20" fill="#3fb257" transform="rotate(40 580 248)" />
          <ellipse cx="548" cy="212" rx="8" ry="20" fill="#3fb257" transform="rotate(8 548 212)" />
          <ellipse cx="494" cy="262" rx="9" ry="19" fill="#2fa043" transform="rotate(-50 494 262)" />

          {/* le rouleau qui passe */}
          <g key={`r-${i}`} className="rouleau">
            <rect x="-14" y="120" width="28" height="120" rx="12" fill={t.hex} stroke="#0e1a2b" strokeOpacity=".35" strokeWidth="2" />
            <path d="M0 120V96h42v-60" fill="none" stroke="#0e1a2b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="34" y="-6" width="16" height="46" rx="7" fill="#f15e22" />
          </g>
        </svg>
        <p className="nom">
          <span style={{ background: t.hex }} />
          {t.nom}
        </p>
      </div>

      <div className="pastilles" role="group" aria-label={legende}>
        {teintes.map((x, n) => (
          <button
            key={x.hex}
            type="button"
            aria-pressed={n === i}
            aria-label={x.nom}
            title={x.nom}
            style={{ background: x.hex }}
            onClick={() => {
              setChoisi(true)
              if (n !== i) peindre(n)
            }}
          />
        ))}
      </div>
    </div>
  )
}
