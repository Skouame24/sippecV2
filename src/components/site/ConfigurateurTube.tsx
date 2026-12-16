'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Tableau } from '@/content/catalogue'
import type { Locale } from '@/i18n/config'
import TubeMarque from '@/components/da/TubeMarque'

const L = {
  diametre: { fr: 'Diamètre extérieur, en mm', en: 'Outside diameter, mm' },
  pression: { fr: 'Pression nominale', en: 'Nominal pressure' },
  paroi: { fr: 'Épaisseur de paroi', en: 'Wall thickness' },
  interieur: { fr: 'Diamètre intérieur', en: 'Inside diameter' },
  assemblage: { fr: 'Assemblage', en: 'Jointing' },
  coller: { fr: 'à coller', en: 'solvent cement' },
  joint: { fr: 'à joint ou à coller', en: 'rubber ring or solvent cement' },
  marquage: { fr: 'Marquage imprimé sur ce tube', en: 'Marking printed on this pipe' },
  devis: { fr: 'Demander un devis pour ce tube', en: 'Request a quote for this pipe' },
  indispo: { fr: 'non fabriqué dans ce diamètre', en: 'not made in this diameter' },
  aConfirmer: { fr: 'épaisseur à confirmer par SIPPEC', en: 'wall thickness to be confirmed by SIPPEC' },
  noteConfirmer: { fr: 'en Ø', en: 'in Ø' },
  label: { fr: 'Tube PVC-U pression en 3D, marqué selon le choix', en: '3D PVC-U pressure pipe, marked as selected' },
  ext: { fr: 'diamètre extérieur', en: 'outside diameter' },
  paroiEn: { fr: 'paroi en', en: 'wall in' },
  emboiture: { fr: 'Emboîture', en: 'Socket' },
}

const nombre = (s: string) => parseFloat(s.replace(',', '.'))
const virgule = (n: number, lang: Locale) => (lang === 'fr' ? n.toFixed(1).replace('.', ',') : n.toFixed(1))
const pnLisible = (pn: string) => pn.replace(/^PN/, 'PN ')

/**
  Choix d'un tube PVC-U pression à partir du tableau de la fiche technique :
  diamètre + PN donnent l'épaisseur réelle, et le tube 3D s'imprime avec le marquage correspondant.
*/
export default function ConfigurateurTube({ tableau, lang, lienDevis }: { tableau: Tableau; lang: Locale; lienDevis: string }) {
  const pns = tableau.colonnes.slice(1)
  const lignes = tableau.lignes
  const [iD, setID] = useState(Math.max(0, lignes.findIndex((l) => l[0] === '110')))
  const ligne = lignes[iD]
  // Une case « à confirmer » n'est pas proposée : ni épaisseur, ni marquage, ni devis sur une valeur douteuse
  const douteux = pns.map((p) => !!tableau.aConfirmer?.includes(`${ligne[0]}|${p}`))
  const dispo = pns.map((_, j) => ligne[j + 1] !== '–' && !douteux[j])
  const [iPN, setIPN] = useState(Math.max(0, pns.indexOf('PN16')))
  const j = dispo[iPN] ? iPN : dispo.lastIndexOf(true)

  const D = nombre(ligne[0])
  const e = ligne[j + 1]
  const di = D - 2 * nombre(e)
  const pn = pns[j]
  const marquage = `SIPPEC  PVC-U  ${ligne[0]} × ${e}  ${pn}  ISO 1452-2:2009  AGRÉMENT ONEP  CÔTE D’IVOIRE`
  const assemblage = D <= 125 ? L.coller[lang] : L.joint[lang]

  return (
    <div className="grille items-center">
      <div className="lg:col-span-5 lg:row-start-1">
        <fieldset className="m-0 p-0 border-0">
          <legend className="t-titre mb-3">{L.diametre[lang]}</legend>
          <div className="flex flex-wrap gap-1.5">
            {lignes.map((l, i) => (
              <label key={l[0]} className="cursor-pointer">
                <input type="radio" name="diametre" className="peer sr-only" checked={i === iD} onChange={() => setID(i)} />
                <span className="pastille peer-checked:bg-encre peer-checked:text-platre peer-checked:shadow-none peer-focus-visible:outline-3 peer-focus-visible:outline-encre peer-focus-visible:outline-offset-2">
                  {l[0]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="m-0 p-0 border-0 mt-7">
          <legend className="t-titre mb-3">{L.pression[lang]}</legend>
          <div className="flex flex-wrap gap-1.5">
            {pns.map((p, k) => (
              <label key={p} className={dispo[k] ? 'cursor-pointer' : 'cursor-not-allowed'} title={dispo[k] ? undefined : douteux[k] ? L.aConfirmer[lang] : L.indispo[lang]}>
                <input type="radio" name="pn" className="peer sr-only" checked={k === j} disabled={!dispo[k]} onChange={() => setIPN(k)} />
                <span data-douteux={douteux[k] || undefined} className="pastille peer-checked:bg-encre peer-checked:text-platre peer-checked:shadow-none peer-disabled:text-anthracite/45 data-[douteux]:peer-disabled:no-underline peer-disabled:line-through peer-focus-visible:outline-3 peer-focus-visible:outline-encre peer-focus-visible:outline-offset-2">
                  {p}
                </span>
              </label>
            ))}
          </div>
          {douteux.some(Boolean) && (
            <p className="m-0 mt-2.5 text-[13.5px] second">
              {pns.filter((_, k) => douteux[k]).join(', ')} {L.noteConfirmer[lang]}{ligne[0]} : {L.aConfirmer[lang]}.
            </p>
          )}
        </fieldset>

        <dl className="mt-9 grid grid-cols-3 m-0 border-y border-trait divide-x divide-trait" aria-live="polite">
          <div className="py-4 pr-4">
            <dt className="text-[13.5px] second">{L.paroi[lang]}</dt>
            <dd className="m-0 mt-1.5 num text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none whitespace-nowrap">{e} mm</dd>
          </div>
          <div className="py-4 px-4">
            <dt className="text-[13.5px] second">{L.interieur[lang]}</dt>
            <dd className="m-0 mt-1.5 num text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none whitespace-nowrap">{virgule(di, lang)} mm</dd>
          </div>
          <div className="py-4 pl-4">
            <dt className="text-[13.5px] second">{L.assemblage[lang]}</dt>
            <dd className="m-0 mt-1.5 font-semibold leading-snug">{assemblage}</dd>
          </div>
        </dl>

        <p className="m-0 mt-6 text-[13.5px] second">{L.marquage[lang]}</p>
        <p className="marquage m-0 mt-1.5 text-[13px] leading-relaxed break-words">{marquage}</p>

        <Link href={`${lienDevis}&detail=${encodeURIComponent(`Ø${ligne[0]} × ${e} ${pn}`)}`} className="btn btn-plein mt-8">
          {L.devis[lang]}
        </Link>
      </div>

      <TubeMarque
        className="lg:col-span-7 lg:row-start-1 h-[clamp(300px,36vw,540px)] max-lg:-mx-[var(--marge)] max-lg:order-first"
        cadrage="centre"
        repli="tube-configurateur"
        label={`${L.label[lang]} : Ø ${ligne[0]} mm, ${e} mm, ${pn}`}
        texte={marquage}
        cotes={{
          diametre: `Ø ${ligne[0]} mm`,
          diametreLegende: L.ext[lang],
          paroi: `${e} mm`,
          paroiLegende: `${L.paroiEn[lang]} ${pnLisible(pn)}`,
          emboiture: L.emboiture[lang],
          emboitureLegende: assemblage,
        }}
      />
    </div>
  )
}
