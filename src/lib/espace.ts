import 'server-only'
/*
  Accès à l'espace SIPPEC (suivi des demandes, clients, réclamations).
  Le code se règle par la variable d'environnement ESPACE_SIPPEC_CODE.
  Sans elle, un code de démonstration est actif : à remplacer avant toute mise en ligne (A-CONFIRMER.md).
  En production : comptes nominatifs du CMS (Payload), puis du CRM en phase 2.
*/
import { cookies, headers } from 'next/headers'
import { createHash, timingSafeEqual } from 'node:crypto'

export const COOKIE = 'espace-sippec'
const CODE_DEMO = 'sippec-demo-2026'

export const modeDemo = () => !process.env.ESPACE_SIPPEC_CODE
const code = () => process.env.ESPACE_SIPPEC_CODE || CODE_DEMO
const jeton = (c: string) => createHash('sha256').update(`espace-sippec:${c}`).digest('hex')

const egal = (a: string, b: string) => {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

export const codeValide = (saisi: string) => egal(jeton(saisi), jeton(code()))

export async function connecter() {
  const h = await headers()
  const https = h.get('x-forwarded-proto') === 'https'
  ;(await cookies()).set(COOKIE, jeton(code()), { httpOnly: true, sameSite: 'lax', secure: https, path: '/', maxAge: 60 * 60 * 8 })
}

export async function deconnecter() {
  ;(await cookies()).delete(COOKIE)
}

export async function estConnecte() {
  const v = (await cookies()).get(COOKIE)?.value
  return Boolean(v && egal(v, jeton(code())))
}
