import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Devis : jusqu'à 3 pièces jointes de 4 Mo
      bodySizeLimit: '13mb',
    },
  },
}

export default nextConfig
