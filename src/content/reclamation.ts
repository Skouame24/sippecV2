/*
  Réclamations produit : listes partagées par le formulaire (pages Garanties et Contact)
  et par le parcours guidé de l'assistant. La valeur envoyée reste en français (registre).
*/
import type { T } from '@/i18n/config'

export const MOTIFS: ({ valeur: string } & T)[] = [
  { valeur: 'Aspect ou teinte', fr: 'Aspect ou teinte', en: 'Appearance or colour' },
  { valeur: 'Rendement', fr: 'Rendement', en: 'Coverage' },
  { valeur: 'Séchage', fr: 'Séchage', en: 'Drying' },
  { valeur: 'Adhérence ou tenue', fr: 'Adhérence ou tenue', en: 'Adhesion or durability' },
  { valeur: 'Casse ou fissure', fr: 'Casse ou fissure (tube, plaque)', en: 'Breakage or crack (pipe, board)' },
  { valeur: 'Étanchéité ou raccordement', fr: 'Étanchéité ou raccordement', en: 'Leak or jointing' },
  { valeur: 'Emballage abîmé', fr: 'Emballage abîmé', en: 'Damaged packaging' },
  { valeur: 'Autre', fr: 'Autre', en: 'Other' },
]

/** Message affiché une fois la réclamation enregistrée */
export const SUCCES_RECLAMATION: T = {
  fr: 'Votre réclamation est enregistrée. Le service qualité vous répond sous 72 heures ouvrées. Gardez le produit et votre preuve d’achat.',
  en: 'Your claim is recorded. The quality team will answer within 72 working hours. Keep the product and your proof of purchase.',
}
