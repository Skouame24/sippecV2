'use client'

/*
  Recherche globale : la loupe de l'en-tête, Ctrl+K (⌘K sur Mac) ou la touche /.
  Fenêtre modale native (<dialog>) : focus gardé dans la fenêtre, Échap pour fermer,
  retour du focus sur la loupe. Le clavier parcourt les résultats (flèches, Entrée).
  L'index se charge à la première intention (survol, focus ou ouverture), puis reste en mémoire.
*/
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { Locale } from '@/i18n/config'
import type { EntreeRecherche } from '@/lib/recherche'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'

const L = {
  rechercher: { fr: 'Rechercher', en: 'Search' },
  champ: { fr: 'Rechercher un produit ou une page', en: 'Search for a product or a page' },
  placeholder: { fr: 'Tube PEHD, Royal, Starcol…', en: 'HDPE pipe, Royal, Starcol…' },
  produits: { fr: 'Produits', en: 'Products' },
  pages: { fr: 'Pages et outils', en: 'Pages and tools' },
  suggestions: { fr: 'Suggestions', en: 'Suggestions' },
  aucun: { fr: 'Aucun résultat pour « {q} ».', en: 'No results for “{q}”.' },
  essayez: {
    fr: 'Essayez un nom de gamme ou une famille : tube, enduit, vinylique. Ou décrivez votre besoin dans une demande de devis.',
    en: 'Try a range or a family: pipe, filler, vinyl. Or describe what you need in a quote request.',
  },
  dansCatalogue: { fr: 'Chercher « {q} » dans le catalogue', en: 'Search “{q}” in the catalogue' },
  catalogue: { fr: 'Ouvrir le catalogue', en: 'Open the catalogue' },
  devis: { fr: 'Demander un devis', en: 'Request a quote' },
  fermer: { fr: 'Fermer', en: 'Close' },
  aide: { fr: 'Flèches pour choisir, Entrée pour ouvrir, Échap pour fermer', en: 'Arrows to choose, Enter to open, Esc to close' },
  erreur: {
    fr: 'La recherche ne répond pas pour le moment. Le catalogue reste accessible, avec ses filtres.',
    en: 'Search is not responding right now. The catalogue is still available, with its filters.',
  },
  n: { fr: '{n} résultats', en: '{n} results' },
  n1: { fr: '1 résultat', en: '1 result' },
}

/** Proposés avant toute saisie : un produit par métier, puis trois outils */
const SUGGESTIONS = ['pvc-u-pression', 'royal-vinylique-mat', 'plakivoire-standard']
const OUTILS = ['/trouver', '/devis', '/documents']

type Entree = EntreeRecherche & { titreN: string; tout: string }

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const caches: Partial<Record<Locale, Promise<Entree[]>>> = {}

function chargerIndex(lang: Locale) {
  caches[lang] ??= fetch(`/api/recherche?lang=${lang}`)
    .then((r) => {
      if (!r.ok) throw new Error(`recherche ${r.status}`)
      return r.json() as Promise<EntreeRecherche[]>
    })
    .then((liste) => liste.map((e) => ({ ...e, titreN: norm(e.titre), tout: norm(`${e.titre} ${e.sous} ${e.mots}`) })))
    .catch((err) => {
      delete caches[lang]
      throw err
    })
  return caches[lang]
}

/** Mots vides : « peinture à huile » cherche « peinture » et « huile » */
const VIDES = new Set(['a', 'au', 'aux', 'de', 'du', 'des', 'd', 'l', 'la', 'le', 'les', 'un', 'une', 'en', 'et', 'pour', 'par', 'sur', 'avec', 'the', 'of', 'for', 'and', 'to', 'with', 'an'])

/** Mots du chantier → mots du catalogue (formes sans accents) */
const SYNONYMES: Record<string, string[]> = {
  tuyau: ['tube'], canalisation: ['tube'], conduite: ['tube'], pipe: ['tube'], plastique: ['pvc', 'pehd', 'ppr'],
  huile: ['glycero'], laque: ['glycero', 'laque'], oil: ['glycero'], gloss: ['brillant', 'glycero'],
  plafond: ['plaque', 'plakivoire'], cloison: ['plaque', 'plakivoire'], carreau: ['carrelage'], carrelage: ['carrelage', 'colle'],
  rouille: ['antirouille', 'rouille'], rust: ['antirouille'], etancheite: ['isoplast', 'etanche'], etanche: ['isoplast', 'etanche'],
  fosse: ['fosse', 'roto'], septique: ['fosse', 'roto'], citerne: ['cuve'], reservoir: ['cuve'], tank: ['cuve'],
  puits: ['forage'], cable: ['gaine', 'fourreau'], electrique: ['gaine', 'irl'], egout: ['assainissement'], pluie: ['gouttiere'],
  chaude: ['ppr'], paint: ['peinture'], plaster: ['platre'], wood: ['vernis', 'bois'], glue: ['colle'],
  // Vocabulaire du chantier pour la Finition (brief) : « placo », « BA13 », « faïence », « crépissage »…
  placo: ['plakivoire', 'plaque'], placoplatre: ['plakivoire', 'plaque'], ba13: ['plakivoire'], plaque: ['plakivoire', 'plaque'],
  faience: ['carrelage', 'colle'], carreaux: ['carrelage'], tile: ['carrelage', 'colle'], tiles: ['carrelage', 'colle'], drywall: ['plakivoire'], plasterboard: ['plakivoire'],
  crepissage: ['crepi'], enduit: ['enduit', 'crepi', 'p77'], mortier: ['crepi', 'mortier'], mortar: ['crepi'], render: ['crepi'],
  ciment: ['crepi', 'colle'], staff: ['platre'], moulure: ['platre'], gypsum: ['platre', 'plakivoire'],
}
// « tubes », « tuyaux » : la forme au singulier compte aussi
const singulier = (m: string) => (m.length > 3 && /[sx]$/.test(m) ? m.slice(0, -1) : m)
const variantes = (m: string) => {
  const s = singulier(m)
  return [...new Set([m, s, ...(SYNONYMES[m] ?? []), ...(SYNONYMES[s] ?? [])])]
}

