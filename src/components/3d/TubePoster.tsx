import { TUBES } from './tubes'

/*
  Version fixe des tubes (SVG, environ 3 ko) : affichée d'abord, et seule
  sur réseau lent, en mode économie de données ou sans WebGL.
  Même composition que la scène 3D, vue de face.
*/
const ECHELLE = 128 // px par unité de scène (100 mm)
const X0 = 420
const Y0 = 262

export default function TubePoster({ texte }: { texte: string }) {
  const ordre = [...TUBES].sort((a, b) => a.z - b.z)
  return (
    <svg viewBox="0 0 1600 540" preserveAspectRatio="xMinYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        {TUBES.map((t) => (
          <linearGradient key={t.id} id={`ombre-${t.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="0.35" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.8" stopColor="#000000" stopOpacity="0.18" />
            <stop offset="1" stopColor="#000000" stopOpacity="0.32" />
          </linearGradient>
        ))}
      </defs>
      {ordre.map((t) => {
        const prof = 1 + t.z * 0.08
        const r = (t.d / 200) * ECHELLE * prof
        const ri = ((t.d - 2 * t.e) / 200) * ECHELLE * prof
        const x = X0 + t.x * ECHELLE * prof
        const y = Y0 - t.y * ECHELLE * prof
        return (
          <g key={t.id}>
            <rect x={x} y={y - r} width={1600 - x + 40} height={r * 2} fill={t.couleur} />
            {t.bandes &&
              [0.3, -0.45].map((k) => (
                <rect key={k} x={x} y={y + k * r - 3} width={1600 - x + 40} height={6} fill={t.bandes} />
              ))}
            <rect x={x} y={y - r} width={1600 - x + 40} height={r * 2} fill={`url(#ombre-${t.id})`} />
            <ellipse cx={x} cy={y} rx={r * 0.32} ry={r} fill={t.couleur} />
            <ellipse cx={x} cy={y} rx={ri * 0.32} ry={ri} fill={t.interieur} />
            {t.marquage && (
              <text x={x + 70} y={y - r * 0.28} fontSize="17" fontWeight="600" fill="rgba(18,24,30,0.85)" style={{ fontFamily: 'var(--font-noto), Arial' }}>
                {texte}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
