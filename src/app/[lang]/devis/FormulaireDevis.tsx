'use client'

import { startTransition, useActionState, useEffect, useRef, useState } from 'react'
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
}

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
    aide: { fr: 'Le service commercial Côte d’Ivoire vous rappelle sous 24 h.', en: 'The Côte d’Ivoire sales team calls you back within 24 h.' },
  },
  // Pays de la liste : l'indicatif s'affiche devant le champ, on tape le numéro national
  exportPays: {
    prefixe: '',
    min: 8,
    max: 10,
    exemple: '70 00 00 00',
    aide: { fr: 'Le service export vous rappelle sous 24 h.', en: 'The export team calls you back within 24 h.' },
  },
  export: {
    prefixe: '+',
    min: 8,
    max: 15,
    exemple: '226 70 00 00 00',
    aide: { fr: 'Le service export vous rappelle sous 24 h. Indiquez l’indicatif du pays.', en: 'The export team calls you back within 24 h. Include the country code.' },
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
  surfaceUtile = true,
}: {
  lang: Locale
  produits: string
  destinationInitiale: 'local' | 'export'
  pays: { nom: string; indicatif?: string }[]
  rendement?: Rendement
  /** Surface à traiter : utile pour une peinture ou un enduit, pas pour un tube */
  surfaceUtile?: boolean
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

  // Envoi refusé : le curseur va sur le premier champ à corriger, comme les autres formulaires du site
  useEffect(() => {
    if (etat.ok || !Object.keys(etat.erreurs).length) return
    formulaire.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [etat])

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
            }}
          >
            {L.autre[lang]}
          </button>
        </div>
      </div>
    )
  }

  const nbErreurs = Object.keys(serveur).length
  const titreBloc = 't-bloc m-0 mb-6 p-0'

  return (
    <form
      ref={formulaire}
      key={cle}
      noValidate
      className="grid gap-[clamp(40px,5vw,64px)]"
      onSubmit={(ev) => {
        ev.preventDefault()
        const fd = new FormData(ev.currentTarget)
        fd.delete('fichiers')
        fichiers.forEach((f) => fd.append('fichiers', f))
        if (tel) fd.set('telephone', `${regle.prefixe} ${tel}`)
        startTransition(() => action(fd))
      }}
    >
      <input type="hidden" name="lang" value={lang} />
      {nbErreurs > 0 && (
        <p role="alert" className="m-0 border-l-4 border-alerte pl-4 py-2 text-alerte font-semibold">
          {L.erreurs[lang]}
        </p>
      )}

      <div className="grid gap-5">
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

      <fieldset className="m-0 p-0 border-0 grid gap-x-[var(--gouttiere)] gap-y-7 sm:grid-cols-2">
        <legend className={titreBloc}>{L.vous[lang]}</legend>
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

      <fieldset className="m-0 p-0 border-0 grid gap-y-7">
        <legend className={titreBloc}>{L.demande[lang]}</legend>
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
        {surfaceUtile && (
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
              rows={6}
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

        <div>
          <label className="flex gap-3 items-start cursor-pointer text-[15px]">
            <input
              type="checkbox"
              name="consentement"
              className="mt-0.5 size-5 accent-encre"
              aria-invalid={!!serveur.consentement}
              aria-describedby={serveur.consentement ? 'consentement-err' : undefined}
            />
            <span>{L.consentement[lang]}</span>
          </label>
          {serveur.consentement && (
            <div className="champ mt-1" data-etat="erreur">
              <Aide id="consentement-err" etat="erreur">
                {serveur.consentement}
              </Aide>
            </div>
          )}
        </div>
      </fieldset>

      <div>
        <button type="submit" className="btn" disabled={enCours}>
          {enCours ? L.envoi[lang] : L.envoyer[lang]}
        </button>
      </div>
    </form>
  )
}
