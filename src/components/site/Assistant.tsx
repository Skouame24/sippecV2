'use client'

import Link from 'next/link'
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Locale } from '@/i18n/config'
import { envoyerReclamation } from '@/app/[lang]/formulaires'
import { etapes, TEXTES_PARCOURS, signaleProbleme, demandeReclamation, type Etape } from './parcours-reclamation'

/** parcours : message du parcours de réclamation (coordonnées) : ni envoyé à l'API, ni gardé dans la session */
type Message = { role: 'user' | 'assistant'; content: string; parcours?: boolean }

type Parcours = {
  etape: number
  donnees: Partial<Record<Etape['cle'], string>>
  fichiers: File[]
  /** Toutes les réponses sont là : récapitulatif avant envoi */
  recap: boolean
  envoi: boolean
}

const PARCOURS_VIDE: Parcours = { etape: 0, donnees: {}, fichiers: [], recap: false, envoi: false }
const MAX_OCTETS = 4 * 1024 * 1024
const TYPES_FICHIERS = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
/** Champ du serveur → étape du parcours à reprendre */
const ETAPE_DU_CHAMP: Record<string, Etape['cle']> = {
  nom: 'nom', email: 'email', telephone: 'telephone', produit: 'produit', motif: 'motif', message: 'message', fichiers: 'fichiers',
}

const CLE = 'sippec-assistant'

