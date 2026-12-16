'use client'

import { useEffect, useRef, useState } from 'react'
import type { Locale } from '@/i18n/config'

const T = {
  fr: {
    plusieurs: 'Déposez vos fichiers ici',
    un: 'Déposez votre fichier ici',
    ou: 'Ou cliquez pour choisir.',
    retirer: 'Retirer',
    refus: (max: number, mo: number) => `Fichier refusé : ${max > 1 ? `${max} fichiers` : 'un fichier'} au plus, ${mo} Mo chacun, aux formats indiqués.`,
  },
  en: {
    plusieurs: 'Drop your files here',
    un: 'Drop your file here',
    ou: 'Or click to choose.',
    retirer: 'Remove',
    refus: (max: number, mo: number) => `File rejected: ${max > 1 ? `${max} files` : 'one file'} at most, ${mo} MB each, in the formats listed.`,
  },
}

export const poidsFichier = (o: number, lang: Locale) =>
  o < 1048576
    ? `${Math.max(1, Math.round(o / 1024))} ${lang === 'fr' ? 'Ko' : 'KB'}`
    : `${(o / 1048576).toFixed(1).replace('.', lang === 'fr' ? ',' : '.')} ${lang === 'fr' ? 'Mo' : 'MB'}`

/**
  Zone de dépôt : clic, clavier, glisser-déposer, puis la liste des fichiers avec vignette et bouton Retirer.
  La liste est tenue dans un input type=file caché (via DataTransfer) : le FormData natif du formulaire l'emporte telle quelle.
*/
export default function Depot({
  id,
  name,
  lang,
  accept,
  multiple = false,
  max = 3,
  maxMo = 4,
  aide,
  aideId,
  etiquetteId,
}: {
  id: string
  name: string
  lang: Locale
  accept?: string
  multiple?: boolean
  max?: number
  maxMo?: number
  aide?: string
  aideId?: string
  etiquetteId?: string
}) {
  const t = T[lang]
  const limite = multiple ? max : 1
  const champ = useRef<HTMLInputElement>(null)
  const [fichiers, setFichiers] = useState<File[]>([])
  const [apercus, setApercus] = useState<string[]>([])
  const [survol, setSurvol] = useState(false)
  const [refus, setRefus] = useState(false)

  const types = (accept ?? '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  const accepte = (f: File) =>
    f.size <= maxMo * 1048576 &&
    (types.length === 0 ||
      types.some((ty) => (ty.startsWith('.') ? f.name.toLowerCase().endsWith(ty) : ty.endsWith('/*') ? f.type.startsWith(ty.slice(0, -1)) : f.type === ty)))

  useEffect(() => {
    const urls = fichiers.map((f) => (f.type.startsWith('image/') ? URL.createObjectURL(f) : ''))
    setApercus(urls)
    if (champ.current) {
      const dt = new DataTransfer()
      fichiers.forEach((f) => dt.items.add(f))
      champ.current.files = dt.files
    }
    return () => urls.forEach((u) => u && URL.revokeObjectURL(u))
  }, [fichiers])

  const ajouter = (liste: FileList | null) => {
    if (!liste || liste.length === 0) return
    const tous = multiple ? [...fichiers, ...Array.from(liste)] : Array.from(liste).slice(0, 1)
    const valides = tous.filter(accepte).slice(0, limite)
    setRefus(valides.length < tous.length)
    setFichiers(valides)
  }

  return (
    <div className="grid gap-2">
      <div
        id={id}
        className={`depot ${survol ? 'survol' : ''}`}
        tabIndex={0}
        role="button"
        aria-labelledby={etiquetteId}
        aria-describedby={aideId}
        onClick={() => champ.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            champ.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setSurvol(true)
        }}
        onDragLeave={() => setSurvol(false)}
        onDrop={(e) => {
          e.preventDefault()
          setSurvol(false)
          ajouter(e.dataTransfer.files)
        }}
      >
        <strong>{multiple ? t.plusieurs : t.un}</strong>
        <span id={aideId}>
          {aide} {t.ou}
        </span>
      </div>
      <input ref={champ} type="file" name={name} multiple={multiple} accept={accept} hidden tabIndex={-1} onChange={(e) => ajouter(e.currentTarget.files)} />
      {refus && (
        <p className="aide m-0 !text-alerte font-medium" role="alert">
          {t.refus(limite, maxMo)}
        </p>
      )}
      {fichiers.length > 0 && (
        <ul className="fichiers">
          {fichiers.map((f, i) => (
            <li key={`${f.name}-${i}`}>
              <span className="vignette" style={apercus[i] ? { backgroundImage: `url("${apercus[i]}")` } : undefined}>
                {!apercus[i] && (f.name.split('.').pop() || 'PDF').toUpperCase().slice(0, 4)}
              </span>
              <div className="min-w-0">
                <b>{f.name}</b>
                <span className="text-[13.5px] second">{poidsFichier(f.size, lang)}</span>
              </div>
              <button type="button" className="lien text-[14px] font-semibold" onClick={() => setFichiers((x) => x.filter((_, k) => k !== i))}>
                {t.retirer}
                <span className="sr-only"> {f.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
