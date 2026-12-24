'use client'

import { useEffect, useMemo, useState } from 'react'
import type { Locale } from '@/i18n/config'

/*
  Simulateur de couleurs. Les teintes ci-dessous sont des exemples de démonstration :
  le nuancier SIPPEC (noms, codes et références Pantone) est à fournir par SIPPEC (A-CONFIRMER.md).
*/
export type Teinte = { code: string; nom: { fr: string; en: string }; hex: string; famille: 'blancs' | 'terres' | 'verts' | 'bleus' | 'vifs' }

/** Passe à true quand le nuancier SIPPEC réel (codes, références Pantone) remplace les teintes de démonstration */
const NUANCIER_REEL = false

export const TEINTES: Teinte[] = [
  { code: 'SP-0101', nom: { fr: 'Blanc coton', en: 'Cotton white' }, hex: '#f3f0e8', famille: 'blancs' },
  { code: 'SP-0104', nom: { fr: 'Ivoire', en: 'Ivory' }, hex: '#ece3cd', famille: 'blancs' },
  { code: 'SP-0112', nom: { fr: 'Lin', en: 'Linen' }, hex: '#ddd2bd', famille: 'blancs' },
  { code: 'SP-0120', nom: { fr: 'Gris perle', en: 'Pearl grey' }, hex: '#cfd0cc', famille: 'blancs' },
  { code: 'SP-0203', nom: { fr: 'Sable', en: 'Sand' }, hex: '#d8bf98', famille: 'terres' },
  { code: 'SP-0211', nom: { fr: 'Ocre', en: 'Ochre' }, hex: '#c98f45', famille: 'terres' },
  { code: 'SP-0218', nom: { fr: 'Terracotta', en: 'Terracotta' }, hex: '#b8573a', famille: 'terres' },
  { code: 'SP-0224', nom: { fr: 'Latérite', en: 'Laterite' }, hex: '#8e3e2b', famille: 'terres' },
  { code: 'SP-0302', nom: { fr: 'Sauge', en: 'Sage' }, hex: '#a9b79c', famille: 'verts' },
  { code: 'SP-0309', nom: { fr: 'Olive', en: 'Olive' }, hex: '#7d8656', famille: 'verts' },
  { code: 'SP-0315', nom: { fr: 'Forêt', en: 'Forest' }, hex: '#3f6b4c', famille: 'verts' },
  { code: 'SP-0321', nom: { fr: 'Lagune', en: 'Lagoon' }, hex: '#2e7f86', famille: 'verts' },
  { code: 'SP-0404', nom: { fr: 'Ciel', en: 'Sky' }, hex: '#b9d6e6', famille: 'bleus' },
  { code: 'SP-0410', nom: { fr: 'Bleu SIPPEC', en: 'SIPPEC blue' }, hex: '#008cc8', famille: 'bleus' },
  { code: 'SP-0416', nom: { fr: 'Atlantique', en: 'Atlantic' }, hex: '#0a5195', famille: 'bleus' },
  { code: 'SP-0422', nom: { fr: 'Ardoise', en: 'Slate' }, hex: '#4a5560', famille: 'bleus' },
  { code: 'SP-0505', nom: { fr: 'Mangue', en: 'Mango' }, hex: '#f2a23a', famille: 'vifs' },
  { code: 'SP-0510', nom: { fr: 'Orange SIPPEC', en: 'SIPPEC orange' }, hex: '#f15e22', famille: 'vifs' },
  { code: 'SP-0514', nom: { fr: 'Soleil', en: 'Sun' }, hex: '#f2cf55', famille: 'vifs' },
  { code: 'SP-0520', nom: { fr: 'Bissap', en: 'Hibiscus' }, hex: '#9b2f45', famille: 'vifs' },
]

const T = {
  fr: { mur: 'Mur intérieur', facade: 'Façade', finition: 'Finition', mat: 'Mat', satin: 'Satiné', brillant: 'Brillant', telecharger: 'Télécharger la fiche couleur', teinte: 'Teinte', apercu: 'Aperçu de la teinte sur un mur', produit: 'Produit conseillé' },
  en: { mur: 'Interior wall', facade: 'Façade', finition: 'Finish', mat: 'Matt', satin: 'Satin', brillant: 'Gloss', telecharger: 'Download the colour card', teinte: 'Colour', apercu: 'Colour preview on a wall', produit: 'Recommended product' },
}

