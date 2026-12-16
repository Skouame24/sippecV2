/*
  Catalogue en anglais : traductions par produit (voir traductions.ts pour la logique de repli).
  Les parties n'importent que le type depuis traductions.ts : pas de dépendance circulaire à l'exécution.
*/
import type { TraductionProduit } from './traductions'
import { PARTIE1 } from './en/partie1'
import { PARTIE2 } from './en/partie2'

export const EN: Record<string, TraductionProduit> = { ...PARTIE1, ...PARTIE2 }
