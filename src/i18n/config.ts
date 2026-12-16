export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l)

/** Texte bilingue pour les contenus (catalogue, entreprise) */
export type T = { fr: string; en: string }
export const tr = (t: T, l: Locale) => t[l]

export function chemin(l: Locale, p = '') {
  return `/${l}${p}`
}