/**
  Mot par mot, synonymes compris : les fiches qui contiennent le plus de mots tapés passent devant,
  puis celles dont le titre commence par le premier mot.
*/
function chercher(index: Entree[], q: string) {
  const mots = norm(q)
    .split(/[\s,;'’-]+/)
    .filter((m) => m && !VIDES.has(m))
  if (!mots.length) return []
  const groupes = mots.map(variantes)
  const m0 = groupes[0]
  const notes = index.map((e) => ({ e, n: groupes.filter((g) => g.some((v) => e.tout.includes(v))).length }))
  const meilleur = Math.max(0, ...notes.map((r) => r.n))
  if (!meilleur) return []
  return notes
    .filter((r) => r.n === meilleur)
    .map(({ e }) => ({
      e,
      s: m0.some((v) => e.titreN.startsWith(v)) ? 0 : e.titreN.split(/[\s'’-]+/).some((w) => m0.some((v) => w.startsWith(v))) ? 1 : m0.some((v) => e.titreN.includes(v)) ? 2 : 3,
    }))
    .sort((a, b) => a.s - b.s || a.e.titre.localeCompare(b.e.titre))
    .map((r) => r.e)
}

const Loupe = ({ className }: { className: string }) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
    <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

export default function RechercheGlobale({ lang, catalogue, devis, avantOuverture }: { lang: Locale; catalogue: string; devis: string; avantOuverture?: () => void }) {
  const router = useRouter()
  const dlg = useRef<HTMLDialogElement>(null)
  const champ = useRef<HTMLInputElement>(null)
  const idListe = useId()
  const [index, setIndex] = useState<Entree[] | null>(null)
  const [etat, setEtat] = useState<'repos' | 'charge' | 'pret' | 'erreur'>('repos')
  const [attente, setAttente] = useState(false)
  const [q, setQ] = useState('')
  const [actif, setActif] = useState(0)
  const t = (k: keyof typeof L) => L[k][lang]

  const charger = useCallback(() => {
    if (etat === 'charge' || etat === 'pret') return
    setEtat('charge')
    chargerIndex(lang).then(
      (i) => {
        setIndex(i)
        setEtat('pret')
      },
      () => setEtat('erreur'),
    )
  }, [etat, lang])

  const ouvrir = useCallback(() => {
    const d = dlg.current
    if (!d || d.open) return
    avantOuverture?.()
    charger()
    d.showModal()
    champ.current?.focus()
    champ.current?.select()
  }, [avantOuverture, charger])

  const fermer = useCallback(() => dlg.current?.close(), [])

  // Ctrl+K ou ⌘K partout ; « / » quand on n'est pas déjà dans un champ
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      const saisie = (e.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable="true"]')
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        ouvrir()
      } else if (e.key === '/' && !saisie && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault()
        ouvrir()
      }
    }
    document.addEventListener('keydown', touche)
    return () => document.removeEventListener('keydown', touche)
  }, [ouvrir])

  // Rien sous 300 ms : les lignes d'attente n'apparaissent que si l'index tarde
  useEffect(() => {
    if (etat !== 'charge') return
    const id = setTimeout(() => setAttente(true), 300)
    return () => {
      clearTimeout(id)
      setAttente(false)
    }
  }, [etat])

  const resultats = useMemo(() => (index ? chercher(index, q) : []), [index, q])
  const produitsR = resultats.filter((e) => e.type === 'produit').slice(0, 7)
  const pagesR = resultats.filter((e) => e.type === 'page').slice(0, 4)
  const suggestions = useMemo(() => {
    if (!index) return []
    const p = SUGGESTIONS.map((s) => index.find((e) => e.href === `/${lang}/produits/${s}`))
    const o = OUTILS.map((h) => index.find((e) => e.href === `/${lang}${h}`))
    return [...p, ...o].filter((e): e is Entree => Boolean(e))
  }, [index, lang])

  const vide = q.trim() === ''
  const liste = vide ? suggestions : [...produitsR, ...pagesR]
  const dansCatalogue = `${catalogue}?q=${encodeURIComponent(q.trim())}`

  useEffect(() => {
    document.getElementById(`${idListe}-${actif}`)?.scrollIntoView({ block: 'nearest' })
  }, [actif, idListe])

  const aller = (href: string) => {
    fermer()
    router.push(href)
  }

  const clavier = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActif((a) => Math.min(a + 1, liste.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActif((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const cible = liste[actif]
      if (cible) aller(cible.href)
      else if (!vide) aller(dansCatalogue)
    } else if (e.key === 'Escape') {
      // Un champ « search » non vide avale le premier Échap pour s'effacer : on ferme d'un seul coup
      e.preventDefault()
      fermer()
    }
  }

  const groupe = (titre: string, entrees: Entree[], debut: number) => (
    <div role="group" aria-labelledby={`${idListe}-g${debut}`} className="recherche-groupe">
      <p id={`${idListe}-g${debut}`} className="recherche-titre">
        {titre}
      </p>
      {entrees.map((e, i) => (
        <Link
          key={e.href}
          id={`${idListe}-${debut + i}`}
          role="option"
          aria-selected={actif === debut + i}
          tabIndex={-1}
          href={e.href}
          onClick={fermer}
          onPointerMove={() => setActif(debut + i)}
          className="recherche-option"
        >
          <span className="recherche-vignette" aria-hidden="true">
            {e.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={e.image} alt="" loading="lazy" />
            ) : (
              <svg viewBox="0 0 20 20" className="size-[18px]">
                <path d="M5 3h7l3 3v11H5z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 10h5M8 13h5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-titre font-semibold text-[1.2rem] leading-tight truncate">{e.titre}</span>
            <span className="block text-[13.5px] second truncate">{e.sous}</span>
          </span>
          {e.univers && <span aria-hidden="true" className="size-[9px] rounded-[1px] shrink-0" style={{ background: COULEUR_UNIVERS[e.univers] }} />}
        </Link>
      ))}
    </div>
  )

  return (
    <>
      <button
        type="button"
        aria-label={t('rechercher')}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K /"
        title={`${t('rechercher')} (Ctrl K)`}
        onClick={ouvrir}
        onPointerEnter={charger}
        onFocus={charger}
        className="grid place-items-center size-11 rounded-full hover:bg-nuage transition-colors"
      >
        <Loupe className="size-[19px]" />
      </button>

      <dialog
        ref={dlg}
        className="recherche"
        aria-label={t('champ')}
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) fermer()
        }}
        onClose={() => setActif(0)}
      >
        <div className="recherche-boite panneau">
          <div className="recherche-champ">
            <Loupe className="size-5 shrink-0 second" />
            <input
              ref={champ}
              type="search"
              role="combobox"
              aria-label={t('champ')}
              aria-expanded={liste.length > 0}
              aria-controls={idListe}
              aria-autocomplete="list"
              aria-activedescendant={liste[actif] ? `${idListe}-${actif}` : undefined}
              placeholder={t('placeholder')}
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setActif(0)
              }}
              onKeyDown={clavier}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="search"
            />
            <button type="button" onClick={fermer} className="recherche-fermer">
              {t('fermer')}
            </button>
          </div>

          <div className="recherche-resultats">
            {etat === 'erreur' ? (
              <div className="recherche-vide">
                <p className="m-0">{t('erreur')}</p>
                <Link href={catalogue} onClick={fermer} className="btn btn-trait mt-4">
                  {t('catalogue')}
                </Link>
              </div>
            ) : !index ? (
              attente && (
                <ul className="recherche-attente" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <li key={i} />
                  ))}
                </ul>
              )
            ) : vide ? (
              <div id={idListe} role="listbox" aria-label={t('suggestions')}>
                {groupe(t('suggestions'), suggestions, 0)}
              </div>
            ) : liste.length === 0 ? (
              <div className="recherche-vide">
                <p className="m-0 font-semibold">{t('aucun').replace('{q}', q.trim())}</p>
                <p className="mt-1 mb-0 second">{t('essayez')}</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link href={dansCatalogue} onClick={fermer} className="btn btn-trait">
                    {t('catalogue')}
                  </Link>
                  <Link href={devis} onClick={fermer} className="btn">
                    {t('devis')}
                  </Link>
                </div>
              </div>
            ) : (
              <div id={idListe} role="listbox" aria-label={t('champ')}>
                {produitsR.length > 0 && groupe(t('produits'), produitsR, 0)}
                {pagesR.length > 0 && groupe(t('pages'), pagesR, produitsR.length)}
              </div>
            )}
          </div>

          {!vide && liste.length > 0 && (
            <Link href={dansCatalogue} onClick={fermer} className="recherche-tout">
              {t('dansCatalogue').replace('{q}', q.trim())}
            </Link>
          )}
          <p className="recherche-aide" aria-hidden="true">
            {t('aide')}
          </p>
          <p className="sr-only" aria-live="polite">
            {index && !vide ? (liste.length === 1 ? t('n1') : t('n').replace('{n}', String(liste.length))) : ''}
          </p>
        </div>
      </dialog>
    </>
  )
}
