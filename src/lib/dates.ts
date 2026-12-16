import type { Locale } from '@/i18n/config'

/** Date longue d'une actualité, ex. « 29 juillet 2024 » */
export const dateLongue = (a: { date?: string }, lang: Locale) =>
  a.date ? new Date(a.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : undefined
