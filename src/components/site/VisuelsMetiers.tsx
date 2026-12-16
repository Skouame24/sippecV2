import Image from 'next/image'

/*
  Illustrations des métiers, construites à partir des fiches techniques :
  tubes vus en bout à l'échelle (diamètre et épaisseur réels), plaques Plakivoire
  avec la couleur de parement de chaque version, pots photographiés par SIPPEC.
*/

const TUBES_BOUT = [
  { d: 160, e: 7.5, c: '#1f6fd1', i: '#ffffff', nom: 'Forage Ø160' },
  { d: 110, e: 6.6, c: '#8d959b', i: '#ffffff', nom: 'PVC-U pression Ø110' },
  { d: 63, e: 5.8, c: '#1e2328', i: '#ffffff', nom: 'PEHD Ø63', bande: '#1f86d6' },
  { d: 32, e: 4.4, c: '#3f9a55', i: '#ffffff', nom: 'PPR Ø32' },
]

export function VisuelPlasturgie() {
  const k = 1.5 // px par mm
  const base = 300
  let x = 30
  const pos = TUBES_BOUT.map((t) => {
    const r = (t.d / 2) * k
    const cx = x + r
    x += 2 * r + 26
    return { ...t, r, ri: ((t.d - 2 * t.e) / 2) * k, cx, cy: base - r }
  })
  return (
    <svg viewBox={`0 0 ${x + 10} 350`} role="img" aria-label="Tubes SIPPEC vus en bout, à l’échelle : forage Ø160, PVC-U pression Ø110, PEHD Ø63, PPR Ø32" className="w-full h-auto">
      <path d={`M0 ${base}H${x + 10}`} stroke="#cdd6dd" strokeWidth="2" />
      {pos.map((t) => (
        <g key={t.nom}>
          <circle cx={t.cx} cy={t.cy} r={t.r} fill={t.c} />
          <circle cx={t.cx} cy={t.cy} r={t.ri} fill={t.i} />
          {t.bande &&
            [0, 120, 240].map((a) => (
              <path
                key={a}
                d={`M${t.cx + Math.cos(((a - 90) * Math.PI) / 180) * t.ri} ${t.cy + Math.sin(((a - 90) * Math.PI) / 180) * t.ri}L${t.cx + Math.cos(((a - 90) * Math.PI) / 180) * t.r} ${t.cy + Math.sin(((a - 90) * Math.PI) / 180) * t.r}`}
                stroke={t.bande}
                strokeWidth="5"
              />
            ))}
          <text x={t.cx} y={base + 32} textAnchor="middle" fontSize="15" fontWeight="600" fill="#0d2840" style={{ fontFamily: 'var(--font-noto), Arial' }}>
            {t.nom}
          </text>
        </g>
      ))}
    </svg>
  )
}

const PLAQUES = [
  { nom: 'Plakivoire Standard', c: '#efe8d4', bord: '#d8ccaa' },
  { nom: 'Plakivoire Hydro', c: '#b9d9b4', bord: '#8fbf89' },
  { nom: 'Plakivoire Anti-feu', c: '#efc6c9', bord: '#d79aa0' },
]

export function VisuelFinition() {
  // Plaques BA13 en perspective cavalière : 1 200 × 2 400 mm, 12,5 mm d'épaisseur
  return (
    <svg viewBox="0 0 600 320" role="img" aria-label="Trois plaques de plâtre Plakivoire BA13 : Standard à parement ivoire, Hydro à parement vert, Anti-feu à parement rose" className="w-full h-auto">
      {PLAQUES.map((p, i) => {
        // Chaque plaque est posée un peu plus bas et plus à gauche : l'étiquette reste dégagée à droite
        const dx = 60 - i * 30
        const dy = i * 46
        const pts = (a: number[]) => a.map((v, j) => (j % 2 ? v + dy : v + dx)).join(' ')
        return (
          <g key={p.nom}>
            <polygon points={pts([60, 40, 360, 40, 440, 120, 140, 120])} fill={p.c} stroke={p.bord} strokeWidth="1.5" />
            <polygon points={pts([140, 120, 440, 120, 440, 132, 140, 132])} fill="#f7f7f4" stroke={p.bord} strokeWidth="1.5" />
            <polygon points={pts([60, 40, 140, 120, 140, 132, 60, 52])} fill="#e9e6dc" stroke={p.bord} strokeWidth="1.5" />
          </g>
        )
      })}
      {PLAQUES.map((p, i) => (
        <text key={p.nom} x={452 + 60 - i * 30} y={130 + i * 46} fontSize="15" fontWeight="600" fill="#0d2840" style={{ fontFamily: 'var(--font-noto), Arial' }}>
          {p.nom.replace('Plakivoire ', '')}
        </text>
      ))}
      <text x="60" y="300" fontSize="14" fill="#51606e" style={{ fontFamily: 'var(--font-noto), Arial' }}>
        Format BA13 : 1 200 × 2 400 mm, 12,5 mm d’épaisseur
      </text>
    </svg>
  )
}

export function VisuelPeinture() {
  return (
    <div className="relative grid grid-cols-[1fr_1.25fr_1fr] items-end gap-0">
      <Image src="/produits/champion-vinylique-exterieur.webp" alt="Pot de peinture Champion vinylique mate" width={635} height={693} className="w-full h-auto translate-x-[12%]" sizes="(min-width: 768px) 14vw, 30vw" />
      <Image src="/produits/royal-vinylique-mat.webp" alt="Pot de peinture Royal vinylique mate intérieur" width={720} height={720} className="relative w-full h-auto z-10" sizes="(min-width: 768px) 18vw, 40vw" />
      <Image src="/produits/star-enduit-ciment.webp" alt="Pot de peinture Star vinylique mate" width={344} height={382} className="w-full h-auto -translate-x-[12%]" sizes="(min-width: 768px) 14vw, 30vw" />
    </div>
  )
}
