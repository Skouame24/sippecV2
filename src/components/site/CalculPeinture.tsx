'use client'

import Link from 'next/link'
import { useId, useMemo, useState } from 'react'
import type { Locale } from '@/i18n/config'

/** Rendements et conditionnements relevés sur les fiches produit SIPPEC (m² par kg et par couche) */
const PEINTURES = [
  { slug: 'royal-vinylique-mat', nom: { fr: 'Royal Vinylique Mat', en: 'Royal Vinyl Matt' }, min: 6, max: 8, seaux: [30, 15, 5] },
  { slug: 'royal-vinylique-veloute', nom: { fr: 'Royal Vinylique Velouté', en: 'Royal Vinyl Velvet' }, min: 7, max: 9, seaux: [25] },
  { slug: 'royal-glycero-brillant', nom: { fr: 'Royal Glycéro Brillant', en: 'Royal Alkyd Gloss' }, min: 8, max: 10, seaux: [20, 10, 4, 1] },
  { slug: 'champion-vinylique-interieur', nom: { fr: 'Champion Vinylique Intérieur', en: 'Champion Vinyl Interior' }, min: 4, max: 6, seaux: [30, 15, 5] },
  { slug: 'champion-glycero-brillant', nom: { fr: 'Champion Glycéro Brillant', en: 'Champion Alkyd Gloss' }, min: 6, max: 8, seaux: [20, 10, 4, 1] },
  // Fiche technique Prince Vinylique : 6 m²/kg par couche (l'ancien site indiquait 3 à 5)
  { slug: 'prince-vinylique', nom: { fr: 'Prince Vinylique', en: 'Prince Vinyl' }, min: 6, max: 6, seaux: [30] },
]
/** Système complet (ordre et rendements des fiches P77 et Fixoprim) : Fixoprim 6 à 8 m²/kg, enduit P77 0,35 à 0,5 kg/m² par couche (2 couches) */
const FIXOPRIM = { min: 6, max: 8 }
const P77 = { min: 0.35, max: 0.5 }

const T = {
  fr: {
    surface: 'Surface à peindre',
    piece: 'Calculer depuis une pièce',
    longueur: 'Longueur',
    largeur: 'Largeur',
    hauteur: 'Hauteur',
    produit: 'Peinture',
    couvre: 'Calcul disponible pour les peintures murales dont la fiche donne un rendement en m²/kg. Pour les autres produits, voyez la fiche technique ou demandez un devis.',
    couches: 'Nombre de couches',
    systeme: 'Ajouter la préparation (Fixoprim + 2 couches d’enduit P77)',
    besoin: 'Il vous faut',
    entre: 'entre',
    et: 'et',
    soit: 'Conditionnement conseillé :',
    seau: 'seau',
    seaux: 'seaux',
    de: 'de',
    preparation: 'Préparation',
    devis: 'Demander un devis pour cette quantité',
    note: 'Estimation d’après les rendements des fiches techniques ; la consommation réelle dépend du support et de l’application.',
  },
  en: {
    surface: 'Area to paint',
    piece: 'Work it out from a room',
    longueur: 'Length',
    largeur: 'Width',
    hauteur: 'Height',
    produit: 'Paint',
    couvre: 'Available for the wall paints whose data sheet gives a coverage in m²/kg. For other products, see the data sheet or request a quote.',
    couches: 'Number of coats',
    systeme: 'Add surface preparation (Fixoprim + 2 coats of P77 filler)',
    besoin: 'You need',
    entre: 'between',
    et: 'and',
    soit: 'Suggested packs:',
    seau: 'bucket',
    seaux: 'buckets',
    de: 'of',
    preparation: 'Preparation',
    devis: 'Request a quote for this quantity',
    note: 'Estimate based on the yields in the technical data sheets; actual use depends on the surface and application.',
  },
}

const fmt = (n: number, lang: Locale) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: 1 })

/** Combinaison de seaux couvrant la quantité, en privilégiant les grands formats */
function seauxPour(kg: number, formats: number[]) {
  const res: [number, number][] = []
  let reste = kg
  const tries = [...formats].sort((a, b) => b - a)
  tries.forEach((f, i) => {
    const plusPetit = i === tries.length - 1
    const n = plusPetit ? Math.ceil(reste / f) : Math.floor(reste / f)
    if (n > 0) {
      res.push([n, f])
      reste -= n * f
    }
  })
  return res
}

