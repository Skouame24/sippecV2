import 'server-only'
/*
  Registre des demandes reçues par le site : devis, réclamations, candidatures, inscriptions
  à l'Académie, messages de contact, newsletter. C'est la « liste de clients à jour » et le suivi
  des réclamations demandés par SIPPEC (questionnaire, critères de réussite).

  Proposition : un fichier JSON sur le serveur (.data/registre.json) et les pièces jointes à côté.
  En production : la base du CMS (Payload), puis le CRM en phase 2. L'envoi d'un e-mail
  à info@sippec.com (et au service concerné) se branche dans `enregistrer`.
*/
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { tmpdir } from 'node:os'
import { randomUUID } from 'node:crypto'

export type TypeDemande = 'devis' | 'reclamation' | 'candidature' | 'academie' | 'contact' | 'newsletter'
export type Statut = 'nouveau' | 'en-cours' | 'traite'

export type Demande = {
  id: string
  reference: string
  type: TypeDemande
  date: string
  statut: Statut
  lang: 'fr' | 'en'
  /** Service qui traite : local (Côte d'Ivoire) ou export */
  marche?: 'local' | 'export'
  nom?: string
  entreprise?: string
  email?: string
  telephone?: string
  pays?: string
  ville?: string
  profil?: string
  objet?: string
  message?: string
  /** Champs propres au formulaire (numéro de lot, produit, poste…) */
  champs: Record<string, string>
  fichiers: { nom: string; octets: number; chemin: string }[]
  notes: { date: string; texte: string }[]
}

// Sur Vercel, le disque est en lecture seule : le registre va dans le dossier temporaire (démonstration seulement, effacé aux redémarrages)
const DOSSIER = process.env.VERCEL ? path.join(tmpdir(), 'sippec-data') : path.join(process.cwd(), '.data')
const FICHIER = path.join(DOSSIER, 'registre.json')
const PIECES = path.join(DOSSIER, 'pieces')

const PREFIXE: Record<TypeDemande, string> = {
  devis: 'D',
  reclamation: 'R',
  candidature: 'C',
  academie: 'A',
  contact: 'M',
  newsletter: 'N',
}

// Les écritures passent l'une après l'autre
let file: Promise<unknown> = Promise.resolve()
const enSerie = <T,>(f: () => Promise<T>) => {
  const p = file.then(f, f)
  file = p.catch(() => undefined)
  return p
}

export async function lireRegistre(): Promise<Demande[]> {
  try {
    return JSON.parse(await fs.readFile(FICHIER, 'utf8')) as Demande[]
  } catch {
    return []
  }
}

async function ecrire(liste: Demande[]) {
  await fs.mkdir(DOSSIER, { recursive: true })
  const tmp = FICHIER + '.tmp'
  await fs.writeFile(tmp, JSON.stringify(liste, null, 1), 'utf8')
  await fs.rename(tmp, FICHIER)
}

const nettoyerNom = (n: string) => n.normalize('NFD').replace(/[^\w.\-]+/g, '_').slice(-80) || 'piece'

export async function enregistrer(
  d: Omit<Demande, 'id' | 'reference' | 'date' | 'statut' | 'fichiers' | 'notes'>,
  pieces: File[] = [],
): Promise<Demande> {
  const id = randomUUID()
  const date = new Date()
  const reference = `${PREFIXE[d.type]}-${date.toISOString().slice(2, 10).replace(/-/g, '')}-${id.slice(0, 4).toUpperCase()}`
  const fichiers: Demande['fichiers'] = []
  if (pieces.length) {
    const dossier = path.join(PIECES, id)
    await fs.mkdir(dossier, { recursive: true })
    for (const f of pieces) {
      const nom = nettoyerNom(f.name)
      await fs.writeFile(path.join(dossier, nom), Buffer.from(await f.arrayBuffer()))
      fichiers.push({ nom: f.name.slice(0, 120), octets: f.size, chemin: `${id}/${nom}` })
    }
  }
  const demande: Demande = { ...d, id, reference, date: date.toISOString(), statut: 'nouveau', fichiers, notes: [] }
  await enSerie(async () => {
    const liste = await lireRegistre()
    liste.unshift(demande)
    await ecrire(liste)
  })
  // À brancher : e-mail à info@sippec.com avec copie au service concerné (local ou export), accusé de réception au demandeur.
  return demande
}

