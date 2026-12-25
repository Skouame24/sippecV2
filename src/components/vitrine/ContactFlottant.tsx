'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { chemin, type Locale } from '@/i18n/config'
import { contact } from '@/content/entreprise'
import { whatsapp } from '@/content/site'
import { ouvrirReclamation } from '@/components/site/Assistant'

/*
  Bouton rond en bas à droite de toutes les pages.
  Dès que le numéro WhatsApp Business de SIPPEC est renseigné (content/site.ts, whatsapp.numero),
  le bouton ouvre directement la discussion WhatsApp avec le service commercial.
  En attendant, un clic déroule les autres façons de joindre SIPPEC : la réclamation guidée,
  WhatsApp (« bientôt »), le téléphone du service commercial et la demande de devis.
  L'assistant du site reste ouvert depuis les pages (Contact, Garanties, encarts « Une question ? »).
  Une bulle d'accueil s'affiche une fois par visite.
*/

const T = {
  fr: {
    ouvrir: 'Discuter avec SIPPEC',
    waOuvrir: 'Écrire à SIPPEC sur WhatsApp (nouvelle fenêtre)',
    waMessage: 'Bonjour SIPPEC, ',
    waLabel: 'Discuter sur WhatsApp',
    fermer: 'Fermer',
    bonjour: 'Bonjour',
    question: 'Comment pouvons-nous vous aider ?',
    masquer: 'Masquer le message',
    titre: 'Comment vous aider ?',
    sous: 'Choisissez comment nous joindre.',
    reclamation: 'Faire une réclamation',
    reclamationTexte: 'Un problème produit : réponse sous 72 h ouvrées',
    wa: 'WhatsApp',
    waTexte: 'Écrire au service commercial',
    waBientot: 'bientôt',
    appel: 'Appeler',
    devis: 'Demander un devis',
    devisTexte: 'Réponse sous 24 heures ouvrées',
  },
  en: {
    ouvrir: 'Chat with SIPPEC',
    waOuvrir: 'Message SIPPEC on WhatsApp (new window)',
    waMessage: 'Hello SIPPEC, ',
    waLabel: 'Chat on WhatsApp',
    fermer: 'Close',
    bonjour: 'Hello',
    question: 'How can we help you today?',
    masquer: 'Hide the message',
    titre: 'How can we help?',
    sous: 'Choose how to reach us.',
    reclamation: 'Make a claim',
    reclamationTexte: 'A product problem: answer within 72 working hours',
    wa: 'WhatsApp',
    waTexte: 'Message our sales team',
    waBientot: 'soon',
    appel: 'Call',
    devis: 'Request a quote',
    devisTexte: 'Answer within 24 working hours',
  },
}

const CLE = 'sippec-bulle-vue'

/** Logo WhatsApp (tracé) */
const WA =
  'M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Zm0 1.6a7.4 7.4 0 1 1-3.8 13.8l-.3-.2-2.6.7.7-2.5-.2-.3A7.4 7.4 0 0 1 12 4.6Zm-3 3.5c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.8-2c-.2-.5-.4-.4-.6-.4H9Z'

function Bulle() {
  return (
    <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
      <path
        d="M14 4.5c5.8 0 10.5 3.9 10.5 8.8s-4.7 8.8-10.5 8.8c-1.3 0-2.6-.2-3.7-.6L5 23.6l1.4-4.4c-1.8-1.6-2.9-3.6-2.9-5.9 0-4.9 4.7-8.8 10.5-8.8Z"
        fill="currentColor"
      />
      <circle cx="9.6" cy="13.4" r="1.45" fill="#0a5195" />
      <circle cx="14" cy="13.4" r="1.45" fill="#0a5195" />
      <circle cx="18.4" cy="13.4" r="1.45" fill="#0a5195" />
    </svg>
  )
}

