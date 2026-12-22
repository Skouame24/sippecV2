import type { NextConfig } from 'next'

// Adresses corrigées avant la mise en ligne (fautes reprises de l'ancien site) : les anciennes redirigent
const RENOMMES: [string, string][] = [
  ['mamorex', 'marmorex'],
  ['vernis-marin-concentree', 'vernis-marin-concentre'],
  ['royal-vinylique-veloutee', 'royal-vinylique-veloute'],
  ['email-laquee-brillant', 'email-laque-brillant'],
]

const nextConfig: NextConfig = {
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
