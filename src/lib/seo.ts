import type { Metadata } from 'next'
import { chemin, type Locale } from '@/i18n/config'
import { contact } from '@/content/entreprise'

/** Adresse du site en ligne (la même que metadataBase du layout) */
export const SITE = 'https://www.sippec.ci'

/**
  Adresse canonique d'une page et ses deux versions de langue (audit du 25/12/2026).
  `chemin` est l'adresse sans la langue : '' pour l'accueil, '/devis', `/produits/${slug}`…
*/
export function canon(lang: Locale, page: string): Pick<Metadata, 'alternates'> {
  return {
    alternates: {
      canonical: chemin(lang, page),
      languages: { fr: chemin('fr', page), en: chemin('en', page), 'x-default': chemin('fr', page) },
    },
  }
}

/** Données structurées de l'entreprise (schema.org Organization), sur toutes les pages */
export function jsonOrganisation(lang: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SIPPEC',
    url: `${SITE}${chemin(lang)}`,
    logo: `${SITE}/marque/logo-sippec.svg`,
    email: contact.email,
    telephone: contact.standard,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.adresse[0],
      postOfficeBoxNumber: contact.adresse[1],
      addressLocality: 'Abidjan',
      addressCountry: 'CI',
    },
    sameAs: contact.reseaux.map((r) => r.url),
  }
}

/** Fil d'Ariane (schema.org BreadcrumbList) : [nom, chemin sans la langue] */
export function jsonFil(lang: Locale, etapes: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: etapes.map(([name, page], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${chemin(lang, page)}` })),
  }
}

/** Balise <script> JSON-LD : le texte est échappé pour ne jamais fermer la balise */
export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
