'use server'

/*
  Formulaires du site (hors devis) : réclamation, candidature, contact, Académie, newsletter.
  Chaque envoi est enregistré dans le registre (src/lib/registre.ts), consultable dans l'espace SIPPEC.
*/
import { enregistrer, type TypeDemande } from '@/lib/registre'

export type EtatFormulaire = { ok: boolean; erreurs: Record<string, string>; reference?: string }

const MAX_OCTETS = 4 * 1024 * 1024
const IMAGES_PDF = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp']

const M = {
  fr: {
    requis: 'Ce champ est à remplir.',
    nom: 'Indiquez votre nom.',
    email: 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.ci.',
    telephone: 'Indiquez un numéro avec l’indicatif, par exemple +225 07 00 00 00 00.',
    message: 'Écrivez quelques mots (10 caractères au moins).',
    lot: 'Recopiez le numéro de lot (BN) imprimé sur l’emballage.',
    fichiers: 'Joignez au plus 3 fichiers PDF, JPG ou PNG de 4 Mo chacun.',
    cv: 'Joignez votre CV en PDF, 4 Mo au plus.',
    consentement: 'Cochez la case pour que nous puissions vous répondre.',
  },
  en: {
    requis: 'This field is required.',
    nom: 'Enter your name.',
    email: 'Enter a valid email address, for example name@company.com.',
    telephone: 'Enter a phone number with the country code, for example +225 07 00 00 00 00.',
    message: 'Write a few words (at least 10 characters).',
    lot: 'Copy the batch number (BN) printed on the packaging.',
    fichiers: 'Attach up to 3 PDF, JPG or PNG files, 4 MB each.',
    cv: 'Attach your CV as a PDF, 4 MB at most.',
    consentement: 'Tick the box so we can reply to you.',
  },
}

function lecteur(fd: FormData) {
  const lang = fd.get('lang') === 'en' ? ('en' as const) : ('fr' as const)
  const v = (k: string) => String(fd.get(k) ?? '').trim().slice(0, 5000)
  const fichiers = (k: string) => fd.getAll(k).filter((f): f is File => f instanceof File && f.size > 0)
  return { lang, m: M[lang], v, fichiers }
}

const emailValide = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)
const telValide = (s: string) => s.replace(/\D/g, '').length >= 8

async function finir(type: TypeDemande, erreurs: Record<string, string>, f: () => Parameters<typeof enregistrer>, ): Promise<EtatFormulaire> {
  if (Object.keys(erreurs).length) return { ok: false, erreurs }
  const [donnees, pieces] = f()
  const d = await enregistrer({ ...donnees, type }, pieces)
  return { ok: true, erreurs: {}, reference: d.reference }
}

export async function envoyerReclamation(_p: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const { lang, m, v, fichiers } = lecteur(fd)
  const e: Record<string, string> = {}
  if (!v('nom')) e.nom = m.nom
  if (!emailValide(v('email'))) e.email = m.email
  if (!telValide(v('telephone'))) e.telephone = m.telephone
  if (!v('produit')) e.produit = m.requis
  if (!v('motif')) e.motif = m.requis
  if (v('message').length < 10) e.message = m.message
  if (!fd.get('consentement')) e.consentement = m.consentement
  const photos = fichiers('fichiers')
  if (photos.length > 3 || photos.some((f) => f.size > MAX_OCTETS || !IMAGES_PDF.includes(f.type))) e.fichiers = m.fichiers
  return finir('reclamation', e, () => [
    {
      type: 'reclamation',
      lang,
      marche: v('pays') && v('pays') !== 'Côte d’Ivoire' ? 'export' : 'local',
      nom: [v('prenom'), v('nom')].filter(Boolean).join(' '),
      entreprise: v('entreprise') || undefined,
      email: v('email'),
      telephone: v('telephone'),
      pays: v('pays') || undefined,
      ville: v('ville') || undefined,
      objet: v('produit'),
      message: v('message'),
      champs: {
        'Numéro de lot (BN)': v('lot') || 'non communiqué',
        'Date de fabrication': v('fabrication'),
        'Date d’achat': v('achat'),
        'Lieu d’achat': v('lieu'),
        Motif: v('motif'),
        Canal: v('source') === 'assistant' ? 'Assistant du site (réclamation guidée)' : 'Formulaire',
      },
    },
    photos,
  ])
}

