'use client'

import { useEffect, useRef } from 'react'

/** Les repères du groupe sur une règle qui se remplit d'orange pendant le défilement. */
export default function Reperes({ titre, jalons }: { titre: string; jalons: { annee: string; texte: string }[] }) {
  const piste = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = piste.current
    if (!el) return
    const items = Array.from(el.querySelectorAll('li'))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1')
      items.forEach((li) => li.classList.add('atteint'))
      return
    }
    let raf = 0
    let actif = false
    let vertical = false
    const mesurer = () => {
      vertical = window.matchMedia('(max-width: 767px)').matches
    }
    const maj = () => {
      raf = 0
      if (!actif) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.25)))
      el.style.setProperty('--p', p.toFixed(4))
      items.forEach((li) => {
        const pos = vertical ? li.offsetTop / el.clientHeight : li.offsetLeft / el.clientWidth
        li.classList.toggle('atteint', p > pos + 0.015)
      })
      raf = requestAnimationFrame(maj)
    }
    mesurer()
    window.addEventListener('resize', mesurer)
    const io = new IntersectionObserver(([e]) => {
      actif = e.isIntersecting
      if (actif && !raf) raf = requestAnimationFrame(maj)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      window.removeEventListener('resize', mesurer)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="reperes">
      <h3 className="t-titre m-0">{titre}</h3>
      <div ref={piste} className="piste mt-5">
        <span className="regle" aria-hidden="true">
          <span />
        </span>
        <ol>
          {jalons.map((j) => (
            <li key={j.annee}>
              <span className="annee">{j.annee}</span>
              <p>{j.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
