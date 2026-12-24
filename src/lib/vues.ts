/*
  Données prêtes à afficher, construites côté serveur à partir des contenus,
  et partagées par l'accueil, les pages Solutions et « Je choisis mon produit ».
*/
import { produits, univers, imageProduit, mini, urlFiche, type ProduitComplet, type UniversId } from '@/content/catalogue'
import { solutions, destinations, produitsDeCategorie, type Destination } from '@/content/solutions'
import { localiser } from '@/content/traductions'
import { COTES, cotesDe } from '@/content/cotes'
import type { ArticleSpecimen } from '@/components/da/Specimen'
import { chemin, tr, type Locale } from '@/i18n/config'
import type { TuileSolution } from '@/components/site/SolutionsCanvas'
import type { DestinationTrouver, CarteTrouver } from '@/components/site/Trouver'

const parSlug = new Map(produits.map((p) => [p.slug, p]))
export const produit = (slug: string) => parSlug.get(slug)

export const IMAGE_DESTINATION: Record<Destination, string> = {
  interieur: '/media/pages/accueil/solutions/peinture/revetement-top-coat.webp',
  exterieur: '/media/pages/accueil/solutions/peinture/revetement-facade.webp',
}

export const TEXTE_DESTINATION: Record<Destination, { fr: string; en: string }> = {
  interieur: { fr: 'Murs, plafonds, plomberie, électricité, carrelage.', en: 'Walls, ceilings, plumbing, wiring, tiling.' },
  exterieur: { fr: 'Façades, réseaux enterrés, forage, étanchéité, boiseries.', en: 'Façades, buried networks, boreholes, waterproofing, woodwork.' },
}

/** Carte produit légère pour les listes côté client */
export function carte(p: ProduitComplet, lang: Locale): CarteTrouver {
  const l = localiser(p, lang)
  return {
    slug: p.slug,
    nom: l.nom,
    famille: l.famille,
    resume: l.resume,
    image: mini(imageProduit(p)),
    href: chemin(lang, `/produits/${p.slug}`),
    fiche: p.fiche.disponible ? urlFiche(p.slug) : undefined,
  }
}

const produitsDe = (slugs: string[]) => slugs.map((s) => parSlug.get(s)).filter((p): p is ProduitComplet => Boolean(p))

/** Logos des marques présentes dans une liste de produits (trois au plus) */
const logosDe = (liste: ProduitComplet[]) => [...new Set(liste.map((p) => p.logo).filter((l): l is string => Boolean(l)))].slice(0, 3)

/** Ancre d'une catégorie dans la page Solutions */
export const ancre = (u: UniversId, cat: string, sous?: string) => `${u}-${cat}${sous ? `-${sous}` : ''}`

export function tuilesSolutions(lang: Locale) {
  return destinations.map((d) => ({
    id: d.id,
    nom: tr(d.nom, lang),
    href: chemin(lang, `/solutions/${d.id}`),
    tuiles: univers.flatMap((u) =>
      solutions[u.id][d.id].map((c): TuileSolution => {
        const liste = produitsDe(produitsDeCategorie(c))
        return {
          cle: `${u.id}-${c.id}`,
          univers: u.id,
          nom: tr(c.nom, lang),
          texte: tr(c.texte, lang),
          href: chemin(lang, `/solutions/${d.id}#${ancre(u.id, c.id)}`),
          image: c.image,
          logos: logosDe(liste),
          sous: c.sous.map((s) => ({ nom: tr(s.nom, lang), href: chemin(lang, `/solutions/${d.id}#${ancre(u.id, c.id, s.id)}`) })),
          n: liste.length,
          produits: liste.slice(0, 4).map((p) => ({ nom: localiser(p, lang).nom, href: chemin(lang, `/produits/${p.slug}`), image: mini(imageProduit(p)) })),
        }
      }),
    ),
  }))
}

export function donneesTrouver(lang: Locale): DestinationTrouver[] {
  return destinations.map((d) => ({
    id: d.id,
    nom: tr(d.nom, lang),
    texte: TEXTE_DESTINATION[d.id][lang],
    image: IMAGE_DESTINATION[d.id],
    categories: univers.flatMap((u) =>
      solutions[u.id][d.id].map((c) => ({
        cle: `${u.id}-${c.id}`,
        univers: u.id,
        nom: tr(c.nom, lang),
        texte: tr(c.texte, lang),
        image: c.image,
        sous: c.sous.map((s) => ({ id: s.id, nom: tr(s.nom, lang), produits: produitsDe(s.produits).map((p) => carte(p, lang)) })),
      })),
    ),
  }))
}

export const TEXTES_TROUVER = {
  fr: {
    q1: 'Où se trouve votre chantier ?',
    q2: 'Sur quel ouvrage travaillez-vous ?',
    q3: 'Pour quel usage ?',
    resultat: 'Les produits SIPPEC qui conviennent',
    recommencer: 'Recommencer',
    retour: 'Retour',
    voir: 'Voir le produit',
    fiche: 'Fiche PDF',
    devis: 'Demander un devis',
    devisTexte: 'Quantités, conditionnements, livraison : le service commercial vous répond sous 24 heures ouvrées.',
    produits: 'produits',
    etape: 'Question {n} sur 3',
  },
  en: {
    q1: 'Where is your project?',
    q2: 'What are you working on?',
    q3: 'What is it for?',
    resultat: 'The SIPPEC products that fit',
    recommencer: 'Start again',
    retour: 'Back',
    voir: 'See the product',
    fiche: 'PDF data sheet',
    devis: 'Request a quote',
    devisTexte: 'Quantities, packaging, delivery: the sales team answers within 24 working hours.',
    produits: 'products',
    etape: 'Question {n} of 3',
  },
}

export const nomsMetiers = (lang: Locale) =>
  Object.fromEntries(univers.map((u) => [u.id, tr(u.nom, lang)])) as Record<UniversId, string>

/** Article de fiche cotée (spécimen + ligne d'index) : nom, famille et trois cotes réelles de la fiche */
export function articleSpecimen(p: ProduitComplet, lang: Locale): ArticleSpecimen {
  const l = localiser(p, lang)
  const cotes = cotesDe(p, lang, l.caracteristiques)
  return {
    nom: l.nom,
    famille: l.famille,
    href: chemin(lang, `/produits/${p.slug}`),
    image: imageProduit(p),
    valeur: cotes[0]?.[0],
    donnees: cotes,
  }
}

/** Produits d'un univers qui ont des cotes choisies, dans l'ordre de cotes.ts */
export const produitsCotes = (u: UniversId) =>
  Object.keys(COTES)
    .map((s) => parSlug.get(s))
    .filter((p): p is ProduitComplet => Boolean(p) && p!.univers === u)