export async function envoyerCandidature(_p: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const { lang, m, v, fichiers } = lecteur(fd)
  const e: Record<string, string> = {}
  if (!v('nom')) e.nom = m.nom
  if (!emailValide(v('email'))) e.email = m.email
  if (!telValide(v('telephone'))) e.telephone = m.telephone
  if (!v('poste')) e.poste = m.requis
  if (!fd.get('consentement')) e.consentement = m.consentement
  const cv = fichiers('cv')
  if (cv.length !== 1 || cv[0].size > MAX_OCTETS || cv[0].type !== 'application/pdf') e.cv = m.cv
  return finir('candidature', e, () => [
    {
      type: 'candidature',
      lang,
      nom: v('nom'),
      email: v('email'),
      telephone: v('telephone'),
      ville: v('ville') || undefined,
      objet: v('poste'),
      message: v('message') || undefined,
      champs: { Métier: v('metier'), Expérience: v('experience') },
    },
    cv,
  ])
}

export async function envoyerContact(_p: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const { lang, m, v } = lecteur(fd)
  const e: Record<string, string> = {}
  if (!v('nom')) e.nom = m.nom
  if (!emailValide(v('email'))) e.email = m.email
  if (v('telephone') && !telValide(v('telephone'))) e.telephone = m.telephone
  if (v('message').length < 10) e.message = m.message
  if (!fd.get('consentement')) e.consentement = m.consentement
  const service = v('service') || 'commercial'
  return finir('contact', e, () => [
    {
      type: 'contact',
      lang,
      marche: service === 'export' ? 'export' : 'local',
      nom: v('nom'),
      entreprise: v('entreprise') || undefined,
      email: v('email'),
      telephone: v('telephone') || undefined,
      pays: v('pays') || undefined,
      objet: service,
      message: v('message'),
      champs: { Service: service },
    },
    [],
  ])
}

export async function inscrireAcademie(_p: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const { lang, m, v } = lecteur(fd)
  const e: Record<string, string> = {}
  if (!v('nom')) e.nom = m.nom
  if (!telValide(v('telephone'))) e.telephone = m.telephone
  if (v('email') && !emailValide(v('email'))) e.email = m.email
  if (!v('metier')) e.metier = m.requis
  if (!v('ville')) e.ville = m.requis
  if (!fd.get('consentement')) e.consentement = m.consentement
  return finir('academie', e, () => [
    {
      type: 'academie',
      lang,
      marche: v('pays') === 'Burkina Faso' ? 'export' : 'local',
      nom: v('nom'),
      email: v('email') || undefined,
      telephone: v('telephone'),
      pays: v('pays') || undefined,
      ville: v('ville'),
      profil: v('metier'),
      objet: lang === 'fr' ? 'Inscription à la SIPPEC Académie' : 'SIPPEC Academy registration',
      message: v('message') || undefined,
      champs: { Métier: v('metier'), Centre: v('pays') },
    },
    [],
  ])
}

export async function inscrireNewsletter(_p: EtatFormulaire, fd: FormData): Promise<EtatFormulaire> {
  const { lang, m, v } = lecteur(fd)
  if (!emailValide(v('email'))) return { ok: false, erreurs: { email: m.email } }
  const d = await enregistrer({ type: 'newsletter', lang, email: v('email'), objet: 'Newsletter', champs: {} })
  return { ok: true, erreurs: {}, reference: d.reference }
}
