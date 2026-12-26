/*
  Recherche globale (loupe de l'en-tête, Ctrl+K ou touche /) : index des produits et des pages.
  Servi par /api/recherche et chargé à la première ouverture : il n'alourdit aucune page.
*/
import { produits, univers, imageProduit, mini } from '@/content/catalogue'
import { localiser } from '@/content/traductions'
import { chemin, tr, type Locale } from '@/i18n/config'

export type EntreeRecherche = {
  type: 'produit' | 'page'
  titre: string
  sous: string
  href: string
  image?: string
  univers?: string
  /** Texte où l'on cherche aussi : famille, résumé, marques, mots courants */
  mots: string
}

type Page = { href: string; titre: [string, string]; sous: [string, string]; mots: [string, string] }

/** Pages et outils, avec les mots que les visiteurs tapent pour les trouver */
const PAGES: Page[] = [
  { href: '/produits', titre: ['Catalogue', 'Catalogue'], sous: ['Tous les produits, avec filtres', 'All products, with filters'], mots: ['gamme references produits', 'range products'] },
  { href: '/trouver', titre: ['Je choisis mon produit', 'Find my product'], sous: ['Trois questions sur votre chantier', 'Three questions about your project'], mots: ['conseil choisir quel produit chantier', 'advice choose which product project'] },
  { href: '/devis', titre: ['Demander un devis', 'Request a quote'], sous: ['Prix et quantités sur devis', 'Prices and quantities on quote'], mots: ['prix tarif cotation commande devis', 'price pricing quote order'] },
  { href: '/documents', titre: ['Documents', 'Documents'], sous: ['Fiches techniques et certificats', 'Data sheets and certificates'], mots: ['fiche technique pdf certificat telecharger', 'data sheet pdf certificate download'] },
  { href: '/garanties', titre: ['Garanties et réclamations', 'Warranty and claims'], sous: ['Réponse sous 72 heures ouvrées', 'Answer within 72 working hours'], mots: ['reclamation garantie qualite plainte defaut probleme', 'claim complaint quality defect problem'] },
  { href: '/calculette', titre: ['Calculette peinture', 'Paint calculator'], sous: ['Quantités et seaux à prévoir', 'Quantities and buckets to plan'], mots: ['quantite litres seaux surface m2 combien', 'quantity litres buckets surface how much'] },
  { href: '/simulateur', titre: ['Simulateur de couleurs', 'Colour simulator'], sous: ['La teinte sur un mur ou une façade', 'The colour on a wall or a façade'], mots: ['teinte nuancier couleur pantone', 'colour color shade pantone'] },
  { href: '/solutions/interieur', titre: ['Solutions pour l’intérieur', 'Interior solutions'], sous: ['Les produits par étape du chantier', 'Products by project stage'], mots: ['interieur murs plafonds cloisons', 'interior walls ceilings partitions'] },
  { href: '/solutions/exterieur', titre: ['Solutions pour l’extérieur', 'Exterior solutions'], sous: ['Les produits par étape du chantier', 'Products by project stage'], mots: ['exterieur facade', 'exterior facade'] },
  { href: '/groupe', titre: ['Le groupe', 'About us'], sous: ['Le complexe de Yopougon', 'The Yopougon complex'], mots: ['sippec histoire complexe yopougon qualite certifications', 'history complex quality certifications'] },
  { href: '/ou-acheter', titre: ['Où acheter', 'Where to buy'], sous: ['Distributeurs, achat direct, export', 'Dealers, direct purchase, export'], mots: ['acheter point de vente magasin quincaillerie distributeur revendeur', 'buy shop store dealer outlet retailer'] },
  { href: '/contact', titre: ['Contact', 'Contact'], sous: ['Services, export, distributeurs', 'Teams, export, distributors'], mots: ['telephone adresse export distributeur commercial', 'phone address export distributor sales'] },
  { href: '/academie', titre: ['Académie', 'Academy'], sous: ['Formations des peintres et des plombiers', 'Training for painters and plumbers'], mots: ['formation inscription artisan', 'training registration craftsmen'] },
  { href: '/carrieres', titre: ['Carrières', 'Careers'], sous: ['Offres et candidature', 'Openings and applications'], mots: ['emploi recrutement candidature cv offre', 'job recruitment application cv'] },
]

export function indexRecherche(lang: Locale): EntreeRecherche[] {
  const i = lang === 'en' ? 1 : 0
  const nomUnivers = Object.fromEntries(univers.map((u) => [u.id, tr(u.nom, lang)]))

  const entreesProduits: EntreeRecherche[] = produits.map((p) => {
    const l = localiser(p, lang)
    return {
      type: 'produit',
      titre: l.nom,
      sous: l.famille,
      href: chemin(lang, `/produits/${p.slug}`),
      image: mini(imageProduit(p)),
      univers: p.univers,
      mots: `${nomUnivers[p.univers]} ${l.resume} ${p.nom} ${p.famille}`,
    }
  })

  const metiers: EntreeRecherche[] = univers.map((u) => ({
    type: 'page',
    titre: tr(u.nom, lang),
    sous: tr(u.sousTitre, lang),
    href: chemin(lang, `/metiers/${u.id}`),
    univers: u.id,
    mots: `${u.marques.join(' ')} ${tr(u.resume, lang)}`,
  }))

  const pages: EntreeRecherche[] = PAGES.map((p) => ({ type: 'page', titre: p.titre[i], sous: p.sous[i], href: chemin(lang, p.href), mots: p.mots[i] }))

  return [...entreesProduits, ...metiers, ...pages]
}
