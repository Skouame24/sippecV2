'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export type EtapeSysteme = { titre: string; dose: string; texte: string; image?: string; href: string; couleur: string; nom: string }

/**
 * Moment épinglé : un pan de mur en 3D se construit couche par couche
 * pendant que le lecteur fait défiler les étapes du système SIPPEC.
 */
export default function SystemeMur({ etapes, support }: { etapes: EtapeSysteme[]; support: string }) {
  const [etape, setEtape] = useState(-1)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) setEtape(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((r) => r && io.observe(r))
    return () => io.disconnect()
  }, [])

  const courante = etapes[Math.max(0, etape)]

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Scène épinglée */}
      <div className="lg:col-span-6 sticky top-[4.75rem] lg:top-24 z-10 self-start h-[min(70vh,36rem)] max-lg:h-[17rem] max-lg:bg-blanc max-lg:-mx-[var(--gouttiere)] relative">
        <div className="absolute inset-0 grid place-items-center [perspective:1400px]">
          <div className="relative w-[min(78%,22rem)] aspect-square [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-38deg)] transition-transform duration-700">
            {/* support brut */}
            <div className="absolute inset-0 rounded-md bg-[#9ea4a8] [background-image:radial-gradient(#878d91_1px,transparent_1.5px)] [background-size:9px_9px] shadow-[18px_30px_40px_-10px_rgba(10,40,70,0.45)]" />
            <div className="absolute left-0 right-0 top-full h-7 origin-top bg-[#7f868b] [transform:rotateX(-90deg)]" />
            {etapes.map((c, i) => (
              <div
                key={c.titre}
                className="absolute inset-0 rounded-md transition-[transform,opacity] duration-700 ease-[var(--ease-out)]"
                style={{
                  background: c.couleur,
                  transform: `translateZ(${(i + 1) * 16 + (etape >= i ? 0 : 140)}px)`,
                  opacity: etape >= i ? 1 : 0,
                  boxShadow: '0 1px 0 rgba(255,255,255,.5) inset, 10px 18px 24px -12px rgba(10,40,70,.35)',
                }}
              />
            ))}
          </div>
        </div>
        {courante?.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={courante.image}
            src={courante.image}
            alt=""
            className="absolute right-[4%] bottom-[4%] w-[34%] max-w-[11rem] aspect-square object-contain bg-blanc rounded-[1rem_2rem_1rem_1rem] p-3 shadow-[0_30px_40px_-24px_rgba(22,24,27,0.6)] animate-[mega-item_500ms_var(--ease-out)_both]"
          />
        )}
        <p className="absolute left-0 bottom-0 text-sm text-gris m-0 max-lg:hidden">{support}</p>
      </div>

      {/* Étapes */}
      <ol className="lg:col-span-5 lg:col-start-8">
        {etapes.map((c, i) => (
          <li
            key={c.titre}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-i={i}
            className={`min-h-[60vh] max-lg:min-h-[70vh] flex flex-col justify-center transition-opacity duration-500 ${
              etape === i ? 'opacity-100' : 'lg:opacity-35'
            }`}
          >
            <span className="chiffres font-titre font-medium text-[4.5rem] leading-none text-orange">{i + 1}</span>
            <h3 className="h-section text-[clamp(1.8rem,3vw,2.8rem)] mt-3 mb-0">{c.titre}</h3>
            <p className="font-titre font-medium text-lg text-orange-fonce mt-2 mb-0">{c.dose}</p>
            <p className="text-lg text-gris mt-4 mb-5 max-w-[40ch]">{c.texte}</p>
            <Link href={c.href} className="lien font-medium self-start">
              {c.nom}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
