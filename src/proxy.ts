import { NextResponse, type NextRequest } from 'next/server'
import { locales, defaultLocale } from '@/i18n/config'

function langueDuNavigateur(req: NextRequest) {
  const accept = req.headers.get('accept-language') ?? ''
  const premiere = accept.split(',')[0]?.trim().slice(0, 2).toLowerCase()
  return premiere === 'en' ? 'en' : defaultLocale
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const aLangue = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))
  if (aLangue) return

  req.nextUrl.pathname = `/${langueDuNavigateur(req)}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(req.nextUrl)
}

export const config = {
  // Ni les fichiers internes, ni les routes d'API, ni les fichiers statiques (PDF, images, favicon)
  matcher: ['/((?!_next|api/|.*\\..*).*)'],
}
