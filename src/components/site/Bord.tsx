'use client'

import { useEffect, useRef } from 'react'

export type FormeBord = 'courbe' | 'dents' | 'coulure'

/*
  Fin de section. Le bord appartient à la section suivante : il reprend son fond (couleur, grain, trame)
  et se pose sur le bas de la section précédente, découpé par clip-path.
  - courbe  : se bombe à l'entrée dans l'écran puis s'aplatit, avec un léger élan quand on défile vite ;
  - dents   : le filetage d'un tube, qui glisse pendant le défilement ;
  - coulure : la peinture de la section précédente coule dans la suivante, les gouttes s'allongent.
*/

const pc = (v: number, total: number) => `${((v / total) * 100).toFixed(2)}%`

function courbe(p: number, sens: 1 | -1, elan: number) {
  const n = 40
  const bombe = 0.62 - 0.5 * p + elan
  const pts = ['0% 100%']
  for (let k = 0; k <= n; k++) {
    const x = k / n
    const xs = sens > 0 ? x : 1 - x
    const y = 1 - (0.05 + 0.24 * xs + bombe * Math.sin(Math.PI * x) * (1 - 0.3 * xs))
    pts.push(`${(x * 100).toFixed(2)}% ${(Math.min(1, Math.max(0, y)) * 100).toFixed(2)}%`)
  }
  pts.push('100% 100%')
  return `polygon(${pts.join(',')})`
}

function dents(l: number, phase: number) {
  const P = 17
  const pts = ['0% 100%']
  for (let x = -P - (phase % P); x <= l + P; x += P) pts.push(`${x.toFixed(1)}px 100%`, `${(x + P / 2).toFixed(1)}px 0%`)
  pts.push('100% 100%')
  return `polygon(${pts.join(',')})`
}

const GOUTTES = [
  { x: 0.045, w: 16, l: 0.5 },
  { x: 0.11, w: 26, l: 0.92 },
  { x: 0.17, w: 12, l: 0.36 },
  { x: 0.255, w: 20, l: 0.66 },
  { x: 0.33, w: 13, l: 0.42 },
  { x: 0.405, w: 30, l: 1 },
  { x: 0.47, w: 14, l: 0.48 },
  { x: 0.56, w: 22, l: 0.78 },
  { x: 0.64, w: 12, l: 0.32 },
  { x: 0.715, w: 26, l: 0.88 },
  { x: 0.79, w: 15, l: 0.5 },
  { x: 0.87, w: 21, l: 0.7 },
  { x: 0.945, w: 13, l: 0.4 },
]

function coulure(l: number, h: number, p: number) {
  const petit = l < 700
  const gouttes = petit ? GOUTTES.filter((_, i) => i % 2 === 1) : GOUTTES
  const echelle = petit ? 0.7 : 1
  const base = (x: number) => h * (0.1 + 0.035 * Math.sin((x / l) * Math.PI * 3 + 0.8))
  const pousse = 0.28 + 0.72 * (1 - Math.pow(1 - p, 2))
  const pts = ['0% 100%']
  const point = (x: number, y: number) => pts.push(`${pc(x, l)} ${pc(y, h)}`)
  const pas = Math.PI / 12
  let x = 0
  for (const g of gouttes) {
    const r = (g.w * echelle) / 2
    const rb = r * 1.16
    const f = Math.max(4, r * 0.8)
    const xc = g.x * l
    const yb = base(xc)
    const L = Math.max(rb + f + 2, g.l * pousse * (h - yb - 4))
    for (; x < xc - r - f; x += 10) point(x, base(x))
    for (let a = -Math.PI / 2; a <= 0.001; a += pas) point(xc - r - f + f * Math.cos(a), yb + f + f * Math.sin(a))
    const cy = yb + L - rb
    for (let a = Math.PI; a >= -0.001; a -= pas) point(xc + rb * Math.cos(a), cy + rb * Math.sin(a))
    for (let a = Math.PI; a <= 1.5 * Math.PI + 0.001; a += pas) point(xc + r + f + f * Math.cos(a), yb + f + f * Math.sin(a))
    x = xc + r + f + 8
  }
  for (; x < l; x += 10) point(x, base(x))
  point(l, base(l))
  pts.push('100% 100%')
  return `polygon(${pts.join(',')})`
}

function forme(f: FormeBord, l: number, h: number, p: number, sens: 1 | -1, elan: number, phase: number) {
  if (f === 'dents') return dents(l, phase)
  if (f === 'coulure') return coulure(l, h, p)
  return courbe(p, sens, elan)
}

export default function Bord({ forme: f = 'courbe', sens = 1, className = '' }: { forme?: FormeBord; sens?: 1 | -1; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let l = el.clientWidth || 1440
    let h = el.clientHeight || 120
    let raf = 0
    let actif = false
    let pAff = -1
    let elan = 0
    let phase = 0
    let dernierY = window.scrollY

    const progression = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      return Math.min(1, Math.max(0, (vh - r.bottom) / (vh * 0.8)))
    }
    const dessiner = (p: number) => {
      el.style.clipPath = forme(f, l, h, p, sens, elan, phase)
    }
    const mesurer = () => {
      l = el.clientWidth || l
      h = el.clientHeight || h
      // la trame de points reste alignée avec celle de la section
      if (el.classList.contains('trame')) el.style.backgroundPosition = `0 ${h % 24}px`
      dessiner(reduit ? 0.5 : progression())
    }
    const boucle = () => {
      raf = 0
      if (!actif) return
      const y = window.scrollY
      const v = y - dernierY
      dernierY = y
      const p = progression()
      if (f === 'courbe') elan += (Math.max(-0.14, Math.min(0.14, v * 0.004)) - elan) * 0.12
      if (f === 'dents') phase = y * 0.12
      if (Math.abs(p - pAff) > 0.001 || Math.abs(elan) > 0.002 || (f === 'dents' && v !== 0)) {
        pAff = p
        dessiner(p)
      }
      raf = requestAnimationFrame(boucle)
    }

    const ro = new ResizeObserver(mesurer)
    ro.observe(el)
    if (reduit) return () => ro.disconnect()

    const io = new IntersectionObserver(
      ([e]) => {
        actif = e.isIntersecting
        if (actif && !raf) {
          dernierY = window.scrollY
          raf = requestAnimationFrame(boucle)
        }
      },
      { rootMargin: '80px 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [f, sens])

  return <div ref={ref} aria-hidden="true" className={`bord bord-${f} ${className}`} style={{ clipPath: forme(f, 1440, 120, 0.3, sens, 0, 0) }} />
}
