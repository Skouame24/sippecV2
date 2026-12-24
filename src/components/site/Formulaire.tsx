'use client'

import { startTransition, useActionState, useEffect, useRef, useState } from 'react'
import type { EtatFormulaire } from '@/app/[lang]/formulaires'
import Link from 'next/link'
import Depot from './Depot'

/** Mêmes messages que le serveur (formulaires.ts) : l'erreur s'affiche dès qu'on quitte le champ */
const MSG = {
  fr: {
    requis: 'Ce champ est à remplir.',
    nom: 'Indiquez votre nom.',
    email: 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.ci.',
    telephone: 'Indiquez un numéro avec l’indicatif, par exemple +225 07 00 00 00 00.',
    message: 'Écrivez quelques mots (10 caractères au moins).',
  },
  en: {
    requis: 'This field is required.',
    nom: 'Enter your name.',
    email: 'Enter a valid email address, for example name@company.com.',
    telephone: 'Enter a phone number with the country code, for example +225 07 00 00 00 00.',
    message: 'Write a few words (at least 10 characters).',
  },
}

export type Champ = {
  nom: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'date' | 'file' | 'radio'
  options?: { valeur: string; label: string }[]
  requis?: boolean
  aide?: string
  autoComplete?: string
  placeholder?: string
  /** Occupe toute la largeur (sinon une demi-colonne sur grand écran) */
  large?: boolean
  multiple?: boolean
  accept?: string
  defaut?: string
}

type Props = {
  action: (p: EtatFormulaire, fd: FormData) => Promise<EtatFormulaire>
  lang: 'fr' | 'en'
  champs: Champ[]
  textes: { envoyer: string; envoi: string; consentement: string; succesTitre: string; succesTexte: string; reference: string; facultatif: string; autre: string }
  caches?: Record<string, string>
  /** Préfixe des identifiants de champs, quand deux formulaires partagent une page */
  prefixe?: string
}

const initial: EtatFormulaire = { ok: false, erreurs: {} }