export async function mettreAJour(id: string, maj: { statut?: Statut; note?: string }) {
  return enSerie(async () => {
    const liste = await lireRegistre()
    const d = liste.find((x) => x.id === id)
    if (!d) return null
    if (maj.statut) d.statut = maj.statut
    if (maj.note?.trim()) d.notes.push({ date: new Date().toISOString(), texte: maj.note.trim().slice(0, 2000) })
    await ecrire(liste)
    return d
  })
}

export async function lirePiece(chemin: string) {
  const complet = path.join(PIECES, chemin)
  if (!complet.startsWith(PIECES + path.sep)) return null
  try {
    return await fs.readFile(complet)
  } catch {
    return null
  }
}

/** Fiches clients : une par e-mail (ou téléphone), avec le nombre de demandes et la dernière date */
export function clients(liste: Demande[]) {
  const map = new Map<
    string,
    { cle: string; nom?: string; entreprise?: string; email?: string; telephone?: string; pays?: string; ville?: string; marche?: string; demandes: number; types: Set<TypeDemande>; derniere: string; premiere: string }
  >()
  for (const d of liste) {
    if (d.type === 'candidature') continue
    const cle = (d.email || d.telephone || '').toLowerCase().replace(/\s/g, '')
    if (!cle) continue
    const c = map.get(cle)
    if (!c) {
      map.set(cle, {
        cle,
        nom: d.nom,
        entreprise: d.entreprise,
        email: d.email,
        telephone: d.telephone,
        pays: d.pays,
        ville: d.ville,
        marche: d.marche,
        demandes: 1,
        types: new Set([d.type]),
        derniere: d.date,
        premiere: d.date,
      })
    } else {
      c.demandes++
      c.types.add(d.type)
      if (d.date > c.derniere) c.derniere = d.date
      if (d.date < c.premiere) c.premiere = d.date
      c.nom ||= d.nom
      c.entreprise ||= d.entreprise
      c.telephone ||= d.telephone
      c.email ||= d.email
      c.pays ||= d.pays
      c.ville ||= d.ville
    }
  }
  return [...map.values()].sort((a, b) => b.derniere.localeCompare(a.derniere))
}

export type Filtres = { type?: string; marche?: string; statut?: string; q?: string }

/** Filtre la liste des demandes (type, service local ou export, statut, recherche libre) */
export function filtrerDemandes(liste: Demande[], f: Filtres) {
  const q = f.q?.trim().toLowerCase()
  return liste.filter(
    (d) =>
      (!f.type || d.type === f.type) &&
      (!f.marche || d.marche === f.marche) &&
      (!f.statut || d.statut === f.statut) &&
      (!q ||
        [d.reference, d.nom, d.entreprise, d.email, d.telephone, d.pays, d.ville, d.objet, d.message, ...Object.values(d.champs)]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)),
  )
}

export const LIBELLES_TYPE: Record<TypeDemande, string> = {
  devis: 'Devis',
  reclamation: 'Réclamation',
  candidature: 'Candidature',
  academie: 'Académie',
  contact: 'Contact',
  newsletter: 'Lettre d’information',
}

export const LIBELLES_STATUT: Record<Statut, string> = { nouveau: 'Nouveau', 'en-cours': 'En cours', traite: 'Traité' }

/** Délai de réponse promis, en heures : 72 h ouvrées pour une réclamation, 24 h sinon */
export const delaiPromis = (t: TypeDemande) => (t === 'reclamation' ? 72 : 24)
