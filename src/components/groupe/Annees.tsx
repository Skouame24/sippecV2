'use client'

import { useEffect, useRef, useState } from 'react'

/*
  Repères du groupe : sur grand écran, l'année en très grand reste fixe à gauche et change
  pendant que les jalons défilent à droite, sur une règle qui se remplit d'orange.
  Chaque jalon garde son année écrite dans le texte : sans script, sur téléphone ou en mouvement
  réduit, la frise se lit telle quelle.
*/
export default function Annees({ jalons, titre, sur }: { jalons: { annee: string; texte: string }[]; titre: string; sur: string }) {
  const [actif, setActif] = useState(0)
  const liste = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const ol = liste.current
    if (!ol) return
    const items = Array.from(ol.querySelectorAll('li'))
    const io = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) setActif(items.indexOf(e.target as HTMLLIElement))
        })
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    items.forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [])

  const p = jalons.length > 1 ? actif / (jalons.length - 1) : 1

  return (
    <div className="annees" style={{ ['--p' as string]: p }}>
      <div className="annees__fixe">
        <p className="annees__sur">{sur}</p>
        <h2 id="titre-reperes">{titre}</h2>
        <p className="annees__grande num" aria-hidden="true">
          {jalons.map((j, k) => (
            <span key={j.annee} data-actif={k === actif ? 'true' : undefined}>
              {j.annee}
            </span>
          ))}
        </p>
        <span className="annees__regle" aria-hidden="true">
          <span />
        </span>
      </div>
      <ol ref={liste} className="annees__liste">
        {jalons.map((j, k) => (
          <li key={j.annee} data-actif={k === actif ? 'true' : undefined}>
            <span className="annees__annee num">{j.annee}</span>
            <p>{j.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
