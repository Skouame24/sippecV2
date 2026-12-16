import type { Locale } from './config'
import fr from '@/dictionaries/fr.json'

const dictionaries = {
  fr: () => import('@/dictionaries/fr.json').then((m) => m.default),
  en: () => import('@/dictionaries/en.json').then((m) => m.default),
}

export type Dict = typeof fr

export const getDictionary = async (l: Locale): Promise<Dict> => dictionaries[l]()
