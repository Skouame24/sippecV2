'use client'

import { startTransition, useActionState, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { envoyerDevis, type EtatDevis } from './actions'
import type { Locale } from '@/i18n/config'

/** Rendement réel d'une peinture (fiche technique), pour estimer la quantité à partir de la surface */
export type Rendement = { nom: string; min: number; max: number; unite: 'kg' | 'L' }

const L = {
  ou: { fr: 'Livraison', en: 'Delivery' },
  ci: { fr: 'En Côte d’Ivoire', en: 'In Côte d’Ivoire' },
  export: { fr: 'À l’export', en: 'Export' },
  pays: { fr: 'Pays de livraison', en: 'Delivery country' },
  vous: { fr: 'Vos coordonnées', en: 'Your details' },
  nom: { fr: 'Nom et prénom', en: 'Full name' },
  societe: { fr: 'Société', en: 'Company' },
  facultatif: { fr: 'facultatif', en: 'optional' },
  profil: { fr: 'Vous êtes', en: 'You are' },
  profils: {
    fr: ['Entreprise du BTP', 'Distributeur ou quincaillerie', 'Bureau d’études ou administration', 'Particulier'],
    en: ['Construction company', 'Distributor or hardware store', 'Engineering firm or public body', 'Private individual'],
  },
  email: { fr: 'E-mail', en: 'Email' },
  telephone: { fr: 'Téléphone', en: 'Phone' },
  ville: { fr: 'Ville', en: 'City' },
  demande: { fr: 'Votre demande', en: 'Your request' },
  produits: { fr: 'Produits concernés', en: 'Products' },
  produitsAide: { fr: 'Noms, diamètres, teintes : ce que vous savez déjà.', en: 'Names, diameters, colours: whatever you already know.' },
  surface: { fr: 'Surface à traiter', en: 'Area to cover' },
  surfaceAide: { fr: 'Le service commercial en déduit les quantités.', en: 'Our sales team works out the quantities from it.' },
  besoin: { fr: 'Quantités, chantier, délais', en: 'Quantities, project, timing' },
  depot: { fr: 'Déposez vos plans ou photos du chantier', en: 'Drop your plans or site photos here' },
  depotAide: { fr: 'PDF, JPG ou PNG, 3 fichiers de 4 Mo au plus. Ou cliquez pour les choisir.', en: 'PDF, JPG or PNG, up to 3 files of 4 MB. Or click to choose them.' },
  retirer: { fr: 'Retirer', en: 'Remove' },
  consentement: {
    fr: 'J’accepte que SIPPEC utilise ces informations pour répondre à ma demande.',
    en: 'I agree that SIPPEC may use this information to answer my request.',
  },
  envoyer: { fr: 'Envoyer la demande de devis', en: 'Send the quote request' },
  envoi: { fr: 'Envoi en cours…', en: 'Sending…' },
  recu: { fr: 'Demande envoyée', en: 'Request sent' },
  recuLocal: { fr: 'Le service commercial Côte d’Ivoire vous rappelle sous 24 heures ouvrées.', en: 'The Côte d’Ivoire sales team will call you back within 24 working hours.' },
  recuExport: { fr: 'Le service export vous rappelle sous 24 heures ouvrées.', en: 'The export team will call you back within 24 working hours.' },
  reference: { fr: 'Référence à rappeler', en: 'Your reference' },
  service: { fr: 'Service', en: 'Team' },
  serviceLocal: { fr: 'Commercial Côte d’Ivoire', en: 'Côte d’Ivoire sales' },
  serviceExport: { fr: 'Export', en: 'Export' },
  autre: { fr: 'Faire une autre demande', en: 'Make another request' },
  erreurs: { fr: 'Le formulaire contient des erreurs : corrigez les champs signalés.', en: 'Some fields need fixing: see the messages below.' },
  etape: { fr: 'Étape', en: 'Step' },
  sur: { fr: 'sur', en: 'of' },
  continuer: { fr: 'Continuer', en: 'Continue' },
  retour: { fr: 'Retour', en: 'Back' },
  modifier: { fr: 'Modifier ma demande', en: 'Edit my request' },
  nonPrecise: { fr: 'non précisé', en: 'not given' },
  aucun: { fr: 'aucun', en: 'none' },
  fichiersTitre: { fr: 'Fichiers', en: 'Files' },
  progression: { fr: 'Progression de la demande', en: 'Request progress' },
  metierRequis: { fr: 'Choisissez un métier, ou « Plusieurs métiers ».', en: 'Choose a trade, or “Several trades”.' },
  consentementRequis: { fr: 'Cochez la case pour que SIPPEC puisse vous répondre.', en: 'Tick the box so SIPPEC can answer you.' },
}

/** Les quatre étapes : une seule question à la fois */
const ETAPES = {
  fr: [
    { court: 'Métier', titre: 'Pour quel métier ?', texte: 'Choisissez ce que vous cherchez, puis le lieu de livraison.' },
    { court: 'Besoin', titre: 'Que vous faut-il ?', texte: 'Produits, quantités, chantier : écrivez ce que vous savez déjà, le commercial complète avec vous.' },
    { court: 'Coordonnées', titre: 'Comment vous joindre ?', texte: 'Le commercial vous rappelle sous 24 heures ouvrées.' },
    { court: 'Envoi', titre: 'Vérifiez et envoyez', texte: 'Relisez votre demande : vous recevrez un numéro D-… à garder.' },
  ],
  en: [
    { court: 'Trade', titre: 'Which trade?', texte: 'Choose what you are looking for, then the delivery location.' },
    { court: 'Need', titre: 'What do you need?', texte: 'Products, quantities, project: write what you already know, the sales rep fills in the rest with you.' },
    { court: 'Details', titre: 'How can we reach you?', texte: 'A sales rep calls you back within 24 working hours.' },
    { court: 'Send', titre: 'Check and send', texte: 'Read your request again: you will receive a D-… number to keep.' },
  ],
}

/** Les métiers proposés à la première étape (mêmes visuels que les pages métier) */
const METIERS = [
  { id: 'plasturgie', fr: 'Tubes et cuves', en: 'Pipes and tanks', image: '/media/repli/tube-accueil.webp' },
  { id: 'peinture', fr: 'Peintures', en: 'Paints', image: '/media/repli/univers-peinture.webp' },
  { id: 'finition', fr: 'Plâtres et colles', en: 'Plasters and adhesives', image: '/media/finition/compo/gamme-claire.webp' },
  { id: 'plusieurs', fr: 'Plusieurs métiers', en: 'Several trades', image: '' },
] as const
export type MetierDevis = (typeof METIERS)[number]['id']

const MSG = {
  fr: {
    nom: 'Indiquez votre nom.',
    email: 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.ci.',
    besoin: 'Décrivez votre besoin en quelques mots : produits, quantités, chantier.',
    surface: 'La surface s’écrit en chiffres, par exemple 120 ou 85,5.',
    fichiers: 'Joignez au plus 3 fichiers PDF, JPG ou PNG de 4 Mo chacun.',
  },
  en: {
    nom: 'Enter your name.',
    email: 'Enter a valid email address, for example name@company.com.',
    besoin: 'Describe what you need in a few words: products, quantities, project.',
    surface: 'Write the area in figures, for example 120 or 85.5.',
    fichiers: 'Attach up to 3 PDF, JPG or PNG files, 4 MB each.',
  },
}

const REGLES = {
  local: {
    prefixe: '+225',
    min: 10,
    max: 10,
    exemple: '07 00 00 00 00',
    aide: { fr: 'Le service commercial Côte d’Ivoire vous rappelle sous 24 h ouvrées.', en: 'The Côte d’Ivoire sales team calls you back within 24 working hours.' },
  },
  // Pays de la liste : l'indicatif s'affiche devant le champ, on tape le numéro national
  exportPays: {
    prefixe: '',
    min: 8,
    max: 10,
    exemple: '70 00 00 00',
    aide: { fr: 'Le service export vous rappelle sous 24 h ouvrées.', en: 'The export team calls you back within 24 working hours.' },
  },
  export: {
    prefixe: '+',
    min: 8,
    max: 15,
    exemple: '226 70 00 00 00',
    aide: { fr: 'Le service export vous rappelle sous 24 h ouvrées. Indiquez l’indicatif du pays.', en: 'The export team calls you back within 24 working hours. Include the country code.' },
  },
}

const MAX_FICHIERS = 3
const MAX_OCTETS = 4 * 1024 * 1024
const TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp']

type Etat = '' | 'ok' | 'erreur'
const initial: EtatDevis = { ok: false, erreurs: {} }

function Aide({ id, etat, children }: { id: string; etat: Etat; children: React.ReactNode }) {
  return (
    <p id={id} className="aide m-0" aria-live="polite">
      {etat === 'ok' && (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <path d="M3.5 9.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      )}
      {etat === 'erreur' && (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="8.5" fill="currentColor" />
          <path d="M9 4.4v6.2M9 12.4v1.4" stroke="#fff" strokeWidth="2" />
        </svg>
      )}
      <span>{children}</span>
    </p>
  )
}

const poidsFichier = (o: number, lang: Locale) =>
  o < 1048576
    ? `${Math.max(1, Math.round(o / 1024))} ${lang === 'fr' ? 'Ko' : 'KB'}`
    : `${(o / 1048576).toFixed(1).replace('.', lang === 'fr' ? ',' : '.')} ${lang === 'fr' ? 'Mo' : 'MB'}`

export default function FormulaireDevis({
  lang,
  produits,
  destinationInitiale,
  pays,
  rendement,
  surfaceUtile,
  metierInitial,
}: {
  lang: Locale
  produits: string
  destinationInitiale: 'local' | 'export'
  pays: { nom: string; indicatif?: string }[]
  rendement?: Rendement
  /** Surface à traiter : utile pour une peinture ou un enduit, pas pour un tube */
  surfaceUtile?: boolean
  /** Métier déjà connu (lien « Demander un devis » d'une page métier ou d'une fiche produit) */
  metierInitial?: MetierDevis
}) {
  const [etat, action, enCours] = useActionState(envoyerDevis, initial)
  const [cle, setCle] = useState(0)
  const [ignoree, setIgnoree] = useState<string | undefined>()
  const [destination, setDestination] = useState(destinationInitiale)
  const [locaux, setLocaux] = useState<Record<string, { etat: Etat; msg?: string }>>({})
  const [tel, setTel] = useState('')
  const [surface, setSurface] = useState('')
  const [fichiers, setFichiers] = useState<File[]>([])
  const [survol, setSurvol] = useState(false)
  const [apercus, setApercus] = useState<string[]>([])
  const choisir = useRef<HTMLInputElement>(null)
  const formulaire = useRef<HTMLFormElement>(null)
  const conf = useRef<HTMLDivElement>(null)
  const m = MSG[lang]
  const [paysChoisi, setPaysChoisi] = useState(pays[0]?.nom ?? '')
  const [etape, setEtape] = useState(0)
  const [atteinte, setAtteinte] = useState(0)
  const [metier, setMetier] = useState<MetierDevis | ''>(metierInitial ?? '')
  const [recap, setRecap] = useState<[string, string][]>([])
  const [consenti, setConsenti] = useState(false)
  const titreEtape = useRef<HTMLHeadingElement>(null)
  const premierRendu = useRef(true)
  // Surface à traiter : pour une peinture ou un enduit, pas pour un tube
  const surfaceVisible = surfaceUtile ?? metier !== 'plasturgie'
  const regleDe = (dest: 'local' | 'export', nomPays: string) => {
    if (dest === 'local') return REGLES.local
    const indicatif = pays.find((p) => p.nom === nomPays)?.indicatif
    return indicatif ? { ...REGLES.exportPays, prefixe: indicatif } : REGLES.export
  }
  const regle = regleDe(destination, paysChoisi)
  const serveur = etat.ok ? {} : etat.erreurs
  const nombre = (n: number) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB')

  // Vignettes des images déposées, libérées à chaque changement
  useEffect(() => {
    const urls = fichiers.map((f) => (f.type.startsWith('image/') ? URL.createObjectURL(f) : ''))
    setApercus(urls)
    return () => urls.forEach((u) => u && URL.revokeObjectURL(u))
  }, [fichiers])

  const confirme = etat.ok && etat.reference !== ignoree
  useEffect(() => {
    if (confirme) conf.current?.focus()
  }, [confirme])

  // Envoi refusé : retour à l'étape du premier champ à corriger, le curseur s'y place
  useEffect(() => {
    if (etat.ok || !Object.keys(etat.erreurs).length) return
    const e = etat.erreurs as Record<string, string | undefined>
    const cible = e.besoin || e.fichiers ? 1 : e.nom || e.email || e.telephone ? 2 : 3
    // eslint-disable-next-line react-hooks/set-state-in-effect -- l'étape affichée suit la réponse du serveur
    setEtape(cible)
    requestAnimationFrame(() => formulaire.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  }, [etat])

  // Changement d'étape : le titre reçoit le focus (clavier, lecteurs d'écran) et le formulaire revient en vue
  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false
      return
    }
    titreEtape.current?.focus({ preventScroll: true })
    const haut = formulaire.current?.getBoundingClientRect().top ?? 0
    if (haut < 80) window.scrollBy({ top: haut - 120, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [etape])

  const marquer = (nom: string, e: Etat, msg?: string) => setLocaux((x) => ({ ...x, [nom]: { etat: e, msg } }))
  const etatDe = (nom: string): Etat => (serveur[nom as keyof typeof serveur] ? 'erreur' : (locaux[nom]?.etat ?? ''))
  const msgDe = (nom: string) => serveur[nom as keyof typeof serveur] ?? locaux[nom]?.msg

  const verifTel = (valeur: string, final: boolean, r = regle) => {
    const ch = valeur.replace(/\D/g, '')
    if (!ch) {
      if (final) marquer('telephone', 'erreur', lang === 'fr' ? 'Indiquez un numéro pour être rappelé.' : 'Enter a number so we can call you back.')
      else marquer('telephone', '')
      return
    }
    if (ch.length < r.min) {
      const manque = r.min - ch.length
      const texte =
        r.min === r.max
          ? lang === 'fr'
            ? `Le numéro compte ${r.min} chiffres, il en manque ${manque}. Exemple : ${r.exemple}.`
            : `The number has ${r.min} digits, ${manque} missing. Example: ${r.exemple}.`
          : lang === 'fr'
            ? `Numéro trop court : indicatif du pays compris, par exemple ${r.exemple}.`
            : `Number too short: include the country code, for example ${r.exemple}.`
      marquer('telephone', 'erreur', texte)
      return
    }
    marquer('telephone', 'ok')
  }

  const lue = surface.trim().replace(/\s/g, '').replace(',', '.')
  const s = lue === '' ? null : Number(lue)
  const surfaceValide = s !== null && Number.isFinite(s) && s > 0
  const estimation =
    rendement && s !== null && surfaceValide
      ? lang === 'fr'
        ? `Prévoir ${nombre(Math.ceil((s * 2) / rendement.max))} à ${nombre(Math.ceil((s * 2) / rendement.min))} ${rendement.unite} de ${rendement.nom} pour deux couches (${nombre(rendement.min)} à ${nombre(rendement.max)} m²/${rendement.unite} par couche).`
        : `Allow ${nombre(Math.ceil((s * 2) / rendement.max))} to ${nombre(Math.ceil((s * 2) / rendement.min))} ${rendement.unite} of ${rendement.nom} for two coats (${nombre(rendement.min)} to ${nombre(rendement.max)} m²/${rendement.unite} per coat).`
      : undefined
  const etatSurface: Etat = surface ? (surfaceValide ? 'ok' : 'erreur') : ''

  const ajouter = (liste: FileList | null) => {
    if (!liste) return
    const tous = [...fichiers, ...Array.from(liste)]
    const valides = tous.filter((f) => f.size <= MAX_OCTETS && TYPES.includes(f.type)).slice(0, MAX_FICHIERS)
    setFichiers(valides)
    if (valides.length < tous.length) marquer('fichiers', 'erreur', m.fichiers)
    else marquer('fichiers', '')
  }

  if (confirme) {
    return (
      <div ref={conf} tabIndex={-1} className="confirmation outline-none" role="status">
        <h2 className="t-section">{L.recu[lang]}</h2>
        <p className="m-0 chapo">{etat.service === 'export' ? L.recuExport[lang] : L.recuLocal[lang]}</p>
        <dl>
          <dt>{L.reference[lang]}</dt>
          <dd className="num text-[1.2rem]">{etat.reference}</dd>
          <dt>{L.service[lang]}</dt>
          <dd>{etat.service === 'export' ? L.serviceExport[lang] : L.serviceLocal[lang]}</dd>
        </dl>
        <div className="mt-3">
          <button
            type="button"
            className="btn btn-trait"
            onClick={() => {
              setIgnoree(etat.reference)
              setCle((c) => c + 1)
              setFichiers([])
              setLocaux({})
              setTel('')
              setSurface('')
              setEtape(0)
              setAtteinte(0)
              setConsenti(false)
            }}
          >
            {L.autre[lang]}
          </button>
        </div>
      </div>
    )
  }

  const nbErreurs = Object.keys(serveur).length
  const etapes = ETAPES[lang]
  const champ = (nom: string) => formulaire.current?.elements.namedItem(nom) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null
  const valeur = (nom: string) => (champ(nom)?.value ?? '').trim()

  /** Vérifie une étape ; renvoie faux et place le curseur sur le premier champ à corriger */
  const valider = (k: number) => {
    const fautifs: string[] = []
    if (k === 0 && !metier) {
      marquer('metier', 'erreur', L.metierRequis[lang])
      formulaire.current?.querySelector<HTMLInputElement>('input[name=metier]')?.focus({ preventScroll: true })
      requestAnimationFrame(() =>
        document.getElementById('metier-aide')?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }),
      )
      return false
    }
    if (k === 1) {
      if (valeur('besoin').length < 10) {
        marquer('besoin', 'erreur', m.besoin)
        fautifs.push('besoin')
      }
      if (surfaceVisible && surface && !surfaceValide) fautifs.push('surface')
    }
    if (k === 2) {
      if (!valeur('nom')) {
        marquer('nom', 'erreur', m.nom)
        fautifs.push('nom')
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valeur('email'))) {
        marquer('email', 'erreur', m.email)
        fautifs.push('email')
      }
      if (tel.replace(/\D/g, '').length < regle.min) {
        verifTel(tel, true)
        fautifs.push('telephone')
      }
    }
    if (fautifs.length) champ(fautifs[0])?.focus()
    return !fautifs.length
  }

  const resume = (): [string, string][] => {
    const choisi = METIERS.find((x) => x.id === metier)
    return [
      [etapes[0].court, `${choisi ? choisi[lang] : L.nonPrecise[lang]} · ${destination === 'local' ? L.ci[lang] : `${L.export[lang]} (${paysChoisi})`}`],
      [L.produits[lang], valeur('produits') || L.nonPrecise[lang]],
      ...(surfaceVisible && surface ? ([[L.surface[lang], `${surface} m²`]] as [string, string][]) : []),
      [L.besoin[lang], valeur('besoin')],
      [L.fichiersTitre[lang], fichiers.length ? fichiers.map((f) => f.name).join(', ') : L.aucun[lang]],
      [L.nom[lang], [valeur('nom'), valeur('societe')].filter(Boolean).join(', ')],
      [L.email[lang], valeur('email')],
      [L.telephone[lang], `${regle.prefixe} ${tel}`.trim()],
    ]
  }

  /** Change d'étape ; en avançant, chaque étape franchie doit être valide */
  const aller = (k: number) => {
    for (let i = etape; i < k; i++) {
      if (!valider(i)) {
        setEtape(i)
        return
      }
    }
    if (k === 3) setRecap(resume())
    setEtape(k)
    setAtteinte((x) => Math.max(x, k))
  }

  return (
    <form
      ref={formulaire}
      key={cle}
      noValidate
      className="devis-parcours"
      onSubmit={(ev) => {
        ev.preventDefault()
        if (etape < 3) return aller(etape + 1)
        if (!consenti) return marquer('consentement', 'erreur', L.consentementRequis[lang])
        const fd = new FormData(ev.currentTarget)
        fd.delete('fichiers')
        fichiers.forEach((f) => fd.append('fichiers', f))
        if (tel) fd.set('telephone', `${regle.prefixe} ${tel}`)
        const choisi = METIERS.find((x) => x.id === metier)
        if (!valeur('produits') && choisi && choisi.id !== 'plusieurs') fd.set('produits', choisi[lang])
        if (choisi) fd.set('metier', choisi[lang])
        startTransition(() => action(fd))
      }}
    >
      <input type="hidden" name="lang" value={lang} />

      {/* La progression : quatre étapes ; on revient d'un clic sur une étape déjà vue */}
      <nav aria-label={L.progression[lang]} className="devis-progression" style={{ ['--p' as string]: etape / 3 }}>
        <span className="regle" aria-hidden="true">
          <span />
        </span>
        <ol>
          {etapes.map((e, k) => (
            <li key={e.court}>
              <button type="button" aria-current={k === etape ? 'step' : undefined} data-fait={k < etape ? '' : undefined} disabled={k > atteinte} onClick={() => aller(k)}>
                <span className="pastille" aria-hidden="true">
                  {k < etape ? (
                    <svg viewBox="0 0 18 18" className="size-3.5">
                      <path d="M3.5 9.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.4" />
                    </svg>
                  ) : (
                    k + 1
                  )}
                </span>
                <span className="libelle">{e.court}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="devis-tete" key={`tete-${etape}`}>
        <p className="devis-compte">
          {L.etape[lang]} {etape + 1} {L.sur[lang]} 4
        </p>
        <h2 ref={titreEtape} tabIndex={-1} className="t-section m-0 outline-none">
          {etapes[etape].titre}
        </h2>
        <p className="m-0 mt-3 second max-w-[56ch]">{etapes[etape].texte}</p>
      </div>

      {nbErreurs > 0 && (
        <p role="alert" className="m-0 border-l-4 border-alerte pl-4 py-2 text-alerte font-semibold">
          {L.erreurs[lang]}
        </p>
      )}

      {/* ── Étape 1 : le métier et la livraison ── */}
      <div className="devis-etape" hidden={etape !== 0}>
        {/* L'erreur se place sous la question, au-dessus des tuiles : elle reste à l'écran */}
        {msgDe('metier') && (
          <div className="champ mb-4" data-etat="erreur">
            <Aide id="metier-aide" etat="erreur">
              {msgDe('metier')}
            </Aide>
          </div>
        )}
        <fieldset className="devis-metiers">
          <legend className="sr-only">{etapes[0].titre}</legend>
          {METIERS.map((x) => (
            <label key={x.id}>
              <input type="radio" name="metier" value={x.id} checked={metier === x.id} onChange={() => {
                  setMetier(x.id)
                  marquer('metier', '')
                }}
                aria-describedby={msgDe('metier') ? 'metier-aide' : undefined}
              />
              <span className="carte">
                {x.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={x.image} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className="plusieurs" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
                <span className="nom">{x[lang]}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="grid gap-5 mt-[clamp(28px,3vw,40px)]">
          <fieldset className="destination">
            <legend>{L.ou[lang]}</legend>
            {(['local', 'export'] as const).map((v) => (
              <label key={v}>
                <input
                  type="radio"
                  name="destination"
                  value={v}
                  checked={destination === v}
                  onChange={() => {
                    setDestination(v)
                    if (tel) verifTel(tel, true, regleDe(v, paysChoisi))
                  }}
                />
                <span>{v === 'local' ? L.ci[lang] : L.export[lang]}</span>
              </label>
            ))}
          </fieldset>
          {destination === 'export' && (
            <div className="champ max-w-sm">
              <label htmlFor="pays">{L.pays[lang]}</label>
              <span className="saisie">
                <select
                  id="pays"
                  name="pays"
                  value={paysChoisi}
                  onChange={(e) => {
                    const v = e.currentTarget.value
                    setPaysChoisi(v)
                    if (tel) verifTel(tel, true, regleDe('export', v))
                  }}
                >
                  {pays.map((p) => (
                    <option key={p.nom} value={p.nom}>
                      {p.nom}
                    </option>
                  ))}
                  <option value={lang === 'fr' ? 'Autre pays' : 'Other country'}>{lang === 'fr' ? 'Autre pays' : 'Other country'}</option>
                </select>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Étape 2 : le besoin ── */}
      <div className="devis-etape grid gap-y-7" hidden={etape !== 1}>
        <div className="champ">
          <label htmlFor="produits">
            {L.produits[lang]} <span className="facultatif">({L.facultatif[lang]})</span>
          </label>
          <span className="saisie">
            <input id="produits" name="produits" defaultValue={produits} aria-describedby="produits-aide" />
          </span>
          <Aide id="produits-aide" etat="">
            {L.produitsAide[lang]}
          </Aide>
        </div>
        {surfaceVisible && (
          <div className="champ max-w-xl" data-etat={etatSurface || undefined}>
            <label htmlFor="surface">
              {L.surface[lang]} <span className="facultatif">({L.facultatif[lang]})</span>
            </label>
            <span className="saisie grande max-w-xs">
              <input
                id="surface"
                name="surface"
                inputMode="decimal"
                autoComplete="off"
                placeholder="120"
                value={surface}
                onChange={(e) => setSurface(e.currentTarget.value)}
                aria-invalid={etatSurface === 'erreur'}
                aria-describedby="surface-aide"
              />
              <span className="unite" aria-hidden="true">
                m²
              </span>
            </span>
            <Aide id="surface-aide" etat={etatSurface}>
              {etatSurface === 'erreur' ? m.surface : (estimation ?? L.surfaceAide[lang])}
            </Aide>
          </div>
        )}
        <div className="champ" data-etat={etatDe('besoin') || undefined}>
          <label htmlFor="besoin">{L.besoin[lang]}</label>
          <span className="saisie">
            <textarea
              id="besoin"
              name="besoin"
              rows={5}
              required
              aria-invalid={etatDe('besoin') === 'erreur'}
              aria-describedby="besoin-aide"
              onBlur={(e) => {
                const v = e.currentTarget.value.trim()
                if (!v) return marquer('besoin', '')
                const ok = v.length >= 10
                marquer('besoin', ok ? 'ok' : 'erreur', ok ? undefined : m.besoin)
              }}
            />
          </span>
          {msgDe('besoin') && (
            <Aide id="besoin-aide" etat={etatDe('besoin')}>
              {msgDe('besoin')}
            </Aide>
          )}
        </div>

        <div className="grid gap-2">
          <div
            className={`depot ${survol ? 'survol' : ''}`}
            tabIndex={0}
            role="button"
            aria-describedby="depot-aide"
            onClick={() => choisir.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                choisir.current?.click()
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
            <strong>{L.depot[lang]}</strong>
            <span id="depot-aide">{L.depotAide[lang]}</span>
            <input
              ref={choisir}
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              hidden
              onChange={(e) => {
                ajouter(e.currentTarget.files)
                e.currentTarget.value = ''
              }}
            />
          </div>
          {msgDe('fichiers') && (
            <div className="champ" data-etat="erreur">
              <Aide id="fichiers-aide" etat="erreur">
                {msgDe('fichiers')}
              </Aide>
            </div>
          )}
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
                  {L.retirer[lang]}
                  <span className="sr-only"> {f.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Étape 3 : les coordonnées ── */}
      <fieldset className="devis-etape m-0 p-0 border-0 grid gap-x-[var(--gouttiere)] gap-y-7 sm:grid-cols-2" hidden={etape !== 2}>
        <legend className="sr-only">{L.vous[lang]}</legend>
        <div className="champ" data-etat={etatDe('nom') || undefined}>
          <label htmlFor="nom">{L.nom[lang]}</label>
          <span className="saisie">
            <input
              id="nom"
              name="nom"
              autoComplete="name"
              required
              aria-invalid={etatDe('nom') === 'erreur'}
              aria-describedby="nom-aide"
              onBlur={(e) => {
                const ok = Boolean(e.currentTarget.value.trim())
                marquer('nom', ok ? 'ok' : 'erreur', ok ? undefined : m.nom)
              }}
            />
          </span>
          {msgDe('nom') && (
            <Aide id="nom-aide" etat={etatDe('nom')}>
              {msgDe('nom')}
            </Aide>
          )}
        </div>
        <div className="champ">
          <label htmlFor="societe">
            {L.societe[lang]} <span className="facultatif">({L.facultatif[lang]})</span>
          </label>
          <span className="saisie">
            <input id="societe" name="societe" autoComplete="organization" />
          </span>
        </div>
        <div className="champ" data-etat={etatDe('email') || undefined}>
          <label htmlFor="email">{L.email[lang]}</label>
          <span className="saisie">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={etatDe('email') === 'erreur'}
              aria-describedby="email-aide"
              onBlur={(e) => {
                const v = e.currentTarget.value.trim()
                if (!v) return marquer('email', '')
                const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
                marquer('email', ok ? 'ok' : 'erreur', ok ? undefined : m.email)
              }}
            />
          </span>
          {msgDe('email') && (
            <Aide id="email-aide" etat={etatDe('email')}>
              {msgDe('email')}
            </Aide>
          )}
        </div>
        <div className="champ" data-etat={etatDe('telephone') || undefined}>
          <label htmlFor="telephone">{L.telephone[lang]}</label>
          <span className="saisie">
            <span className="prefixe" aria-hidden="true">
              {regle.prefixe}
            </span>
            <input
              id="telephone"
              name="telephone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={regle.exemple}
              required
              value={tel}
              aria-invalid={etatDe('telephone') === 'erreur'}
              aria-describedby="telephone-aide"
              onChange={(e) => {
                const ch = e.currentTarget.value.replace(/\D/g, '').slice(0, regle.max)
                const v = ch.replace(/(\d{2})(?=\d)/g, '$1 ')
                setTel(v)
                if (locaux.telephone?.etat) verifTel(v, false)
              }}
              onBlur={(e) => {
                if (e.currentTarget.value.trim()) verifTel(e.currentTarget.value, true)
              }}
            />
          </span>
          <Aide id="telephone-aide" etat={etatDe('telephone')}>
            {msgDe('telephone') ?? regle.aide[lang]}
          </Aide>
        </div>
        <div className="champ">
          <label htmlFor="profil">{L.profil[lang]}</label>
          <span className="saisie">
            <select id="profil" name="profil">
              {L.profils[lang].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </span>
        </div>
        <div className="champ">
          <label htmlFor="ville">
            {L.ville[lang]} <span className="facultatif">({L.facultatif[lang]})</span>
          </label>
          <span className="saisie">
            <input id="ville" name="ville" autoComplete="address-level2" />
          </span>
        </div>
      </fieldset>

      {/* ── Étape 4 : le récapitulatif et l'envoi ── */}
      <div className="devis-etape" hidden={etape !== 3}>
        <dl className="devis-recap">
          {recap.map(([k, v], i) => (
            <div key={k + i}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="m-0 mt-3">
          <button type="button" className="lien text-[14.5px] font-semibold min-h-11" onClick={() => aller(1)}>
            {L.modifier[lang]}
          </button>
        </p>
        <div className="mt-6">
          <label className="flex gap-3 items-start cursor-pointer text-[15px]">
            <input
              type="checkbox"
              name="consentement"
              className="mt-0.5 size-5 accent-encre"
              checked={consenti}
              onChange={(e) => {
                setConsenti(e.currentTarget.checked)
                if (e.currentTarget.checked) marquer('consentement', '')
              }}
              aria-invalid={Boolean(msgDe('consentement'))}
              aria-describedby={msgDe('consentement') ? 'consentement-err' : undefined}
            />
            <span>{L.consentement[lang]}</span>
          </label>
          <p className="aide m-0 ml-8">
            <Link href={`/${lang}/confidentialite`} className="lien">
              {lang === 'fr' ? 'Ce que SIPPEC fait de vos informations' : 'What SIPPEC does with your information'}
            </Link>
          </p>
          {msgDe('consentement') && (
            <div className="champ mt-1" data-etat="erreur">
              <Aide id="consentement-err" etat="erreur">
                {msgDe('consentement')}
              </Aide>
            </div>
          )}
        </div>
      </div>

      <div className="devis-actions">
        {etape > 0 && (
          <button type="button" className="btn btn-trait" onClick={() => aller(etape - 1)}>
            <span aria-hidden="true">←</span> {L.retour[lang]}
          </button>
        )}
        <button type="submit" className="btn btn-orange" disabled={enCours}>
          {etape < 3 ? (
            <>
              {L.continuer[lang]} <span aria-hidden="true">→</span>
            </>
          ) : enCours ? (
            L.envoi[lang]
          ) : (
            L.envoyer[lang]
          )}
        </button>
      </div>
    </form>
  )
}
