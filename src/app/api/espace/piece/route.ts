import path from 'node:path'
import { estConnecte } from '@/lib/espace'
import { lirePiece } from '@/lib/registre'

const TYPES: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
}

/** Pièce jointe d'une demande, réservée à l'espace SIPPEC, toujours en téléchargement */
export async function GET(req: Request) {
  if (!(await estConnecte())) return new Response('Accès réservé', { status: 401 })
  const c = new URL(req.url).searchParams.get('c') ?? ''
  const contenu = c ? await lirePiece(c) : null
  if (!contenu) return new Response('Introuvable', { status: 404 })
  const nom = path.basename(c)
  return new Response(new Uint8Array(contenu), {
    headers: {
      'Content-Type': TYPES[path.extname(nom).toLowerCase()] ?? 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${nom.replace(/"/g, '')}"`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store',
    },
  })
}
