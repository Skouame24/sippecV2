import type { MetadataRoute } from 'next'
import { univers, produits } from '@/content/catalogue'
import { destinations } from '@/content/solutions'
import { actualites } from '@/content/actualites'

/*
  Plan du site, dans les deux langues : chaque adresse annonce sa version FR et EN.
  Le domaine est celui des métadonnées du site (layout). L'Espace SIPPEC n'y figure pas : il n'est pas indexé.
*/
const SITE = 'https://www.sippec.ci'

const PAGES = [
  '',
  '/groupe',
  '/produits',
  '/trouver',
  '/calculette',
  '/simulateur',
  '/garanties',
  '/mentions-legales',
  '/confidentialite',
  '/documents',
  '/academie',
  '/actualites',
  '/carrieres',
  '/contact',
  '/devis',
  ...univers.map((u) => `/metiers/${u.id}`),
  ...destinations.map((d) => `/solutions/${d.id}`),
  ...produits.map((p) => `/produits/${p.slug}`),
  ...actualites.map((a) => `/actualites/${a.slug}`),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) =>
    (['fr', 'en'] as const).map((lang) => ({
      url: `${SITE}/${lang}${p}`,
      changeFrequency: p.startsWith('/actualites') ? ('weekly' as const) : ('monthly' as const),
      priority: p === '' ? 1 : p.split('/').length > 2 ? 0.6 : 0.8,
      alternates: { languages: { fr: `${SITE}/fr${p}`, en: `${SITE}/en${p}` } },
    })),
  )
}
