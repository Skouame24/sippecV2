import { estConnecte } from '@/lib/espace'
import { lireRegistre, clients, filtrerDemandes, LIBELLES_TYPE, LIBELLES_STATUT, type Filtres } from '@/lib/registre'

// Cellule CSV : guillemets doublés, et neutralisation des formules (=, +, -, @) à l'ouverture dans un tableur
const cellule = (v: unknown) => {
  let s = v == null ? '' : String(v)
  // Un numéro (téléphone, quantité) reste tel quel ; tout autre début de formule est neutralisé
  if (/^[=@\t\r]/.test(s) || (/^[+\-]/.test(s) && !/^[+\-]?[\d\s().]+$/.test(s))) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}
const ligne = (vals: unknown[]) => vals.map(cellule).join(';')

export async function GET(req: Request) {
  if (!(await estConnecte())) return new Response('Accès réservé', { status: 401 })
  const p = new URL(req.url).searchParams
  const vue = p.get('vue') === 'clients' ? 'clients' : p.get('vue') === 'reclamations' ? 'reclamations' : 'demandes'
  const tout = await lireRegistre()
  let lignes: string[]

  if (vue === 'clients') {
    lignes = [
      ligne(['Nom', 'Entreprise', 'E-mail', 'Téléphone', 'Pays', 'Ville', 'Service', 'Demandes', 'Types', 'Première demande', 'Dernière demande']),
      ...clients(tout).map((c) =>
        ligne([c.nom, c.entreprise, c.email, c.telephone, c.pays, c.ville, c.marche === 'export' ? 'Export' : 'Côte d’Ivoire', c.demandes, [...c.types].map((t) => LIBELLES_TYPE[t]).join(', '), c.premiere, c.derniere]),
      ),
    ]
  } else {
    const f: Filtres = {
      type: vue === 'reclamations' ? 'reclamation' : p.get('type') || undefined,
      marche: p.get('marche') || undefined,
      statut: p.get('statut') || undefined,
      q: p.get('q') || undefined,
    }
    const liste = filtrerDemandes(tout, f)
    const cles = [...new Set(liste.flatMap((d) => Object.keys(d.champs)))]
    lignes = [
      ligne(['Référence', 'Date', 'Type', 'Statut', 'Service', 'Nom', 'Entreprise', 'E-mail', 'Téléphone', 'Pays', 'Ville', 'Profil', 'Objet', 'Message', ...cles, 'Pièces jointes', 'Notes']),
      ...liste.map((d) =>
        ligne([
          d.reference,
          d.date,
          LIBELLES_TYPE[d.type],
          LIBELLES_STATUT[d.statut],
          d.marche === 'export' ? 'Export' : 'Côte d’Ivoire',
          d.nom,
          d.entreprise,
          d.email,
          d.telephone,
          d.pays,
          d.ville,
          d.profil,
          d.objet,
          d.message,
          ...cles.map((k) => d.champs[k]),
          d.fichiers.map((x) => x.nom).join(', '),
          d.notes.map((n) => `${n.date} : ${n.texte}`).join(' | '),
        ]),
      ),
    ]
  }

  const date = new Date().toISOString().slice(0, 10)
  return new Response('﻿' + lignes.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="sippec-${vue}-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
