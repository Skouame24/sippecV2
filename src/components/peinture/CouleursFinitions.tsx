'use client'

import { useState } from 'react'
import Link from 'next/link'
import { TEINTES, type Teinte } from '@/components/site/SimulateurCouleurs'
import type { Locale } from '@/i18n/config'
import type { Aspect } from '@/content/peintures'

export type FinitionVue = {
  aspect: Aspect
  nom: string
  brillance: number
  texte: string
  pieces: string
  produits: { slug: string; nom: string; href: string }[]
}

const FAMILLES: { id: Teinte['famille']; nom: { fr: string; en: string } }[] = [
  { id: 'blancs', nom: { fr: 'Blancs et neutres', en: 'Whites and neutrals' } },
  { id: 'terres', nom: { fr: 'Terres et ocres', en: 'Earths and ochres' } },
  { id: 'verts', nom: { fr: 'Verts', en: 'Greens' } },
  { id: 'bleus', nom: { fr: 'Bleus et gris', en: 'Blues and greys' } },
  { id: 'vifs', nom: { fr: 'Couleurs vives', en: 'Bright colours' } },
]

/** Lumière de la fenêtre sur l'échantillon : une forme, pas un dégradé (même règle que le simulateur) */
const LUMIERE = [0, 0.1, 0.2, 0.36]

const estFonce = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) < 140
}

/**
  Couleurs et finitions : on choisit une teinte dans le nuancier (familles), et la même teinte
  se montre dans chaque aspect, avec la pièce où il convient et les produits de la gamme qui l'ont.
*/
export default function CouleursFinitions({
  lang,
  finitions,
  simulateur,
  t,
}: {
  lang: Locale
  finitions: FinitionVue[]
  simulateur: string
  t: { nuancier: string; demo: string; essayer: string; pieces: string; produits: string; choisie: string; conseil: string; conseilTexte: string }
}) {
  const [teinte, setTeinte] = useState<Teinte>(TEINTES[5])
  const fonce = estFonce(teinte.hex)

  return (
    <div className="couleurs-finitions">
      <div className="couleurs-finitions__nuancier">
        <p className="couleurs-finitions__titre">{t.nuancier}</p>
        <div className="couleurs-finitions__familles">
          {FAMILLES.map((f) => (
            <fieldset key={f.id}>
              <legend>{f.nom[lang]}</legend>
              <div>
                {TEINTES.filter((x) => x.famille === f.id).map((x) => (
                  <button
                    key={x.code}
                    type="button"
                    aria-pressed={x.code === teinte.code}
                    aria-label={`${x.nom[lang]}, ${x.code}`}
                    title={x.nom[lang]}
                    onClick={() => setTeinte(x)}
                    style={{ background: x.hex }}
                  />
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="couleurs-finitions__choisie" aria-live="polite">
          <span className="couleurs-finitions__pastille" style={{ background: teinte.hex }} aria-hidden="true" />
          <span>
            <small>{t.choisie}</small>
            <b>{teinte.nom[lang]}</b> <span className="num">{teinte.code}</span>
          </span>
          <Link href={`${simulateur}?teinte=${teinte.code}`} className="btn btn-petit">
            {t.essayer}
          </Link>
        </div>
        <p className="couleurs-finitions__demo">{t.demo}</p>
      </div>

      <ul className="couleurs-finitions__liste">
        {finitions.map((f) => (
          <li key={f.aspect}>
            <div
              className={`couleurs-finitions__echantillon ${f.aspect === 'structure' ? 'is-structure' : ''}`}
              style={{ backgroundColor: teinte.hex, color: fonce ? '#fff' : '#0e1a2b' }}
              role="img"
              aria-label={`${teinte.nom[lang]}, ${f.nom}`}
            >
              <span className="couleurs-finitions__reflet" style={{ opacity: LUMIERE[f.brillance] }} />
              <span className="couleurs-finitions__aspect">{f.nom}</span>
            </div>
            <p className="couleurs-finitions__texte">{f.texte}</p>
            <p className="couleurs-finitions__pieces">
              <small>{t.pieces}</small>
              {f.pieces}
            </p>
            {f.produits.length > 0 && (
              <p className="couleurs-finitions__produits">
                <small>{t.produits}</small>
                {f.produits.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && ', '}
                    <Link href={p.href} className="lien">
                      {p.nom}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
        <li className="couleurs-finitions__conseil">
          <small>{t.conseil}</small>
          <p>{t.conseilTexte}</p>
        </li>
      </ul>
    </div>
  )
}
