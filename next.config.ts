import type { NextConfig } from 'next'

// Adresses corrigées avant la mise en ligne (fautes reprises de l'ancien site) : les anciennes redirigent
const RENOMMES: [string, string][] = [
  ['mamorex', 'marmorex'],
  ['vernis-marin-concentree', 'vernis-marin-concentre'],
  ['royal-vinylique-veloutee', 'royal-vinylique-veloute'],
  ['email-laquee-brillant', 'email-laque-brillant'],
]

/* En-têtes de sécurité (audit du 25/12/2026). Pas de CSP stricte sur les scripts : elle
   demanderait des nonces sur toutes les pages ; on bloque l'essentiel (cadres, objets, formulaires externes). */
const SECURITE = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
]

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: SECURITE }]
  },
  async redirects() {
    return RENOMMES.flatMap(([ancien, nouveau]) => [
      { source: `/:lang(fr|en)/produits/${ancien}`, destination: `/:lang/produits/${nouveau}`, permanent: true },
      { source: `/fiches/${ancien}.pdf`, destination: `/fiches/${nouveau}.pdf`, permanent: true },
    ])
  },
  experimental: {
    // Changements de page en fondu (composant ViewTransition de React)
    viewTransition: true,
    serverActions: {
      // Devis : jusqu'à 3 pièces jointes de 4 Mo
      bodySizeLimit: '13mb',
    },
  },
}

export default nextConfig