export default function CalculPeinture({ lang, devis }: { lang: Locale; devis: string }) {
  const t = T[lang]
  const id = useId()
  const [surface, setSurface] = useState(60)
  const [dims, setDims] = useState({ l: 4, w: 3.5, h: 2.7 })
  const [slug, setSlug] = useState(PEINTURES[0].slug)
  const [couches, setCouches] = useState(2)
  const [systeme, setSysteme] = useState(true)

  const p = PEINTURES.find((x) => x.slug === slug)!
  const r = useMemo(() => {
    const s = Math.max(0, surface)
    const min = (s * couches) / p.max
    const max = (s * couches) / p.min
    return {
      min,
      max,
      seaux: seauxPour(max, p.seaux),
      fixo: [s / FIXOPRIM.max, s / FIXOPRIM.min],
      p77: [s * P77.min * 2, s * P77.max * 2],
    }
  }, [surface, couches, p])

  // Un seul rendement (fiche à valeur unique) : une quantité, pas une fourchette « 13–13 »
  const quantite = r.min === r.max ? fmt(r.min, lang) : `${fmt(r.min, lang)}–${fmt(r.max, lang)}`
  const detail =
    lang === 'fr'
      ? `${p.nom.fr} : ${quantite} kg pour ${fmt(surface, lang)} m², ${couches} couche${couches > 1 ? 's' : ''}`
      : `${p.nom.en}: ${quantite} kg for ${fmt(surface, lang)} m², ${couches} coat${couches > 1 ? 's' : ''}`

  return (
    <div className="grille items-start gap-y-10">
      <div className="lg:col-span-6 grid grid-cols-1 gap-7">
        <div className="champ">
          <label htmlFor={`${id}-s`}>{t.surface}</label>
          <span className="saisie grande max-w-xs">
            <input id={`${id}-s`} type="number" inputMode="decimal" min={1} value={surface} onChange={(e) => setSurface(Number(e.target.value))} />
            <span className="unite" aria-hidden="true">
              m²
            </span>
          </span>
        </div>
        <details className="group -mt-2">
          <summary className="cible cursor-pointer w-fit text-[15px] font-semibold lien list-none [&::-webkit-details-marker]:hidden">{t.piece}</summary>
          <div className="grid grid-cols-3 gap-3 mt-4 max-w-md">
            {(['l', 'w', 'h'] as const).map((k) => (
              <div key={k} className="champ">
                <label htmlFor={`${id}-${k}`} className="!font-normal second">
                  {k === 'l' ? t.longueur : k === 'w' ? t.largeur : t.hauteur}
                </label>
                <span className="saisie">
                  <input
                    id={`${id}-${k}`}
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    value={dims[k]}
                    onChange={(e) => {
                      const d = { ...dims, [k]: Number(e.target.value) }
                      setDims(d)
                      setSurface(Math.round(2 * (d.l + d.w) * d.h * 10) / 10)
                    }}
                  />
                  <span className="unite !text-[1rem] !pl-0" aria-hidden="true">
                    m
                  </span>
                </span>
              </div>
            ))}
          </div>
        </details>
        <div className="champ">
          <label htmlFor={`${id}-p`}>{t.produit}</label>
          <span className="saisie">
            <select id={`${id}-p`} value={slug} onChange={(e) => setSlug(e.target.value)}>
              {PEINTURES.map((x) => (
                <option key={x.slug} value={x.slug}>
                  {x.nom[lang]} ({x.min === x.max ? x.min : `${x.min}–${x.max}`} m²/kg)
                </option>
              ))}
            </select>
          </span>
          <p className="aide">{t.couvre}</p>
        </div>
        <fieldset className="m-0 p-0 border-0">
          <legend className="p-0 mb-2 font-semibold text-[14px]">{t.couches}</legend>
          <div className="flex gap-2">
            {[1, 2, 3].map((n) => (
              <label key={n} className="cursor-pointer">
                <input type="radio" name={`${id}-c`} className="peer sr-only" checked={couches === n} onChange={() => setCouches(n)} />
                <span className="pastille peer-checked:bg-encre peer-checked:text-platre peer-checked:shadow-none peer-focus-visible:outline-3 peer-focus-visible:outline-orange peer-focus-visible:outline-offset-2">
                  {n}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex items-start gap-3 cursor-pointer text-[15px]">
          <input type="checkbox" checked={systeme} onChange={(e) => setSysteme(e.target.checked)} className="mt-1 size-4 accent-encre" />
          {t.systeme}
        </label>
      </div>

      <div className="lg:col-span-5 lg:col-start-8 rounded-[2px] bg-encre text-platre p-[clamp(24px,2.6vw,40px)] flex flex-col lg:sticky lg:top-24" aria-live="polite">
        <p className="m-0 text-platre/75">{t.besoin}</p>
        <p className="num text-[clamp(3rem,5.4vw,5.2rem)] leading-[0.85] mt-3 mb-0 whitespace-nowrap">
          {quantite}
          <span className="text-[0.45em] ml-2 text-platre/75">kg</span>
        </p>
        <p className="mt-3 mb-0 font-semibold">{p.nom[lang]}</p>
        <dl className="m-0 mt-7 border-t border-platre/25">
          <div className="py-3 border-b border-platre/25">
            <dt className="text-[14px] text-platre/70">{t.soit}</dt>
            <dd className="m-0 mt-1 font-semibold">{r.seaux.map(([n, f]) => `${n} ${n > 1 ? t.seaux : t.seau} ${t.de} ${f} kg`).join(' + ')}</dd>
          </div>
          {systeme && (
            <div className="py-3 border-b border-platre/25">
              <dt className="text-[14px] text-platre/70">{t.preparation}</dt>
              <dd className="m-0 mt-1">
                Fixoprim{lang === 'fr' ? '\u00a0' : ''}: <span className="num text-[1.1rem]">{fmt(r.fixo[0], lang)}–{fmt(r.fixo[1], lang)} kg</span>
              </dd>
              <dd className="m-0">
                {lang === 'fr' ? 'Enduit P77' : 'P77 filler'} : <span className="num text-[1.1rem]">{fmt(r.p77[0], lang)}–{fmt(r.p77[1], lang)} kg</span>
              </dd>
            </div>
          )}
        </dl>
        <Link href={`${devis}?produit=${slug}&detail=${encodeURIComponent(detail)}`} className="btn mt-8 self-start whitespace-normal text-left min-h-[50px] py-3">
          {t.devis}
        </Link>
        <p className="text-[13px] leading-snug text-platre/65 mt-5 mb-0">{t.note}</p>
      </div>
    </div>
  )
}
