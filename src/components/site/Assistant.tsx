'use client'

import Link from 'next/link'
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Locale } from '@/i18n/config'

type Message = { role: 'user' | 'assistant'; content: string }

const CLE = 'sippec-assistant'

const TEXTES = {
  fr: {
    ouvrir: 'Une question ?',
    ouvrirLong: 'Poser une question à l’assistant SIPPEC',
    titre: 'Assistant SIPPEC',
    sousTitre: 'Produits, fiches, mise en œuvre. Les prix se demandent par devis.',
    fermer: 'Fermer l’assistant',
    effacer: 'Nouvelle conversation',
    placeholder: 'Votre question sur un produit, un chantier…',
    envoyer: 'Envoyer',
    arreter: 'Arrêter',
    accueil:
      'Bonjour. Je connais les produits SIPPEC, leurs fiches techniques et leur mise en œuvre. Dites-moi ce que vous préparez : je vous indique les bons produits et la page où les trouver.',
    suggestions: [
      'Quel tube pour un réseau d’eau potable ?',
      'Comment préparer un mur avant de peindre ?',
      'Quelle peinture pour une façade exposée à la pluie ?',
      'Livrez-vous au Burkina Faso ?',
    ],
    mention: 'Réponses générées à partir du catalogue SIPPEC. La fiche technique fait foi.',
    mentionLocale: 'Réponses tirées d’une recherche dans le catalogue SIPPEC. La fiche technique fait foi.',
    erreur: 'L’assistant ne répond pas pour le moment. Appelez le service commercial au +225 27 23 50 64 58.',
    ecrit: 'L’assistant écrit',
  },
  en: {
    ouvrir: 'Any questions?',
    ouvrirLong: 'Ask the SIPPEC assistant a question',
    titre: 'SIPPEC assistant',
    sousTitre: 'Products, data sheets, application. Prices come with a quote.',
    fermer: 'Close the assistant',
    effacer: 'New conversation',
    placeholder: 'Your question about a product or a project…',
    envoyer: 'Send',
    arreter: 'Stop',
    accueil:
      'Hello. I know SIPPEC’s products, their data sheets and how to apply them. Tell me what you are working on: I will point you to the right products and where to find them.',
    suggestions: [
      'Which pipe for a drinking water network?',
      'How do I prepare a wall before painting?',
      'Which paint for a façade exposed to rain?',
      'Do you deliver to Burkina Faso?',
    ],
    mention: 'Answers generated from the SIPPEC catalogue. The data sheet is the reference.',
    mentionLocale: 'Answers come from a search of the SIPPEC catalogue. The data sheet is the reference.',
    erreur: 'The assistant is not answering right now. Call the sales team on +225 27 23 50 64 58.',
    ecrit: 'The assistant is typing',
  },
}

/** Ouvre l'assistant depuis n'importe quel composant, avec une question facultative */
export function ouvrirAssistant(question?: string) {
  window.dispatchEvent(new CustomEvent('sippec:assistant', { detail: { question } }))
}

/* ── Rendu du texte : liens Markdown relatifs, gras, listes à tirets. Rien d'autre n'est interprété. ── */
function enLigne(s: string, cle: string): ReactNode[] {
  const morceaux: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g
  let dernier = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(s))) {
    if (m.index > dernier) morceaux.push(s.slice(dernier, m.index))
    if (m[1] !== undefined) {
      const href = m[2]
      // Seuls les chemins internes deviennent des liens
      if (/^\/(?!\/)/.test(href)) {
        morceaux.push(
          <Link key={`${cle}-${i++}`} href={href} className="lien underline underline-offset-[3px] decoration-1 hover:decoration-2">
            {m[1]}
          </Link>,
        )
      } else morceaux.push(m[1])
    } else morceaux.push(<strong key={`${cle}-${i++}`} className="font-medium">{m[3]}</strong>)
    dernier = re.lastIndex
  }
  if (dernier < s.length) morceaux.push(s.slice(dernier))
  return morceaux
}

function Texte({ contenu }: { contenu: string }) {
  const blocs = contenu.trim().split(/\n{2,}/)
  return (
    <>
      {blocs.map((b, i) => {
        const lignes = b.split('\n')
        if (lignes.every((l) => /^\s*[-•*]\s+/.test(l))) {
          return (
            <ul key={i} className="m-0 mt-2 first:mt-0 grid gap-1.5 pl-4 list-disc marker:text-anthracite">
              {lignes.map((l, j) => (
                <li key={j}>{enLigne(l.replace(/^\s*[-•*]\s+/, ''), `${i}-${j}`)}</li>
              ))}
            </ul>
          )
        }
        return (
          <p key={i} className="m-0 mt-2 first:mt-0">
            {lignes.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {enLigne(l, `${i}-${j}`)}
              </Fragment>
            ))}
          </p>
        )
      })}
    </>
  )
}

