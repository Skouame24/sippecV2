'use client'

import Link from 'next/link'
import { useState } from 'react'

export type ZoneChantier = {
  id: string
  nom: string
  texte: string
  href: string
  /** position du repère dans la scène, en % */
  x: number
  y: number
  produits: { nom: string; famille: string; href: string; image?: string; logo: boolean }[]
}

/**
 * « Votre chantier » : maison en coupe, du forage à la façade.
 * Chaque repère ouvre les produits SIPPEC du poste. Les boutons au-dessus de la scène
 * donnent le même accès au clavier et aux lecteurs d'écran.
 */
export default function Chantier({ zones, textes }: { zones: ZoneChantier[]; textes: { voirTout: string; produits: string } }) {
  const [actif, setActif] = useState(zones.find((z) => z.id === 'murs')?.id ?? zones[0]?.id)
  const zone = zones.find((z) => z.id === actif) ?? zones[0]

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 items-start">
      <div className="lg:col-span-8">
        <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label={textes.produits}>
          {zones.map((z) => (
            <button
              key={z.id}
              type="button"
              aria-pressed={z.id === actif}
              onClick={() => setActif(z.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-[background-color,color,box-shadow] duration-200 active:scale-[0.97] ${
                z.id === actif ? 'bg-encre text-blanc shadow-[0_8px_18px_-10px_rgba(10,81,149,0.9)]' : 'bg-blanc text-encre ring-1 ring-trait hover:ring-encre'
              }`}
            >
              {z.nom}
            </button>
          ))}
        </div>

        <div className="relative tuile bg-[linear-gradient(180deg,#dff1fb_0%,#f4fbff_62%)] ring-1 ring-trait">
          <Scene actif={actif} />
          {zones.map((z) => (
            <button
              key={z.id}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setActif(z.id)}
              className="group absolute -translate-x-1/2 -translate-y-1/2 size-9 grid place-items-center"
              style={{ left: `${z.x}%`, top: `${z.y}%` }}
            >
              <span
                className={`absolute inset-0 rounded-full ${z.id === actif ? 'bg-orange/30' : 'bg-encre/25 animate-ping [animation-duration:2.4s]'}`}
              />
              <span
                className={`relative size-4 rounded-full ring-[3px] ring-blanc shadow-md transition-transform duration-200 group-hover:scale-125 ${
                  z.id === actif ? 'bg-orange scale-125' : 'bg-encre'
                }`}
              />
              <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-blanc/95 px-2.5 py-0.5 text-[0.6875rem] font-medium text-encre shadow opacity-0 group-hover:opacity-100 transition-opacity duration-150 hidden md:block">
                {z.nom}
              </span>
            </button>
          ))}
        </div>
      </div>

      {zone && (
        <div key={zone.id} className="lg:col-span-4 lg:sticky lg:top-28 animate-[mega-item_360ms_var(--ease-out)_both]" aria-live="polite">
          <p className="h-affiche text-[clamp(1.9rem,3vw,2.6rem)] m-0">{zone.nom}</p>
          <p className="text-gris mt-3 mb-6">{zone.texte}</p>
          <ul className="grid grid-cols-2 gap-3">
            {zone.produits.slice(0, 6).map((p, i) => (
              <li key={p.href} className="animate-[mega-item_380ms_var(--ease-out)_both]" style={{ animationDelay: `${40 + i * 40}ms` }}>
                <Link href={p.href} className="carte-produit block rounded-2xl bg-blanc p-3 h-full">
                  <span className="block aspect-[4/3] rounded-xl bg-blanc overflow-hidden">
                    {p.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt="" loading="lazy" className={`size-full object-contain ${p.logo ? 'p-5' : 'p-1.5'}`} />
                    )}
                  </span>
                  <span className="block font-titre font-medium text-encre text-sm leading-tight mt-2.5">{p.nom}</span>
                  <span className="block text-xs text-gris mt-0.5">{p.famille}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={zone.href} className="btn btn-plein mt-6">
            {textes.voirTout} ({zone.produits.length})
          </Link>
        </div>
      )}
    </div>
  )
}

/** Maison en coupe (viewBox 1200 × 720). Les éléments du poste actif s'éclairent. */
function Scene({ actif }: { actif?: string }) {
  const on = (id: string) => (actif === id ? 'opacity-100' : 'opacity-75')
  const trait = (id: string) => (actif === id ? '#f15e22' : 'none')
  return (
    <svg viewBox="0 0 1200 720" className="block w-full h-auto" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="sol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9c7a7" />
          <stop offset="1" stopColor="#bfa47c" />
        </linearGradient>
        <linearGradient id="mur" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eef3f7" />
        </linearGradient>
        <linearGradient id="nappe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc6ee" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2b8fd0" stopOpacity="0.75" />
        </linearGradient>
        <pattern id="carreaux" width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="#e7f2f8" />
          <path d="M0 0h26v26" fill="none" stroke="#b9d3e2" strokeWidth="2" />
        </pattern>
        <pattern id="grillage" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0l10 10M10 0 0 10" stroke="#e5322d" strokeWidth="1.6" />
        </pattern>
      </defs>

      {/* Soleil discret et collines */}
      <circle cx="1080" cy="90" r="46" fill="#ffd27a" opacity="0.55" />
      <path d="M0 450 C 200 400 360 430 520 420 S 900 380 1200 430 V470 H0Z" fill="#cfe9d4" />

      {/* Sol et sous-sol */}
      <rect x="0" y="470" width="1200" height="250" fill="url(#sol)" />
      <rect x="0" y="640" width="1200" height="80" fill="url(#nappe)" />
      <path d="M0 470 H1200" stroke="#8c7350" strokeWidth="3" />

      {/* Forage : tube crépiné vers la nappe */}
      <g className={`transition-opacity duration-300 ${on('forage')}`}>
        <rect x="108" y="470" width="26" height="232" rx="4" fill="#1f6fd1" stroke={trait('forage')} strokeWidth="3" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x="113" y={608 + i * 12} width="16" height="4" rx="2" fill="#bfe3ff" />
        ))}
        <rect x="96" y="448" width="50" height="24" rx="4" fill="#5c6b78" />
      </g>

      {/* Eau potable : du forage à la maison, et la cuve Roto */}
      <g className={`transition-opacity duration-300 ${on('adduction')}`}>
        <path d="M134 520 H 470 V 430" fill="none" stroke="#8b9399" strokeWidth="16" strokeLinejoin="round" />
        <path d="M134 520 H 470 V 430" fill="none" stroke={trait('adduction')} strokeWidth="3" />
        <rect x="960" y="350" width="92" height="104" rx="22" fill="#2a7fc4" />
        <rect x="972" y="364" width="68" height="8" rx="4" fill="#5aa8e2" />
        <rect x="972" y="384" width="68" height="8" rx="4" fill="#5aa8e2" />
        <rect x="968" y="452" width="10" height="18" fill="#5c6b78" />
        <rect x="1034" y="452" width="10" height="18" fill="#5c6b78" />
      </g>

      {/* Réseaux secs : gaine + grillage avertisseur */}
      <g className={`transition-opacity duration-300 ${on('reseaux-secs')}`}>
        <rect x="660" y="488" width="540" height="8" fill="url(#grillage)" />
        <path d="M660 512 H1200" stroke="#1e2328" strokeWidth="12" strokeDasharray="5 3" />
        <path d="M660 512 H1200" stroke={trait('reseaux-secs')} strokeWidth="3" />
      </g>

      {/* Assainissement : évacuation de la maison vers le réseau */}
      <g className={`transition-opacity duration-300 ${on('assainissement')}`}>
        <path d="M600 470 V 582 H 1200" fill="none" stroke="#c8643c" strokeWidth="22" strokeLinejoin="round" />
        <path d="M600 470 V 582 H 1200" fill="none" stroke={trait('assainissement')} strokeWidth="3" />
        <rect x="1110" y="560" width="60" height="70" rx="8" fill="#4b5a66" />
      </g>

      {/* Maison */}
      <g>
        {/* toit + gouttière */}
        <path d="M360 160 L640 58 L920 160 Z" fill="#c25b3c" />
        <path d="M360 160 L640 58 L920 160" fill="none" stroke="#a2472b" strokeWidth="6" strokeLinejoin="round" />
        <rect x="352" y="160" width="576" height="10" rx="5" fill="#dfe5ea" />

        {/* façade (murs extérieurs) */}
        <g className={`transition-opacity duration-300 ${on('facade')}`}>
          <rect x="380" y="170" width="520" height="300" fill="#f6d9a8" stroke={trait('facade')} strokeWidth="4" />
          <rect x="880" y="170" width="20" height="300" fill="#eec488" />
        </g>

        {/* coupe : intérieur visible */}
        <rect x="400" y="186" width="470" height="270" fill="url(#mur)" />
        <path d="M400 318 H870" stroke="#cfd8df" strokeWidth="10" />

        {/* étage : cloisons et plafond en plaques */}
        <g className={`transition-opacity duration-300 ${on('cloisons')}`}>
          <rect x="400" y="186" width="470" height="12" fill="#efe8d4" stroke={trait('cloisons')} strokeWidth="3" />
          {Array.from({ length: 5 }, (_, i) => (
            <path key={i} d={`M${400 + (i + 1) * 78} 186 v12`} stroke="#d5cbb0" strokeWidth="2" />
          ))}
          <rect x="626" y="198" width="14" height="115" fill="#efe8d4" stroke={trait('cloisons')} strokeWidth="3" />
        </g>

        {/* bois et métal : porte et fenêtre, garde-corps */}
        <g className={`transition-opacity duration-300 ${on('bois-metal')}`}>
          <rect x="700" y="214" width="120" height="80" rx="4" fill="#bfe1f5" stroke="#8a5a2b" strokeWidth="8" />
          <path d="M760 214 V294" stroke="#8a5a2b" strokeWidth="6" />
          <rect x="420" y="372" width="58" height="84" rx="3" fill="#a86a32" stroke={trait('bois-metal')} strokeWidth="3" />
          <circle cx="468" cy="416" r="3.5" fill="#f2d28c" />
        </g>

        {/* chambre : murs peints */}
        <g className={`transition-opacity duration-300 ${on('murs')}`}>
          <rect x="648" y="330" width="222" height="126" fill="#d7ecf8" stroke={trait('murs')} strokeWidth="3" />
          <rect x="676" y="420" width="38" height="36" rx="6" fill="#ffffff" stroke="#0a5195" strokeWidth="2" />
          <rect x="676" y="420" width="38" height="12" rx="4" fill="#f15e22" />
          <path d="M760 330 v80" stroke="#a7cfe6" strokeWidth="10" strokeLinecap="round" />
          <rect x="754" y="406" width="12" height="22" rx="2" fill="#5c6b78" />
        </g>

        {/* salle d'eau : carrelage + plomberie */}
        <g className={`transition-opacity duration-300 ${on('carrelage')}`}>
          <rect x="490" y="330" width="150" height="126" fill="url(#carreaux)" stroke={trait('carrelage')} strokeWidth="3" />
        </g>
        <g className={`transition-opacity duration-300 ${on('plomberie')}`}>
          <path d="M470 430 V 360 H 560 V 392" fill="none" stroke="#3f9a55" strokeWidth="8" strokeLinejoin="round" />
          <path d="M470 430 V 360 H 560 V 392" fill="none" stroke={trait('plomberie')} strokeWidth="2.5" />
          <path d="M530 392 h60 a10 10 0 0 1 -10 14 h-40 a10 10 0 0 1 -10 -14z" fill="#ffffff" stroke="#9fb3c2" strokeWidth="2" />
          <path d="M600 456 V 470" stroke="#c8643c" strokeWidth="10" />
        </g>

        <rect x="380" y="456" width="520" height="14" fill="#9aa5ae" />
      </g>

    </svg>
  )
}
