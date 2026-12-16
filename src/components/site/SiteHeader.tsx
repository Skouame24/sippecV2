import { univers, produits, imageProduit, mini, type UniversId } from '@/content/catalogue'
import { solutions, destinations, produitsDeCategorie } from '@/content/solutions'
import { services } from '@/content/site'
import { contact } from '@/content/entreprise'
import { chemin, tr, type Locale } from '@/i18n/config'
import { localiser } from '@/content/traductions'
import type { Dict } from '@/i18n/dictionaries'
import NavPrincipale, { type MenuMetier, type MenuSolutions, type LienService, type TextesNav } from './NavPrincipale'

/** Produit mis en avant dans le méga-menu de chaque métier */
const VEDETTE: Record<UniversId, string> = {
  plasturgie: 'pvc-u-pression',
  peinture: 'royal-vinylique-mat',
  finition: 'plakivoire-standard',
}

const TEXTES: Record<Locale, TextesNav> = {
  fr: {
    groupe: 'Le groupe',
    commercial: 'Service commercial et export',
    carrieres: 'Carrières',
    actualites: 'Actualités',
    documents: 'Documents',
    contact: 'Contact',
    solutions: 'Solutions',
    services: 'Services',
    interieur: 'Pour l’intérieur',
    exterieur: 'Pour l’extérieur',
    toutLeMetier: 'Tout le métier',
    produits: 'produits',
    nouveau: 'Nouveau',
    outils: 'Outils du métier',
    trouver: 'Je choisis mon produit',
    trouverTexte: 'Quatre questions, la bonne référence.',
    rechercher: 'Rechercher',
    placeholder: 'Tube PEHD, Royal, Starcol…',
    fermer: 'Fermer',
    menu: 'Menu',
    devis: 'Demander un devis',
    vedette: 'À la une',
    accueil: 'SIPPEC, accueil',
    principale: 'Navigation principale',
    suivre: 'Suivez-nous',
    appeler: 'Service commercial',
  },
  en: {
    groupe: 'About us',
    commercial: 'Sales and export',
    carrieres: 'Careers',
    actualites: 'News',
    documents: 'Documents',
    contact: 'Contact',
    solutions: 'Solutions',
    services: 'Services',
    interieur: 'Interior',
    exterieur: 'Exterior',
    toutLeMetier: 'The whole range',
    produits: 'products',
    nouveau: 'New',
    outils: 'Tools',
    trouver: 'Find my product',
    trouverTexte: 'Four questions, the right product.',
    rechercher: 'Search',
    placeholder: 'HDPE pipe, Royal, Starcol…',
    fermer: 'Close',
    menu: 'Menu',
    devis: 'Request a quote',
    vedette: 'Featured',
    accueil: 'SIPPEC, home',
    principale: 'Main navigation',
    suivre: 'Follow us',
    appeler: 'Sales team',
  },
}

export default function SiteHeader({ lang, d }: { lang: Locale; d: Dict }) {
  const metiers: MenuMetier[] = univers.map((u) => {
    const v = produits.find((p) => p.slug === VEDETTE[u.id])
    const lv = v && localiser(v, lang)
    const cat = (dest: 'interieur' | 'exterieur') =>
      solutions[u.id][dest].map((c) => ({
        nom: tr(c.nom, lang),
        href: chemin(lang, `/solutions/${dest}#${u.id}-${c.id}`),
        n: produitsDeCategorie(c).length,
        sous: c.sous.map((s) => ({ nom: tr(s.nom, lang), href: chemin(lang, `/solutions/${dest}#${u.id}-${c.id}-${s.id}`) })),
      }))
    return {
      id: u.id,
      nom: tr(u.nom, lang),
      resume: tr(u.resume, lang),
      nouveau: Boolean(u.nouveau),
      href: chemin(lang, `/metiers/${u.id}`),
      total: produits.filter((p) => p.univers === u.id).length,
      interieur: cat('interieur'),
      exterieur: cat('exterieur'),
      vedette: v && lv ? { nom: lv.nom, famille: lv.famille, href: chemin(lang, `/produits/${v.slug}`), image: mini(imageProduit(v)) } : undefined,
      outils: services
        .filter((s) => s.univers?.includes(u.id) || s.id === 'documents' || s.id === 'trouver')
        .map((s) => ({ id: s.id, nom: tr(s.nom, lang), texte: tr(s.texte, lang), href: chemin(lang, s.href) })),
    }
  })

  const menuSolutions: MenuSolutions = destinations.map((dest) => ({
    id: dest.id,
    nom: tr(dest.titre, lang),
    href: chemin(lang, `/solutions/${dest.id}`),
    image: dest.id === 'interieur' ? '/media/pages/accueil/solutions/peinture/revetement-top-coat.webp' : '/media/pages/accueil/solutions/peinture/revetement-facade.webp',
    groupes: univers.map((u) => ({
      nom: tr(u.nom, lang),
      liens: solutions[u.id][dest.id].map((c) => ({ nom: tr(c.nom, lang), href: chemin(lang, `/solutions/${dest.id}#${u.id}-${c.id}`) })),
    })),
  }))

  const liensServices: LienService[] = services.map((s) => ({ id: s.id, nom: tr(s.nom, lang), texte: tr(s.texte, lang), href: chemin(lang, s.href) }))

  return (
    <NavPrincipale
      lang={lang}
      t={TEXTES[lang]}
      metiers={metiers}
      solutions={menuSolutions}
      services={liensServices}
      telephone={contact.commercial}
      reseaux={contact.reseaux}
      langue={{ court: d.nav.autreLangueCourt, label: d.nav.autreLangueLabel }}
      liens={{
        accueil: chemin(lang),
        groupe: chemin(lang, '/groupe'),
        commercial: chemin(lang, '/contact#export'),
        carrieres: chemin(lang, '/carrieres'),
        actualites: chemin(lang, '/actualites'),
        documents: chemin(lang, '/documents'),
        contact: chemin(lang, '/contact'),
        devis: chemin(lang, '/devis'),
        produits: chemin(lang, '/produits'),
        trouver: chemin(lang, '/trouver'),
      }}
    />
  )
}
