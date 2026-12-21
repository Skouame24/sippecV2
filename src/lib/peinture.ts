import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { produits, type ProduitComplet } from '@/content/catalogue'
import { RAYONS_PEINTURE } from '@/content/vitrine'
import { ATTRIBUTS, NOM_ASPECT, NOM_LIEU, NOM_BASE, rendementDe, rendementEn, type Aspect, type Lieu } from '@/content/peintures'
import { tr, type Locale } from '@/i18n/config'
import { carte } from '@/lib/vues'
import { localiser } from '@/content/traductions'
import { cotesDe } from '@/content/cotes'
import { VISUELS_FINITION } from '@/content/finitions'

/** Carte d'une peinture, prête pour un composant client (données simples, déjà traduites) */
export type CartePeinture = {
  slug: string
  nom: string
  resume: string
  image?: string
  /** Packshot pleine définition, détouré quand il existe (vitrine, focus) */
  pot?: string
  href: string
  fiche?: string
  rayon: string
  aspect?: Aspect
  lieux: Lieu[]
  etiquettes: string[]
  rendement?: string
}

/** Versions détourées (fond transparent) des packshots livrés sur fond blanc */
const DETOURES: Record<string, string> = {
  '/produits/royal-vinylique-mat.webp': '/produits/royal-vinylique-mat-detoure.webp',
  '/produits/royal-glycero-brillant.webp': '/produits/royal-glycero-brillant-detoure.webp',
}
const detoure = (src?: string) => (src && DETOURES[src]) || src

/** Pots recadrés au ras du produit (public/media/peinture/pots), pour qu'ils aient tous la même taille en vitrine */
export const potRecadre = (slug: string) => {
  const src = `/media/peinture/pots/${slug}.webp`
  return existsSync(join(process.cwd(), 'public', src)) ? src : undefined
}

const rayonDe = (p: ProduitComplet) =>
  RAYONS_PEINTURE.find(
    (r) => (r.familles.includes(p.famille) && !r.produitsExclus.includes(p.slug)) || r.produitsComplementaires.includes(p.slug),
  )?.id ?? 'divers'

export function cartePeinture(p: ProduitComplet, lang: Locale): CartePeinture {
  const c = carte(p, lang)
  const a = ATTRIBUTS[p.slug] ?? {}
  const r = rendementDe(p.caracteristiques, p.infos.rendement)
  const etiquettes = [
    a.aspect && tr(NOM_ASPECT[a.aspect], lang),
    a.lieux?.length === 2 ? (lang === 'en' ? 'Interior and exterior' : 'Intérieur et extérieur') : a.lieux?.[0] && tr(NOM_LIEU[a.lieux[0]], lang),
    a.base && tr(NOM_BASE[a.base], lang),
  ].filter((e): e is string => Boolean(e))
  return {
    slug: p.slug,
    nom: c.nom,
    resume: c.resume,
    image: c.image,
    pot: potRecadre(p.slug) ?? detoure(p.packshot ?? p.images[0]) ?? c.image,
    href: c.href,
    fiche: c.fiche,
    rayon: rayonDe(p),
    aspect: a.aspect,
    lieux: a.lieux ?? [],
    etiquettes,
    rendement: r && (lang === 'en' ? rendementEn(r) : r),
  }
}

const parSlug = new Map(produits.map((p) => [p.slug, p]))

export const cartesPeinture = (lang: Locale) => produits.filter((p) => p.univers === 'peinture').map((p) => cartePeinture(p, lang))

export const cartesDe = (slugs: string[], lang: Locale) =>
  slugs
    .map((s) => parSlug.get(s))
    .filter((p): p is ProduitComplet => Boolean(p))
    .map((p) => cartePeinture(p, lang))

/** Rayons du livret peinture avec leur nombre de produits (menu de l'en-tête) */
export const rayonsPeinture = () =>
  RAYONS_PEINTURE.map((r) => ({ id: r.id, nom: r.nom, n: produits.filter((p) => p.univers === 'peinture' && rayonDe(p) === r.id).length }))

/* ── Tubes et cuves : mêmes cartes, autres étiquettes ─────────────────────────────── */

/** Identifiant de rayon tiré du nom de famille (« Adduction d'eau » → adduction-d-eau) */
export const idFamille = (f: string) =>
  f
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function carteTube(p: ProduitComplet, lang: Locale): CartePeinture {
  const c = carte(p, lang)
  const l = localiser(p, lang)
  const matiere = l.caracteristiques?.find(([k]) => /^(Matière|Material)$/.test(k))?.[1]
  const cote = cotesDe(p, lang, l.caracteristiques)[0]
  const etiquettes = [matiere?.split(/[,(]/)[0].trim(), ...(p.normes ?? []).slice(0, 1)].filter((e): e is string => Boolean(e))
  return {
    slug: p.slug,
    nom: c.nom,
    resume: c.resume,
    image: c.image,
    pot: p.packshot ?? p.images[0] ?? c.image,
    href: c.href,
    fiche: c.fiche,
    rayon: idFamille(p.famille),
    lieux: [],
    etiquettes,
    rendement: cote ? `${cote[0]} · ${cote[1]}` : undefined,
  }
}

export const cartesTubes = (lang: Locale) => produits.filter((p) => p.univers === 'plasturgie').map((p) => carteTube(p, lang))

export const cartesTubesDe = (slugs: string[], lang: Locale) =>
  slugs
    .map((s) => parSlug.get(s))
    .filter((p): p is ProduitComplet => Boolean(p))
    .map((p) => carteTube(p, lang))

/* ── Finition : mêmes cartes, visuels de la brochure (sacs) et plaques dessinées ─────── */

export function carteFinition(p: ProduitComplet, lang: Locale): CartePeinture {
  const c = carteTube(p, lang)
  const l = localiser(p, lang)
  const visuel = VISUELS_FINITION[p.slug]
  const classe = l.caracteristiques?.find(([k]) => /^(Classe|Class)$/.test(k))?.[1]?.split(/[,(]/)[0].trim()
  const cote = cotesDe(p, lang, l.caracteristiques)[0]
  /* « 1 200 × 2 400 » + « mm, bord aminci » se lisent d'un trait ; « C1 » + « classe » gardent le point médian */
  const rendement = cote && (/^(mm|cm|m)\b/.test(cote[1]) ? `${cote[0]} ${cote[1]}` : `${cote[0]} · ${cote[1]}`)
  return {
    ...c,
    image: visuel ?? c.image,
    pot: visuel ?? c.pot,
    etiquettes: [classe && !rendement?.includes(classe) ? classe : undefined, ...(p.normes ?? []).slice(0, 1)].filter((e): e is string => Boolean(e)),
    rendement,
  }
}

export const cartesFinition = (lang: Locale) => produits.filter((p) => p.univers === 'finition').map((p) => carteFinition(p, lang))

/** Cartes d'un ouvrage : les produits finition et, pour la peinture de finition, ceux du métier peinture */
export const cartesChantierDe = (slugs: string[], lang: Locale) =>
  slugs
    .map((s) => parSlug.get(s))
    .filter((p): p is ProduitComplet => Boolean(p))
    .map((p) => (p.univers === 'peinture' ? cartePeinture(p, lang) : carteFinition(p, lang)))

/** La carte d'un produit, quel que soit son métier (catalogue général) */
export const carteProduit = (p: ProduitComplet, lang: Locale): CartePeinture =>
  p.univers === 'peinture' ? cartePeinture(p, lang) : p.univers === 'finition' ? carteFinition(p, lang) : carteTube(p, lang)
