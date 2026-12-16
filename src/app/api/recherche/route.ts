import { indexRecherche } from '@/lib/recherche'
import { hasLocale } from '@/i18n/config'

/** Index de la recherche globale, par langue : /api/recherche?lang=fr */
export async function GET(req: Request) {
  const l = new URL(req.url).searchParams.get('lang') ?? ''
  return Response.json(indexRecherche(hasLocale(l) ? l : 'fr'), {
    headers: { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' },
  })
}