/** Contrôle au départ d'un champ ; une chaîne vide veut dire « champ correct » */
function verifier(c: Champ, valeur: string, m: (typeof MSG)['fr']) {
  const v = valeur.trim()
  if (!v) return c.requis ? (c.nom === 'nom' ? m.nom : m.requis) : ''
  if (c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return m.email
  if (c.type === 'tel' && v.replace(/\D/g, '').length < 8) return m.telephone
  if (c.nom === 'message' && v.length < 10) return m.message
  return ''
}

/** Champ isolé au style de la DA (fond blanc, filet encre en pied, orange au focus), pour les écrans hors formulaire générique */
export const classeChamp =
  'w-full min-h-12 rounded-t-[3px] bg-blanc px-4 text-[1rem] text-encre outline-none shadow-[inset_0_-2px_0_var(--color-encre)] transition-shadow focus:shadow-[inset_0_-4px_0_var(--color-orange)] aria-[invalid=true]:shadow-[inset_0_-4px_0_var(--color-alerte)] placeholder:text-encre/40'

function Aide({ id, erreur, children }: { id: string; erreur?: boolean; children: React.ReactNode }) {
  return (
    <p id={id} className="aide m-0">
      {erreur && (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="8.5" fill="currentColor" />
          <path d="M9 4.4v6.2M9 12.4v1.4" stroke="#fff" strokeWidth="2" />
        </svg>
      )}
      <span>{children}</span>
    </p>
  )
}

/** Formulaire générique (contact, Académie, carrières, réclamations) : champs larges, aide sous le champ, erreurs qui disent quoi corriger. */
export default function Formulaire({ action, lang, champs, textes, caches = {}, prefixe = 'f' }: Props) {
  const [etat, envoyer, enCours] = useActionState(action, initial)
  const [cle, setCle] = useState(0)
  const [ignoree, setIgnoree] = useState<string | undefined>()
  // Résultat du contrôle au départ de chaque champ, remis à zéro à chaque envoi
  const [locales, setLocales] = useState<Record<string, string>>({})
  const formulaire = useRef<HTMLFormElement>(null)
  const confirme = etat.ok && etat.reference !== ignoree
  const e: Record<string, string | undefined> = etat.ok ? {} : etat.erreurs
  const m = MSG[lang]

  // Après un envoi refusé, le curseur va au premier champ à corriger
  useEffect(() => {
    if (etat.ok) return
    const premier = Object.keys(etat.erreurs)[0]
    if (premier) formulaire.current?.querySelector<HTMLElement>(`[name="${premier}"]`)?.focus()
  }, [etat])

  const controle = (c: Champ) =>
    c.type === 'file' || c.type === 'radio'
      ? {}
      : {
          onBlur: (ev: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            const r = verifier(c, ev.currentTarget.value, m)
            setLocales((l) => ({ ...l, [c.nom]: r }))
          },
          // Une fois l'erreur affichée, elle disparaît dès que la saisie devient correcte
          onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            if (!locales[c.nom]) return
            const r = verifier(c, ev.currentTarget.value, m)
            if (!r) setLocales((l) => ({ ...l, [c.nom]: '' }))
          },
        }

  if (confirme) {
    return (
      <div className="confirmation" role="status">
        <h3>{textes.succesTitre}</h3>
        <p className="m-0 max-w-[52ch]">{textes.succesTexte}</p>
        {etat.reference && (
          <dl>
            <dt>{textes.reference}</dt>
            <dd className="num text-[1.15rem]">{etat.reference}</dd>
          </dl>
        )}
        <div className="mt-2">
          <button
            type="button"
            className="btn btn-trait"
            onClick={() => {
              setIgnoree(etat.reference ?? 'envoye')
              setCle((c) => c + 1)
            }}
          >
            {textes.autre}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      ref={formulaire}
      key={cle}
      noValidate
      className="grid gap-x-[var(--gouttiere)] gap-y-7 sm:grid-cols-2"
      // Envoi sans remise à zéro automatique : en cas d'erreur, les champs gardent leur saisie
      onSubmit={(ev) => {
        ev.preventDefault()
        const fd = new FormData(ev.currentTarget)
        setLocales({})
        startTransition(() => envoyer(fd))
      }}
    >
      <input type="hidden" name="lang" value={lang} />
      {Object.entries(caches).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {champs.map((c) => {
        const id = `${prefixe}-${c.nom}`
        const err = c.nom in locales ? locales[c.nom] || undefined : e[c.nom]
        const decrit = [c.aide && `${id}-aide`, err && `${id}-err`].filter(Boolean).join(' ') || undefined
        const etiquette = (
          <>
            {c.label}
            {!c.requis && c.type !== 'radio' && <span className="facultatif"> ({textes.facultatif})</span>}
          </>
        )
        const large = c.large || c.type === 'textarea' || c.type === 'radio' || c.type === 'file'
        return (
          <div key={c.nom} className={`champ ${large ? 'sm:col-span-2' : ''}`} data-etat={err ? 'erreur' : undefined}>
            {c.type === 'radio' ? (
              <fieldset className="m-0 p-0 border-0" aria-describedby={decrit}>
                <legend className="block p-0 mb-2 font-semibold text-[14px]">{etiquette}</legend>
                <div className="flex flex-wrap gap-2">
                  {c.options?.map((o, i) => (
                    <label key={o.valeur} className="choix-radio">
                      <input type="radio" name={c.nom} value={o.valeur} defaultChecked={c.defaut ? c.defaut === o.valeur : i === 0} className="sr-only" />
                      <span>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : c.type === 'file' ? (
              <span className="etiquette" id={`${id}-label`}>
                {etiquette}
              </span>
            ) : (
              <label htmlFor={id}>{etiquette}</label>
            )}
            {c.type === 'textarea' ? (
              <span className="saisie">
                <textarea id={id} name={c.nom} rows={5} required={c.requis} defaultValue={c.defaut} placeholder={c.placeholder} aria-invalid={!!err} aria-describedby={decrit} {...controle(c)} />
              </span>
            ) : c.type === 'select' ? (
              <span className="saisie">
                <select id={id} name={c.nom} required={c.requis} defaultValue={c.defaut ?? ''} aria-invalid={!!err} aria-describedby={decrit} {...controle(c)}>
                  {!c.defaut && <option value="">—</option>}
                  {c.options?.map((o) => (
                    <option key={o.valeur} value={o.valeur}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </span>
            ) : c.type === 'file' ? (
              <Depot
                id={id}
                name={c.nom}
                lang={lang}
                accept={c.accept}
                multiple={c.multiple}
                aide={c.aide}
                aideId={c.aide ? `${id}-aide` : undefined}
                etiquetteId={`${id}-label`}
              />
            ) : c.type !== 'radio' ? (
              <span className="saisie">
                <input
                  id={id}
                  name={c.nom}
                  type={c.type ?? 'text'}
                  required={c.requis}
                  autoComplete={c.autoComplete}
                  placeholder={c.placeholder}
                  defaultValue={c.defaut}
                  aria-invalid={!!err}
                  aria-describedby={decrit}
                  {...controle(c)}
                />
              </span>
            ) : null}
            {c.aide && !err && c.type !== 'file' && <Aide id={`${id}-aide`}>{c.aide}</Aide>}
            {err && (
              <Aide id={`${id}-err`} erreur>
                {err}
              </Aide>
            )}
          </div>
        )
      })}
      <div className="sm:col-span-2 champ" data-etat={e.consentement ? 'erreur' : undefined}>
        <label className="!flex items-start gap-3 !font-normal !text-[15px] cursor-pointer">
          <input
            type="checkbox"
            name="consentement"
            className="mt-0.5 size-5 shrink-0 accent-encre"
            aria-invalid={!!e.consentement}
            aria-describedby={e.consentement ? `${prefixe}-consentement-err` : undefined}
          />
          <span>{textes.consentement}</span>
        </label>
        <p className="aide m-0 ml-8">
          <Link href={`/${lang}/confidentialite`} className="lien">
            {lang === 'fr' ? 'Ce que SIPPEC fait de vos informations' : 'What SIPPEC does with your information'}
          </Link>
        </p>
        {e.consentement && (
          <Aide id={`${prefixe}-consentement-err`} erreur>
            {e.consentement}
          </Aide>
        )}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn" disabled={enCours}>
          {enCours ? textes.envoi : textes.envoyer}
        </button>
      </div>
    </form>
  )
}