export default function ContactFlottant({ lang }: { lang: Locale }) {
  const t = T[lang]
  const [ouvert, setOuvert] = useState(false)
  const [assistant, setAssistant] = useState(false)
  const [bulle, setBulle] = useState(false)
  // Le bouton s'efface quand il couvrirait du contenu : pied de page à l'écran, ou saisie dans un formulaire
  const [pied, setPied] = useState(false)
  const [saisie, setSaisie] = useState(false)
  const bouton = useRef<HTMLButtonElement>(null)
  const panneau = useRef<HTMLDivElement>(null)
  const tel = contact.commercial.replace(/\s/g, '')
  const wa = whatsapp.numero ? `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(t.waMessage)}` : null

  // Bulle d'accueil : une fois par visite, après quelques secondes, retirée seule
  useEffect(() => {
    // Sur téléphone, la bulle masquerait les boutons du hero : seul le bouton rond reste
    if (window.matchMedia('(max-width: 767px)').matches) return
    try {
      if (sessionStorage.getItem(CLE)) return
    } catch {}
    // Montrée une seule fois par visite, retirée au bout de 8 s ou dès que le visiteur fait défiler
    const a = setTimeout(() => {
      setBulle(true)
      try {
        sessionStorage.setItem(CLE, '1')
      } catch {}
      window.addEventListener('scroll', () => setTimeout(() => setBulle(false), 1200), { once: true, passive: true })
    }, 2600)
    const b = setTimeout(() => setBulle(false), 10600)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [])
  const oublierBulle = () => {
    setBulle(false)
    try {
      sessionStorage.setItem(CLE, '1')
    } catch {}
  }

  useEffect(() => {
    const f = document.querySelector('footer')
    const io = f ? new IntersectionObserver(([e]) => setPied(e.isIntersecting), { rootMargin: '0px 0px -40px 0px' }) : null
    if (f) io?.observe(f)
    const champ = (el: EventTarget | null) => el instanceof HTMLElement && el.matches('input, textarea, select') && !el.closest('.v-flottant, [role="dialog"]')
    const entre = (e: FocusEvent) => setSaisie(champ(e.target))
    const sort = () => setSaisie(false)
    document.addEventListener('focusin', entre)
    document.addEventListener('focusout', sort)
    return () => {
      io?.disconnect()
      document.removeEventListener('focusin', entre)
      document.removeEventListener('focusout', sort)
    }
  }, [])
  const cache = (pied || saisie) && !ouvert ? true : undefined

  // État du panneau de l'assistant
  useEffect(() => {
    const etat = (e: Event) => setAssistant(Boolean((e as CustomEvent<{ ouvert: boolean }>).detail?.ouvert))
    const ferme = () => requestAnimationFrame(() => bouton.current?.focus({ preventScroll: true }))
    window.addEventListener('sippec:assistant-etat', etat)
    window.addEventListener('sippec:assistant-ferme', ferme)
    return () => {
      window.removeEventListener('sippec:assistant-etat', etat)
      window.removeEventListener('sippec:assistant-ferme', ferme)
    }
  }, [])

  // Échap et clic à l'extérieur referment le menu
  useEffect(() => {
    if (!ouvert) return
    const clavier = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOuvert(false)
        bouton.current?.focus()
      }
    }
    const clic = (e: PointerEvent) => {
      const cible = e.target as Node
      if (!panneau.current?.contains(cible) && !bouton.current?.contains(cible)) setOuvert(false)
    }
    addEventListener('keydown', clavier)
    addEventListener('pointerdown', clic)
    const id = setTimeout(() => panneau.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true }), 60)
    return () => {
      removeEventListener('keydown', clavier)
      removeEventListener('pointerdown', clic)
      clearTimeout(id)
    }
  }, [ouvert])

  const basculer = () => {
    oublierBulle()
    if (assistant) {
      window.dispatchEvent(new CustomEvent('sippec:assistant-fermer'))
      return
    }
    setOuvert((o) => !o)
  }

  const actif = ouvert || assistant

  // Numéro WhatsApp connu : le bouton rond ouvre directement la discussion.
  // Au survol (ou au focus clavier) il se déplie en « Discuter sur WhatsApp » ;
  // une fois par visite, il se déplie seul quelques secondes pour se présenter.
  if (wa)
    return (
      <div className={`v-flottant ${assistant ? 'max-sm:hidden' : ''}`} data-cache={cache} style={{ viewTransitionName: 'contact-flottant' }}>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="v-flottant-bouton v-flottant-bouton--wa"
          aria-label={t.waOuvrir}
          onClick={oublierBulle}
        >
          <span className="wa-texte" aria-hidden="true">
            <span>{t.waLabel}</span>
          </span>
          <svg viewBox="0 0 24 24" className="wa-logo size-7" aria-hidden="true">
            <path d={WA} fill="currentColor" />
          </svg>
        </a>
      </div>
    )

  return (
    <div className={`v-flottant ${assistant ? 'max-sm:hidden' : ''}`} data-ouvert={ouvert} data-cache={cache} style={{ viewTransitionName: 'contact-flottant' }}>
      {bulle && !actif && (
        <div className="v-flottant-bulle" role="status">
          <button type="button" className="texte" onClick={() => (oublierBulle(), setOuvert(true))}>
            <b>{t.bonjour}</b>
            <span>{t.question}</span>
          </button>
          <button type="button" className="x" onClick={oublierBulle} aria-label={t.masquer}>
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      <div className="v-flottant-voile" aria-hidden="true" />
      <div ref={panneau} id="v-flottant-menu" className="v-flottant-menu" hidden={!ouvert}>
        <p className="titre">{t.titre}</p>
        <ul>
          <li style={{ ['--i' as string]: 3 }}>
            <button
              type="button"
              onClick={() => {
                setOuvert(false)
                ouvrirReclamation()
              }}
            >
              <span className="etiquette">
                <b>{t.reclamation}</b>
                <small>{t.reclamationTexte}</small>
              </span>
              <span className="ic qualite" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-[22px]">
                  <path d="M12 3.5 19.5 6v5.6c0 4.4-3.1 7.8-7.5 9-4.4-1.2-7.5-4.6-7.5-9V6Z M12 8v4.6 M12 15.6v.2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </li>
          <li style={{ ['--i' as string]: 2 }}>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer">
                <span className="etiquette">
                  <b>{t.wa}</b>
                  <small>{t.waTexte}</small>
                </span>
                <IconeWhatsapp />
              </a>
            ) : (
              <span className="bientot" aria-disabled="true">
                <span className="etiquette">
                  <b>
                    {t.wa} <em>{t.waBientot}</em>
                  </b>
                  <small>{t.waTexte}</small>
                </span>
                <IconeWhatsapp />
              </span>
            )}
          </li>
          <li style={{ ['--i' as string]: 1 }}>
            <a href={`tel:${tel}`}>
              <span className="etiquette">
                <b>{t.appel}</b>
                <small>{contact.commercial}</small>
              </span>
              <span className="ic ciel" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-[22px]">
                  <path
                    d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </a>
          </li>
          <li style={{ ['--i' as string]: 0 }}>
            <Link href={chemin(lang, '/devis')} onClick={() => setOuvert(false)}>
              <span className="etiquette">
                <b>{t.devis}</b>
                <small>{t.devisTexte}</small>
              </span>
              <span className="ic orange" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-[22px]">
                  <path d="M7 3.5h7l4 4v13H7Z M14 3.5v4h4 M9.5 12h6M9.5 15.5h6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
              </span>
            </Link>
          </li>
        </ul>
      </div>

      <button
        ref={bouton}
        type="button"
        className="v-flottant-bouton"
        onClick={basculer}
        aria-expanded={actif}
        aria-controls="v-flottant-menu"
        aria-label={actif ? t.fermer : t.ouvrir}
        data-actif={actif}
      >
        <span className="i-bulle">
          <Bulle />
        </span>
        <span className="i-croix" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-6">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
      </button>
    </div>
  )
}

function IconeWhatsapp() {
  return (
    <span className="ic wa" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-[22px]">
        <path d={WA} fill="currentColor" />
      </svg>
    </span>
  )
}
