'use server'

import { enregistrer } from '@/lib/registre'

/*
  Réception d'une demande de devis.
  Le front valide et aiguille (Côte d'Ivoire ou export). L'envoi vers info@sippec.com
  et l'enregistrement dans le back-office (puis le CRM en phase 2) se branchent ici.
*/

export type EtatDevis = {
  ok: boolean
  erreurs: Partial<Record<'nom' | 'email' | 'telephone' | 'besoin' | 'fichiers' | 'consentement', string>>
  service?: 'local' | 'export'
  reference?: string
}

const MAX_FICHIERS = 3
const MAX_OCTETS = 4 * 1024 * 1024
const TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp']

const MSG = {
  fr: {
    nom: 'Indiquez votre nom.',
    email: 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.ci.',
    telephone: 'Indiquez un numéro de téléphone avec l’indicatif, par exemple +225 07 00 00 00 00.',
    besoin: 'Décrivez votre besoin : produits, quantités, chantier.',
    fichiers: 'Joignez au plus 3 fichiers PDF, JPG ou PNG de 4 Mo chacun.',
    consentement: 'Cochez la case pour que nous puissions vous répondre.',
  },
  en: {
    nom: 'Enter your name.',
    email: 'Enter a valid email address, for example name@company.com.',
    telephone: 'Enter a phone number with the country code, for example +225 07 00 00 00 00.',
    besoin: 'Describe what you need: products, quantities, project.',
    fichiers: 'Attach up to 3 PDF, JPG or PNG files, 4 MB each.',
    consentement: 'Tick the box so we can reply to you.',
  },
}

export async function envoyerDevis(_prec: EtatDevis, fd: FormData): Promise<EtatDevis> {
  const lang = fd.get('lang') === 'en' ? 'en' : 'fr'
  const m = MSG[lang]
  const v = (k: string) => String(fd.get(k) ?? '').trim()
  const erreurs: EtatDevis['erreurs'] = {}

  if (!v('nom')) erreurs.nom = m.nom
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) erreurs.email = m.email
  if (v('telephone').replace(/\D/g, '').length < 8) erreurs.telephone = m.telephone
  if (v('besoin').length < 10) erreurs.besoin = m.besoin
  if (!fd.get('consentement')) erreurs.consentement = m.consentement

  const fichiers = fd.getAll('fichiers').filter((f): f is File => f instanceof File && f.size > 0)
  if (fichiers.length > MAX_FICHIERS || fichiers.some((f) => f.size > MAX_OCTETS || !TYPES.includes(f.type))) {
    erreurs.fichiers = m.fichiers
  }

  if (Object.keys(erreurs).length) return { ok: false, erreurs }

  const service = v('destination') === 'export' ? 'export' : 'local'
  const demande = await enregistrer(
    {
      type: 'devis',
      lang,
      marche: service,
      nom: v('nom'),
      entreprise: v('societe') || undefined,
      email: v('email'),
      telephone: v('telephone'),
      pays: v('pays') || (service === 'local' ? 'Côte d’Ivoire' : undefined),
      ville: v('ville') || undefined,
      profil: v('profil') || undefined,
      objet: v('produits') || undefined,
      message: v('besoin').slice(0, 5000),
      champs: {
        ...(v('metier') && { metier: v('metier').slice(0, 60) }),
        ...(v('surface') && { surface: `${v('surface')} m²` }),
      },
    },
    fichiers,
  )

  return { ok: true, erreurs: {}, service, reference: demande.reference }
}
