import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/fr/espace-sippec', '/en/espace-sippec', '/api/'] },
    sitemap: 'https://www.sippec.ci/sitemap.xml',
  }
}