const PRODUIT = {
  mur: { mat: 'Royal Vinylique Mat', satin: 'Royal Vinylique Satinée', brillant: 'Royal Glycéro Brillant' },
  facade: { mat: 'Royal Mat Intérieur et Extérieur', satin: 'Royal Vinylique Veloutée', brillant: 'Champion Glycéro Brillant' },
}

/** Clair ou foncé : pour écrire lisiblement sur la teinte */
const estFonce = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140
}

/** Police réellement calculée d'une classe (les variables next/font ne se lisent pas dans un canvas) */
const policeDe = (classe: string) => {
  const e = document.createElement('span')
  e.className = classe
  document.body.appendChild(e)
  const f = getComputedStyle(e).fontFamily
  e.remove()
  return f || 'sans-serif'
}

export default function SimulateurCouleurs({ lang, compact = false }: { lang: Locale; compact?: boolean }) {
  const t = T[lang]
  const [teinte, setTeinte] = useState(TEINTES[6])
  const [surface, setSurface] = useState<'mur' | 'facade'>('mur')
  const [aspect, setAspect] = useState<'mat' | 'satin' | 'brillant'>('mat')
  // Lien depuis la page Peintures : ?teinte=SP-0218&aspect=satin&surface=facade
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const x = TEINTES.find((y) => y.code === q.get('teinte'))
    const a = q.get('aspect')
    const s = q.get('surface')
    /* eslint-disable react-hooks/set-state-in-effect -- lecture unique de l'adresse au montage */
    if (x) setTeinte(x)
    if (a === 'mat' || a === 'satin' || a === 'brillant') setAspect(a)
    if (s === 'mur' || s === 'facade') setSurface(s)
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])
  const rgb = useMemo(() => {
    const n = parseInt(teinte.hex.slice(1), 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(', ')
  }, [teinte])

  const telecharger = async () => {
    const c = document.createElement('canvas')
    c.width = 1200
    c.height = 1500
    const ctx = c.getContext('2d')!
    await document.fonts.ready
    const titre = policeDe('t-titre')
    const texte = getComputedStyle(document.body).fontFamily || 'sans-serif'
    ctx.fillStyle = '#edefec'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.fillStyle = teinte.hex
    ctx.fillRect(60, 60, 1080, 960)
    ctx.fillStyle = '#1a1c1f'
    ctx.font = `600 88px ${titre}`
    ctx.fillText(teinte.nom[lang], 60, 1140)
    ctx.font = `400 38px ${texte}`
    ctx.fillStyle = '#45494b'
    ctx.fillText(`${teinte.code} (${lang === 'fr' ? 'démonstration' : 'demo'})     HEX ${teinte.hex.toUpperCase()}     RVB ${rgb}`, 60, 1210)
    ctx.fillText(`${t.produit} : ${PRODUIT[surface][aspect]} (${t[aspect].toLowerCase()})`, 60, 1270)
    ctx.fillText(lang === 'fr' ? 'Référence Pantone : communiquée par SIPPEC' : 'Pantone reference: supplied by SIPPEC', 60, 1330)
    // Nuancier de démonstration : la mention figure sur la fiche, pas seulement en bas de page
    ctx.fillStyle = '#a65500'
    ctx.fillText(lang === 'fr' ? 'Teinte de démonstration : le nuancier SIPPEC reste à intégrer.' : 'Demo colour: the SIPPEC colour chart is still to be added.', 60, 1385)
    ctx.fillStyle = '#1a1c1f'
    ctx.font = `600 40px ${titre}`
    ctx.fillText('SIPPEC   sippec.ci', 60, 1440)
    const a = document.createElement('a')
    a.download = `sippec-${teinte.code.toLowerCase()}.png`
    a.href = c.toDataURL('image/png')
    a.click()
  }

  const fonce = estFonce(teinte.hex)
  const lumiere = aspect === 'brillant' ? 0.26 : aspect === 'satin' ? 0.16 : 0.08

  return (
    <div className="grille items-start gap-y-8">
      {/* Mur : aplats seulement, la lumière de la fenêtre est une forme, pas un dégradé */}
      <div
        role="img"
        aria-label={`${t.apercu} : ${teinte.nom[lang]}`}
        className={`${compact ? 'lg:col-span-7' : 'lg:col-span-8'} relative overflow-hidden rounded-[2px] isolate ${compact ? 'min-h-[20rem]' : 'min-h-[26rem] lg:min-h-[36rem]'}`}
        style={{ backgroundColor: teinte.hex, transition: 'background-color 420ms cubic-bezier(.16,1,.3,1)' }}
      >
        <span className="absolute inset-0 bg-blanc transition-opacity duration-500" style={{ opacity: lumiere, clipPath: 'polygon(14% 0, 46% 0, 70% 100%, 30% 100%)' }} />
        {surface === 'facade' ? (
          <>
            <span className="absolute left-[8%] top-[14%] w-[22%] h-[38%] bg-[#2b3036] shadow-[inset_0_0_0_8px_#edefec]" />
            <span className="absolute left-[38%] top-[14%] w-[22%] h-[38%] bg-[#2b3036] shadow-[inset_0_0_0_8px_#edefec]" />
            <span className="absolute right-[10%] bottom-[12%] w-[18%] h-[60%] bg-[#7a5235] shadow-[inset_0_0_0_8px_#edefec]" />
            <span className="absolute inset-x-0 bottom-0 h-[12%] bg-[#b7b9b4]" />
          </>
        ) : (
          <>
            <span className="absolute left-[10%] top-[16%] w-[26%] aspect-[4/5] bg-blanc p-[1.4%]">
              <span className="block size-full bg-[#d9cdb5]" />
            </span>
            <span className="absolute inset-x-0 bottom-0 h-[9%] bg-[#e2e5e1]" />
            <span className="absolute inset-x-0 bottom-[9%] h-[2.2%] bg-blanc" />
          </>
        )}
        <span className={`absolute left-5 top-5 flex items-baseline gap-3 ${fonce ? 'text-platre' : 'text-encre'}`}>
          <span className="t-bloc">{teinte.nom[lang]}</span>
          <span className="text-[0.9rem] opacity-75">{lang === 'fr' ? 'teinte indicative' : 'indicative colour'}</span>
        </span>
      </div>

      {/* Réglages */}
      <div className={`${compact ? 'lg:col-span-5' : 'lg:col-span-4'} flex flex-col gap-7`}>
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${t.mur}, ${t.facade}`}>
            {(['mur', 'facade'] as const).map((s) => (
              <button key={s} type="button" aria-pressed={surface === s} onClick={() => setSurface(s)} className="btn btn-trait btn-petit">
                {t[s]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.finition}>
            {(['mat', 'satin', 'brillant'] as const).map((a) => (
              <button key={a} type="button" aria-pressed={aspect === a} onClick={() => setAspect(a)} className="btn btn-trait btn-petit">
                {t[a]}
              </button>
            ))}
          </div>
        </div>
        <fieldset className="m-0 p-0 border-0">
          <legend className="p-0 mb-2 font-semibold text-[14px]">{t.teinte}</legend>
          <div className="grid grid-cols-5 gap-2">
            {TEINTES.map((x) => (
              <button
                key={x.code}
                type="button"
                aria-pressed={x.code === teinte.code}
                aria-label={x.nom[lang]}
                title={x.nom[lang]}
                onClick={() => setTeinte(x)}
                className={`aspect-square rounded-[2px] cursor-pointer transition-shadow duration-200 ${
                  x.code === teinte.code ? 'shadow-[0_0_0_2px_#edefec,0_0_0_4px_#1a1c1f]' : 'shadow-[inset_0_0_0_1px_rgba(26,28,31,0.12)] hover:shadow-[inset_0_0_0_2px_#1a1c1f]'
                }`}
                style={{ background: x.hex }}
              />
            ))}
          </div>
        </fieldset>
        <dl className="m-0 border-t border-encre">
          {/* Codes, HEX et fiche couleur reviendront avec le nuancier réel : une teinte de démonstration ne doit pas pouvoir se commander */}
          {[[t.produit, PRODUIT[surface][aspect], false]].map(([k, v, chiffre]) => (
            <div key={String(k)} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-2.5 border-b border-trait items-baseline">
              <dt className="text-[14px] second">{k}</dt>
              <dd className={`m-0 text-right ${chiffre ? 'num text-[1.1rem]' : 'font-semibold text-[15px]'}`}>{v}</dd>
            </div>
          ))}
        </dl>
        {NUANCIER_REEL && (
          <button type="button" onClick={telecharger} className="btn btn-plein self-start">
            {t.telecharger}
          </button>
        )}
      </div>
    </div>
  )
}