export default function Assistant({ lang }: { lang: Locale }) {
  const t = TEXTES[lang]
  const [ouvert, setOuvert] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [saisie, setSaisie] = useState('')
  const [enCours, setEnCours] = useState(false)
  const [locale, setLocale] = useState(false)
  // Après le premier écran, le lanceur se replie sur son icône : il ne couvre plus le texte (libellé au survol)
  const [replie, setReplie] = useState(false)
  useEffect(() => {
    const maj = () => setReplie(window.scrollY > 480)
    maj()
    addEventListener('scroll', maj, { passive: true })
    return () => removeEventListener('scroll', maj)
  }, [])
  const journal = useRef<HTMLDivElement>(null)
  const champ = useRef<HTMLTextAreaElement>(null)
  const bouton = useRef<HTMLButtonElement>(null)
  const arret = useRef<AbortController | null>(null)
  const messagesRef = useRef<Message[]>([])
  messagesRef.current = messages

  // Conversation conservée pendant la visite
  useEffect(() => {
    try {
      const s = sessionStorage.getItem(CLE)
      if (s) setMessages(JSON.parse(s))
    } catch {}
  }, [])
  useEffect(() => {
    if (enCours) return
    try {
      sessionStorage.setItem(CLE, JSON.stringify(messages.slice(-20)))
    } catch {}
  }, [messages, enCours])

  // Défilement en bas à chaque nouveau contenu
  useEffect(() => {
    const j = journal.current
    if (j) j.scrollTop = j.scrollHeight
  }, [messages, ouvert])

  const envoyer = useCallback(
    async (question: string) => {
      const q = question.trim()
      if (!q || enCours) return
      const historique: Message[] = [...messagesRef.current, { role: 'user', content: q }]
      setMessages([...historique, { role: 'assistant', content: '' }])
      setSaisie('')
      setEnCours(true)
      const controle = new AbortController()
      arret.current = controle
      let texte = ''
      let image = 0
      const afficher = () => {
        image = 0
        setMessages((m) => [...m.slice(0, -1), { role: 'assistant', content: texte }])
      }
      try {
        const r = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ lang, messages: historique.slice(-12) }),
          signal: controle.signal,
        })
        if (!r.body) throw new Error('vide')
        // Sans modèle de langue (pas de clé API), la mention le dit
        setLocale(r.headers.get('x-assistant') === 'local')
        if (!r.ok && r.status !== 429) throw new Error(String(r.status))
        const lecteur = r.body.getReader()
        const decodeur = new TextDecoder()
        for (;;) {
          const { done, value } = await lecteur.read()
          if (done) break
          texte += decodeur.decode(value, { stream: true })
          if (!image) image = requestAnimationFrame(afficher)
        }
        texte += decodeur.decode()
        if (image) cancelAnimationFrame(image)
        afficher()
        if (!texte.trim()) throw new Error('vide')
      } catch (e) {
        if ((e as Error).name !== 'AbortError') {
          texte = texte.trim() ? texte : t.erreur
        }
        if (image) cancelAnimationFrame(image)
        // Réponse interrompue par le visiteur : on garde ce qui est écrit
        setMessages((m) => {
          const fin = texte.trim() ? [{ role: 'assistant' as const, content: texte }] : []
          return [...m.slice(0, -1), ...fin]
        })
      } finally {
        arret.current = null
        setEnCours(false)
      }
    },
    [enCours, lang, t.erreur],
  )

  // Ouverture depuis le reste du site (bouton « Assistant » des services, etc.)
  useEffect(() => {
    const ecoute = (e: Event) => {
      const q = (e as CustomEvent<{ question?: string }>).detail?.question
      setOuvert(true)
      if (q) setTimeout(() => envoyer(q), 60)
    }
    window.addEventListener('sippec:assistant', ecoute)
    return () => window.removeEventListener('sippec:assistant', ecoute)
  }, [envoyer])

  useEffect(() => {
    if (!ouvert) return
    const id = setTimeout(() => champ.current?.focus({ preventScroll: true }), 80)
    return () => clearTimeout(id)
  }, [ouvert])

  // Sur mobile, le panneau occupe l'écran : on bloque le défilement de la page
  useEffect(() => {
    if (!ouvert || !window.matchMedia('(max-width: 639px)').matches) return
    const avant = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const lenis = (window as unknown as { lenis?: { stop(): void; start(): void } }).lenis
    lenis?.stop()
    return () => {
      document.documentElement.style.overflow = avant
      lenis?.start()
    }
  }, [ouvert])

  const fermer = () => {
    setOuvert(false)
    requestAnimationFrame(() => bouton.current?.focus({ preventScroll: true }))
  }

  const nouvelle = () => {
    arret.current?.abort()
    setMessages([])
    try {
      sessionStorage.removeItem(CLE)
    } catch {}
    champ.current?.focus()
  }

  const dernier = messages[messages.length - 1]
  const attente = enCours && dernier?.role === 'assistant' && !dernier.content

  return (
    <>
      <button
        ref={bouton}
        type="button"
        onClick={() => (ouvert ? fermer() : setOuvert(true))}
        aria-expanded={ouvert}
        aria-controls="assistant-panneau"
        aria-label={t.ouvrirLong}
        className={`assistant-lanceur group fixed z-40 bottom-4 right-4 sm:bottom-6 sm:right-6 inline-flex items-center gap-2.5 h-[52px] pl-4 pr-4 ${replie && !ouvert ? '' : 'sm:pr-5'} rounded-[4px] bg-encre text-platre shadow-[0_0_0_1.5px_rgba(237,239,236,0.35)] ${ouvert ? 'max-sm:hidden' : ''}`}
      >
        <span className="relative grid place-items-center size-6" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-6">
            <path
              d="M4.5 6.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H11l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16a3 3 0 0 1-1-2.2Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-[1px] bg-orange ring-2 ring-encre" />
        </span>
        <span className={`max-sm:sr-only text-[15px] font-semibold ${replie && !ouvert ? 'sr-only group-hover:not-sr-only group-focus-visible:not-sr-only' : ''}`}>{ouvert ? t.fermer : t.ouvrir}</span>
      </button>

      <section
        id="assistant-panneau"
        role="dialog"
        aria-modal="false"
        aria-labelledby="assistant-titre"
        data-ouvert={ouvert}
        data-lenis-prevent
        hidden={!ouvert}
        onKeyDown={(e) => e.key === 'Escape' && fermer()}
        className="assistant-panneau fixed z-[55] inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[25.5rem] sm:h-[min(40rem,calc(100dvh-8rem))] flex flex-col bg-blanc sm:rounded-[3px] sm:shadow-[0_0_0_1px_#1a1c1f] overflow-hidden"
      >
        <header className="flex items-start gap-3 px-5 pt-5 pb-4 border-b border-encre bg-platre">
          <span className="grid place-items-center size-10 shrink-0 rounded-[2px] bg-blanc" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/marque/logo-sippec.svg" alt="" className="w-7" />
          </span>
          <div className="flex-1 min-w-0">
            <h2 id="assistant-titre" className="t-titre m-0">
              {t.titre}
            </h2>
            <p className="m-0 mt-1 text-[13.5px] leading-snug second">{t.sousTitre}</p>
          </div>
          {messages.length > 0 && (
            <button type="button" onClick={nouvelle} className="assistant-icone" aria-label={t.effacer} title={t.effacer}>
              <svg viewBox="0 0 20 20" className="size-[1.125rem]" aria-hidden="true">
                <path d="M4 10a6 6 0 1 0 1.8-4.3M4 3.5V6h2.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <button type="button" onClick={fermer} className="assistant-icone" aria-label={t.fermer}>
            <svg viewBox="0 0 20 20" className="size-[1.125rem]" aria-hidden="true">
              <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div ref={journal} className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 grid content-start gap-4" aria-live="polite" aria-busy={enCours}>
          <div className="assistant-bulle">
            <Texte contenu={t.accueil} />
          </div>
          {messages.length === 0 && (
            <ul className="grid gap-2 m-0 p-0 list-none">
              {t.suggestions.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => envoyer(s)} className="assistant-suggestion">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {messages.map((m, i) =>
            m.role === 'user' ? (
              <p key={i} className="assistant-question">
                {m.content}
              </p>
            ) : m.content ? (
              <div key={i} className="assistant-bulle">
                <Texte contenu={m.content} />
              </div>
            ) : null,
          )}
          {attente && (
            <div className="assistant-bulle w-fit" role="status">
              <span className="sr-only">{t.ecrit}</span>
              <span className="assistant-points" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>
          )}
        </div>

        <form
          className="px-4 pt-3 pb-4 border-t border-trait bg-blanc"
          onSubmit={(e) => {
            e.preventDefault()
            envoyer(saisie)
          }}
        >
          <div className="flex items-end gap-2 rounded-t-[3px] bg-platre shadow-[inset_0_-2px_0_#1a1c1f] focus-within:shadow-[inset_0_-4px_0_#e87a00] transition-shadow p-1.5 pl-4">
            <label className="flex-1 min-w-0">
              <span className="sr-only">{t.placeholder}</span>
              <textarea
                ref={champ}
                rows={1}
                value={saisie}
                maxLength={1500}
                onChange={(e) => {
                  setSaisie(e.target.value)
                  e.target.style.height = 'auto'
                  e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px'
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault()
                    envoyer(saisie)
                  }
                }}
                placeholder={t.placeholder}
                className="block w-full resize-none bg-transparent outline-none py-2.5 text-[0.9375rem] leading-snug text-encre placeholder:text-encre/40"
              />
            </label>
            {enCours ? (
              <button type="button" onClick={() => arret.current?.abort()} className="assistant-envoi" aria-label={t.arreter}>
                <span className="size-3 rounded-[3px] bg-current" aria-hidden="true" />
              </button>
            ) : (
              <button type="submit" className="assistant-envoi" aria-label={t.envoyer} disabled={!saisie.trim()}>
                <svg viewBox="0 0 20 20" className="size-[1.125rem]" aria-hidden="true">
                  <path d="M10 16V4M5 9l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}
          </div>
          <p className="m-0 mt-2 px-1 text-[12.5px] leading-snug second">{locale ? t.mentionLocale : t.mention}</p>
        </form>
      </section>
    </>
  )
}
