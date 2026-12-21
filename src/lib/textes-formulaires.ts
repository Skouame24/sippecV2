/* Textes communs des formulaires et listes de choix partagées */
import { paysExport } from '@/content/entreprise'
import type { Locale } from '@/i18n/config'

const COMMUNS = {
  fr: {
    envoyer: 'Envoyer',
    envoi: 'Envoi en cours…',
    consentement: 'J’accepte que SIPPEC utilise ces informations pour traiter ma demande.',
    succesTitre: 'C’est envoyé.',
    succesTexte: 'Votre demande est enregistrée. Le service concerné vous répond sous 24 heures ouvrées.',
    reference: 'Votre référence :',
    facultatif: 'Facultatif',
    autre: 'Envoyer une autre demande',
  },
  en: {
    envoyer: 'Send',
    envoi: 'Sending…',
    consentement: 'I agree that SIPPEC may use this information to handle my request.',
    succesTitre: 'Sent.',
    succesTexte: 'Your request is recorded. The team concerned will answer within 24 working hours.',
    reference: 'Your reference:',
    facultatif: 'Optional',
    autre: 'Send another request',
  },
}

export type TextesFormulaire = (typeof COMMUNS)['fr']

export const textesFormulaire = (lang: Locale, surcharge: Partial<TextesFormulaire> = {}): TextesFormulaire => ({ ...COMMUNS[lang], ...surcharge })

/** Pays : la valeur envoyée reste en français (routage local / export côté serveur) */
export const optionsPays = (lang: Locale) => [
  { valeur: 'Côte d’Ivoire', label: 'Côte d’Ivoire' },
  ...paysExport.map((p) => ({ valeur: p.fr, label: p[lang] })),
  { valeur: 'Autre pays', label: lang === 'fr' ? 'Autre pays' : 'Other country' },
]