const TEXTES = {
  fr: {
    ouvrir: 'Une question ?',
    ouvrirLong: 'Poser une question à l’assistant SIPPEC',
    titre: 'Assistant SIPPEC',
    sousTitre: 'Produits, fiches, mise en œuvre. Les prix se demandent par devis.',
    fermer: 'Fermer l’assistant',
    effacer: 'Nouvelle conversation',
    placeholder: 'Votre question sur un produit, un chantier…',
    envoyer: 'Envoyer',
    arreter: 'Arrêter',
    accueil:
      'Bonjour. Je connais les produits SIPPEC, leurs fiches techniques et leur mise en œuvre. Dites-moi ce que vous préparez : je vous indique les bons produits et la page où les trouver.',
    suggestions: [
      'Quel tube pour un réseau d’eau potable ?',
      'Comment préparer un mur avant de peindre ?',
      'Quelle peinture pour une façade exposée à la pluie ?',
      'Livrez-vous au Burkina Faso ?',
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

/** Ouvre l'assistant directement sur le parcours guidé de réclamation */
export function ouvrirReclamation() {
  window.dispatchEvent(new CustomEvent('sippec:assistant', { detail: { reclamation: true } }))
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
  const p = TEXTES_PARCOURS[lang]
  const liste = useMemo(() => etapes(lang), [lang])
  const [ouvert, setOuvert] = useState(false)
  const [parcours, setParcours] = useState<Parcours | null>(null)
  /** Le dernier message signale un problème produit : on propose le parcours guidé */
  const [proposer, setProposer] = useState(false)
  const parcoursRef = useRef<Parcours | null>(null)
  parcoursRef.current = parcours
  const [messages, setMessages] = useState<Message[]>([])
  const [saisie, setSaisie] = useState('')
  const [enCours, setEnCours] = useState(false)
  const [locale, setLocale] = useState(false)
  const journal = useRef<HTMLDivElement>(null)
  const champ = useRef<HTMLTextAreaElement>(null)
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
      sessionStorage.setItem(CLE, JSON.stringify(messages.filter((m) => !m.parcours).slice(-20)))
    } catch {}
  }, [messages, enCours])

  // Défilement en bas à chaque nouveau contenu
  useEffect(() => {
    const j = journal.current
    if (j) j.scrollTop = j.scrollHeight
  }, [messages, ouvert])

  /* ── Parcours de réclamation ─────────────────────────────────────── */
  const dire = useCallback((...contenus: string[]) => {
    setMessages((m) => [...m, ...contenus.map((content) => ({ role: 'assistant' as const, content, parcours: true }))])
  }, [])

  const focusChamp = useCallback(() => setTimeout(() => champ.current?.focus({ preventScroll: true }), 60), [])

  const demarrer = useCallback(() => {
    setProposer(false)
    setParcours({ ...PARCOURS_VIDE })
    dire(p.intro, liste[0].question)
    focusChamp()
  }, [dire, liste, p.intro, focusChamp])

  const annuler = useCallback(() => {
    setParcours(null)
    setMessages((m) => [...m.filter((x) => !x.parcours), { role: 'assistant', content: p.annulee }])
  }, [p.annulee])

  /** Récapitulatif lisible de la réclamation */
  const recapitulatif = (d: Parcours) => {
    const deux = lang === 'fr' ? '\u00a0:' : ':'
    const ligne = (cle: Etape['cle'], v?: string) => `- **${p.libelles[cle]}**${deux} ${(v || p.nonCommunique).replace(/\n+/g, ' ')}`
    const motif = liste[1].choix?.find((c) => c.valeur === d.donnees.motif)?.label ?? d.donnees.motif
    const pays = liste[8].choix?.find((c) => c.valeur === d.donnees.pays)?.label ?? d.donnees.pays
    return [
      p.recap,
      [
        ligne('produit', d.donnees.produit),
        ligne('motif', motif),
        ligne('message', d.donnees.message),
        ligne('lot', d.donnees.lot),
        ligne('lieu', d.donnees.lieu),
        ligne('nom', d.donnees.nom),
        ligne('telephone', d.donnees.telephone),
        ligne('email', d.donnees.email),
        ligne('pays', pays),
        ligne('fichiers', d.fichiers.length ? d.fichiers.map((f) => f.name).join(', ') : p.aucune),
      ].join('\n'),
      p.consentement,
    ].join('\n\n')
  }

  /** Réponse du visiteur à l'étape en cours (valeur enregistrée, texte affiché) */
  const repondre = useCallback(
    (valeur: string, affiche = valeur) => {
      const etat = parcoursRef.current
      if (!etat || etat.recap || etat.envoi) return
      const etape = liste[etat.etape]
      if (/^(annuler|stop|cancel)$/i.test(valeur.trim())) return annuler()
      if (etape.cle === 'fichiers') return
      setSaisie('')
      setMessages((m) => [...m, { role: 'user', content: affiche, parcours: true }])
      const erreur = etape.verifier?.(valeur) ?? null
      if (erreur) {
        dire(erreur)
        focusChamp()
        return
      }
      const suivant: Parcours = { ...etat, etape: etat.etape + 1, donnees: { ...etat.donnees, [etape.cle]: valeur.trim() } }
      setParcours(suivant)
      dire(liste[suivant.etape].question)
      if (liste[suivant.etape].cle !== 'fichiers') focusChamp()
    },
    [annuler, dire, liste, focusChamp],
  )

  const joindre = (choisis: FileList | null) => {
    const etat = parcoursRef.current
    if (!etat || !choisis) return
    const nouveaux = [...etat.fichiers, ...Array.from(choisis)]
    if (nouveaux.length > 3 || nouveaux.some((f) => f.size > MAX_OCTETS || !TYPES_FICHIERS.includes(f.type))) {
      dire(p.fichiersErreur)
      return
    }
    setParcours({ ...etat, fichiers: nouveaux })
    setMessages((m) => [...m, { role: 'user', content: `${p.fichiersRecus(nouveaux.length)}${lang === 'fr' ? '\u00a0:' : ':'} ${nouveaux.map((f) => f.name).join(', ')}`, parcours: true }])
  }

  const finirFichiers = () => {
    const etat = parcoursRef.current
    if (!etat) return
    const fin = { ...etat, recap: true }
    setParcours(fin)
    if (!etat.fichiers.length) setMessages((m) => [...m, { role: 'user', content: p.sansPhoto, parcours: true }])
    dire(recapitulatif(fin))
  }

  const envoyerParcours = async () => {
    const etat = parcoursRef.current
    if (!etat || etat.envoi) return
    setParcours({ ...etat, envoi: true })
    const fd = new FormData()
    const d = etat.donnees
    fd.set('lang', lang)
    fd.set('nom', d.nom ?? '')
    fd.set('email', d.email ?? '')
    fd.set('telephone', d.telephone ?? '')
    fd.set('pays', d.pays ?? '')
    fd.set('produit', d.produit ?? '')
    fd.set('motif', d.motif ?? '')
    fd.set('message', d.message ?? '')
    fd.set('lot', d.lot ?? '')
    fd.set('lieu', d.lieu ?? '')
    fd.set('consentement', 'on')
    fd.set('source', 'assistant')
    etat.fichiers.forEach((f) => fd.append('fichiers', f))
    try {
      const r = await envoyerReclamation({ ok: false, erreurs: {} }, fd)
      if (r.ok && r.reference) {
        setParcours(null)
        // Le numéro reste dans la conversation ; les coordonnées n'y sont pas gardées
        setMessages((m) => [...m, { role: 'assistant', content: p.succes(r.reference!) }])
        return
      }
      const [champErreur, message] = Object.entries(r.erreurs)[0] ?? []
      const cle = champErreur ? ETAPE_DU_CHAMP[champErreur] : undefined
      const k = cle ? liste.findIndex((e) => e.cle === cle) : -1
      if (k >= 0) {
        setParcours({ ...etat, etape: k, recap: false, envoi: false, fichiers: cle === 'fichiers' ? [] : etat.fichiers })
        dire(`${p.corriger} ${message}`, liste[k].question)
        if (cle !== 'fichiers') focusChamp()
      } else {
        setParcours({ ...etat, envoi: false })
        dire(p.echec)
      }
    } catch {
      setParcours({ ...etat, envoi: false })
      dire(p.echec)
    }
  }

  const envoyer = useCallback(
    async (question: string) => {
      const q = question.trim()
      if (!q || enCours) return
      // Pendant le parcours, la saisie répond à la question posée
      if (parcoursRef.current) return repondre(q)
      setProposer(false)
      if (demandeReclamation(q)) {
        setSaisie('')
        setMessages((m) => [...m, { role: 'user', content: q }])
        return demarrer()
      }
      // Les échanges du parcours (coordonnées) ne partent pas vers l'API
      const historique: Message[] = [...messagesRef.current.filter((m) => !m.parcours), { role: 'user', content: q }]
      setMessages([...messagesRef.current, { role: 'user', content: q }, { role: 'assistant', content: '' }])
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
          body: JSON.stringify({ lang, messages: historique.slice(-12).map(({ role, content }) => ({ role, content })) }),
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
        // Proposé si la question signale un problème, ou si la réponse parle de la réclamation guidée
        setProposer(signaleProbleme(q) || /r[ée]clamation guid[ée]e|guided claim/i.test(texte))
      }
    },
    [enCours, lang, t.erreur, repondre, demarrer],
  )

  // Ouverture depuis le reste du site (bouton « Assistant » des services, etc.)
  useEffect(() => {
    const ecoute = (e: Event) => {
      const detail = (e as CustomEvent<{ question?: string; reclamation?: boolean }>).detail
      setOuvert(true)
      if (detail?.reclamation) {
        if (!parcoursRef.current) setTimeout(demarrer, 60)
      } else if (detail?.question) {
        const q = detail.question
        setTimeout(() => envoyer(q), 60)
      }
    }
    window.addEventListener('sippec:assistant', ecoute)
    return () => window.removeEventListener('sippec:assistant', ecoute)
  }, [envoyer, demarrer])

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

  const fermer = useCallback(() => {
    setOuvert(false)
    // Le bouton flottant (ContactFlottant) reprend le focus
    window.dispatchEvent(new CustomEvent('sippec:assistant-ferme'))
  }, [])

  // Le bouton flottant suit l'état du panneau et peut le refermer
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('sippec:assistant-etat', { detail: { ouvert } }))
  }, [ouvert])
  useEffect(() => {
    const ecoute = () => fermer()
    window.addEventListener('sippec:assistant-fermer', ecoute)
    return () => window.removeEventListener('sippec:assistant-fermer', ecoute)
  }, [fermer])

  const nouvelle = () => {
    arret.current?.abort()
    setParcours(null)
    setProposer(false)
    setMessages([])
    try {
      sessionStorage.removeItem(CLE)
    } catch {}
    champ.current?.focus()
  }

  const dernier = messages[messages.length - 1]
  const attente = enCours && dernier?.role === 'assistant' && !dernier.content
  const etapeEnCours = parcours && !parcours.recap ? liste[parcours.etape] : undefined
  const saisieBloquee = Boolean(parcours && (parcours.recap || etapeEnCours?.cle === 'fichiers'))

  return (
    <>
      <section
        id="assistant-panneau"
        role="dialog"
        aria-modal="false"
        aria-labelledby="assistant-titre"
        data-ouvert={ouvert}
        data-lenis-prevent
        hidden={!ouvert}
        onKeyDown={(e) => e.key === 'Escape' && fermer()}
        className="assistant-panneau fixed z-[55] inset-0 sm:inset-auto sm:bottom-[6.5rem] sm:right-6 sm:w-[25.5rem] sm:h-[min(40rem,calc(100dvh-9rem))] flex flex-col bg-blanc sm:rounded-[24px] sm:shadow-[0_30px_80px_-20px_rgb(14_26_43/0.35),0_0_0_1px_rgb(14_26_43/0.06)] overflow-hidden"
      >
        <header className="flex items-start gap-3 px-5 pt-5 pb-4 bg-[linear-gradient(135deg,#0a5195,#008cc8)] text-white">
          <span className="grid place-items-center size-10 shrink-0 rounded-full bg-blanc" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/marque/logo-sippec.svg" alt="" className="w-7" />
          </span>
          <div className="flex-1 min-w-0">
            <h2 id="assistant-titre" className="m-0 text-[1.15rem] font-medium tracking-[-0.01em] text-white">
              {t.titre}
            </h2>
            <p className="m-0 mt-1 text-[13.5px] leading-snug text-white/75">{t.sousTitre}</p>
          </div>
          {messages.length > 0 && (
            <button type="button" onClick={nouvelle} className="assistant-icone sur-bleu" aria-label={t.effacer} title={t.effacer}>
              <svg viewBox="0 0 20 20" className="size-[1.125rem]" aria-hidden="true">
                <path d="M4 10a6 6 0 1 0 1.8-4.3M4 3.5V6h2.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <button type="button" onClick={fermer} className="assistant-icone sur-bleu" aria-label={t.fermer}>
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
              <li>
                <button type="button" onClick={demarrer} className="assistant-suggestion assistant-suggestion--reclamation">
                  {p.lancer}
                </button>
              </li>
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
          {!enCours && proposer && !parcours && dernier?.role === 'assistant' && (
            <button type="button" onClick={demarrer} className="assistant-suggestion assistant-suggestion--reclamation w-fit">
              {p.lancer}
            </button>
          )}
          {parcours && (
            <div className="grid gap-2 justify-items-start" role="group" aria-label={p.lancer}>
              {etapeEnCours?.choix && (
                <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
                  {etapeEnCours.choix.map((c) => (
                    <li key={c.valeur}>
                      <button type="button" onClick={() => repondre(c.valeur, c.label)} className="assistant-choix">
                        {c.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {etapeEnCours?.passer && (
                <button type="button" onClick={() => repondre('', etapeEnCours.passer)} className="assistant-choix">
                  {etapeEnCours.passer}
                </button>
              )}
              {etapeEnCours?.cle === 'fichiers' && (
                <div className="flex flex-wrap gap-2">
                  {parcours.fichiers.length < 3 && (
                    <label className="assistant-choix assistant-choix--plein cursor-pointer focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-bleu">
                      {p.photos}
                      <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp,application/pdf"
                        className="sr-only"
                        onChange={(e) => {
                          joindre(e.target.files)
                          e.target.value = ''
                        }}
                      />
                    </label>
                  )}
                  <button type="button" onClick={finirFichiers} className="assistant-choix">
                    {parcours.fichiers.length ? p.continuer : p.sansPhoto}
                  </button>
                </div>
              )}
              {parcours.recap && (
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={envoyerParcours} disabled={parcours.envoi} className="assistant-choix assistant-choix--plein">
                    {parcours.envoi ? p.envoi : p.envoyer}
                  </button>
                  <button type="button" onClick={demarrer} disabled={parcours.envoi} className="assistant-choix">
                    {p.recommencer}
                  </button>
                </div>
              )}
              {!parcours.envoi && (
                <button type="button" onClick={annuler} className="assistant-annuler">
                  {p.annuler}
                </button>
              )}
            </div>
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
          <div className="flex items-end gap-2 rounded-[22px] bg-nuage shadow-[inset_0_0_0_1px_rgb(14_26_43/0.08)] focus-within:shadow-[inset_0_0_0_2px_#008cc8] transition-shadow p-1.5 pl-4">
            <label className="flex-1 min-w-0">
              <span className="sr-only">{t.placeholder}</span>
              <textarea
                ref={champ}
                rows={1}
                value={saisie}
                disabled={saisieBloquee}
                inputMode={etapeEnCours?.clavier === 'tel' ? 'tel' : etapeEnCours?.clavier === 'email' ? 'email' : undefined}
                autoComplete={etapeEnCours?.autoComplete ?? 'off'}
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
                placeholder={etapeEnCours ? etapeEnCours.exemple || t.placeholder : t.placeholder}
                className="block w-full resize-none bg-transparent outline-none py-2.5 text-[0.9375rem] leading-snug text-encre placeholder:text-encre/40"
              />
            </label>
            {enCours ? (
              <button type="button" onClick={() => arret.current?.abort()} className="assistant-envoi" aria-label={t.arreter}>
                <span className="size-3 rounded-[3px] bg-current" aria-hidden="true" />
              </button>
            ) : (
              <button type="submit" className="assistant-envoi" aria-label={t.envoyer} disabled={!saisie.trim() || saisieBloquee}>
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
