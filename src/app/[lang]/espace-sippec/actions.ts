'use server'

import { refresh } from 'next/cache'
import { headers } from 'next/headers'
import { codeValide, connecter, deconnecter, estConnecte } from '@/lib/espace'
import { mettreAJour, type Statut } from '@/lib/registre'

export type EtatConnexion = { erreur?: string }

// Limite les essais de code : 8 par adresse et par tranche de 10 minutes
const essais = new Map<string, { n: number; depuis: number }>()
const FENETRE = 10 * 60_000

export async function connexion(_p: EtatConnexion, fd: FormData): Promise<EtatConnexion> {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  const maintenant = Date.now()
  const e = essais.get(ip)
  const recent = e && maintenant - e.depuis < FENETRE
  if (recent && e.n >= 8) return { erreur: 'Trop d’essais. Réessayez dans quelques minutes.' }
  if (!codeValide(String(fd.get('code') ?? ''))) {
    essais.set(ip, recent ? { n: e.n + 1, depuis: e.depuis } : { n: 1, depuis: maintenant })
    return { erreur: 'Code incorrect.' }
  }
  essais.delete(ip)
  await connecter()
  refresh()
  return {}
}

export async function deconnexion() {
  await deconnecter()
  refresh()
}

const STATUTS: Statut[] = ['nouveau', 'en-cours', 'traite']

/** Change le statut d'une demande et ajoute une note de suivi */
export async function suivre(fd: FormData) {
  if (!(await estConnecte())) return
  const id = String(fd.get('id') ?? '')
  const statut = String(fd.get('statut') ?? '') as Statut
  await mettreAJour(id, { statut: STATUTS.includes(statut) ? statut : undefined, note: String(fd.get('note') ?? '') })
  refresh()
}
