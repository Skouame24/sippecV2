import { univers, famillesDunUnivers, produitsDunUnivers } from '@/content/catalogue'
import { rayonsPeinture, idFamille } from '@/lib/peinture'
import { services } from '@/content/site'
import { LIBELLE, ACCROCHE, VISUEL, TEINTE } from '@/content/vitrine'
import { FAMILLES } from '@/content/traductions'
import { chemin, tr, type Locale } from '@/i18n/config'
import type { Dict } from '@/i18n/dictionaries'
import NavVitrine, { type UniversNav, type LienNav } from '@/components/vitrine/NavVitrine'

/** En-tête : trois univers, le groupe, les services, le contact (refonte du 19/12/2026) */
const TEXTES = {
  fr: {
    groupe: 'Le groupe',
    services: 'Services',
    contact: 'Contact',
    devis: 'Demander un devis',
    menu: 'Menu',
    fermer: 'Fermer le menu',
    accueil: 'SIPPEC, accueil',
    accueilNav: 'Accueil',
    reclamation: 'Réclamation',
    reclamationTexte: 'Un problème avec un produit : réponse sous 72 h ouvrées',
    principale: 'Navigation principale',
    servicesIntro: 'Choisir, calculer, se former : nos outils vous accompagnent du devis au chantier.',
    tout: 'Toute la gamme',
    sousMenu: 'Afficher le menu',
    voir: 'Voir les {n} produits',
    actualites: 'Actualités',
    actualitesTexte: 'Salons, nouveautés et vie de l’entreprise.',
    carrieres: 'Carrières',
    carrieresTexte: 'Nos offres d’emploi et la candidature spontanée.',
  },
  en: {
    groupe: 'About us',
    services: 'Services',
    contact: 'Contact',
    devis: 'Request a quote',
    menu: 'Menu',
    fermer: 'Close the menu',
    accueil: 'SIPPEC, home',
    accueilNav: 'Home',
    reclamation: 'Claims',
    reclamationTexte: 'A problem with a product: answer within 72 working hours',
    principale: 'Main navigation',
    servicesIntro: 'Choose, calculate, get trained: our tools support you from quote to job site.',
    tout: 'The whole range',
    sousMenu: 'Show the menu for',
    voir: 'See the {n} products',
    actualites: 'News',
    actualitesTexte: 'Trade fairs, new products and company life.',
    carrieres: 'Careers',
    carrieresTexte: 'Our job offers and open applications.',
  },
}

export default function SiteHeader({ lang, d }: { lang: Locale; d: Dict }) {
  const t = TEXTES[lang]
  const nomFamille = (f: string) => (lang === 'en' ? (FAMILLES[f] ?? f) : f)

  const menuUnivers: UniversNav[] = univers.map((u) => ({
    id: u.id,
    libelle: tr(LIBELLE[u.id], lang),
    accroche: tr(ACCROCHE[u.id], lang),
    href: chemin(lang, `/metiers/${u.id}`),
    voir: t.voir.replace('{n}', String(produitsDunUnivers(u.id).length)),
    image: VISUEL[u.id],
    couleur: TEINTE[u.id],
    // Chaque famille ouvre la gamme de la page métier déjà filtrée (peinture : les rayons du livret)
    familles:
      u.id === 'peinture'
        ? rayonsPeinture().map((r) => ({ nom: tr(r.nom, lang), href: chemin(lang, `/metiers/peinture#rayon-${r.id}`), n: r.n }))
        : famillesDunUnivers(u.id).map(([f, liste]) => ({
            nom: nomFamille(f),
            href: chemin(lang, `/metiers/${u.id}#rayon-${idFamille(f)}`),
            n: liste.length,
          })),
  }))

  const liensServices: LienNav[] = [
    ...services.map((s) => ({ nom: tr(s.nom, lang), texte: tr(s.texte, lang), href: chemin(lang, s.href) })),
    { nom: t.actualites, texte: t.actualitesTexte, href: chemin(lang, '/actualites') },
    { nom: t.carrieres, texte: t.carrieresTexte, href: chemin(lang, '/carrieres') },
  ]

  return (
    <NavVitrine
      lang={lang}
      univers={menuUnivers}
      services={liensServices}
      textes={t}
      langue={{ court: d.nav.autreLangueCourt, label: d.nav.autreLangueLabel }}
      liens={{
        accueil: chemin(lang),
        groupe: chemin(lang, '/groupe'),
        contact: chemin(lang, '/contact'),
        devis: chemin(lang, '/devis'),
        produits: chemin(lang, '/produits'),
        reclamation: chemin(lang, '/contact#reclamation'),
      }}
    />
  )
}
