import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin } from '@/i18n/config'
import { estConnecte } from '@/lib/espace'
import {
  lireRegistre,
  clients,
  filtrerDemandes,
  delaiPromis,
  LIBELLES_TYPE,
  LIBELLES_STATUT,
  type Demande,
  type Filtres,
  type Statut,
  type TypeDemande,
} from '@/lib/registre'
import { classeChamp } from '@/components/site/Formulaire'
import Connexion from './Connexion'
import { deconnexion, suivre } from './actions'

export const metadata: Metadata = { title: 'Espace SIPPEC', robots: { index: false, follow: false } }

const VUES = [
  { id: 'demandes', nom: 'Toutes les demandes' },
  { id: 'reclamations', nom: 'Réclamations' },
  { id: 'clients', nom: 'Clients' },
] as const
type Vue = (typeof VUES)[number]['id']

const COULEUR_STATUT: Record<Statut, string> = { nouveau: 'bg-orange', 'en-cours': 'bg-ocre', traite: 'bg-[#3f9a55]' }

const fmt = (iso: string) =>
  new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Abidjan' })
const jour = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Africa/Abidjan' })
const octets = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} Ko` : `${(n / 1024 / 1024).toFixed(1).replace('.', ',')} Mo`)
const un = (v: string | string[] | undefined) => (typeof v === 'string' && v ? v : undefined)

function PastilleStatut({ s }: { s: Statut }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm whitespace-nowrap">
      <span className={`size-2 rounded-[1px] ${COULEUR_STATUT[s]}`} aria-hidden="true" />
      {LIBELLES_STATUT[s]}
    </span>
  )
}

/** Retard sur le délai promis (24 h, 72 h pour une réclamation) tant que la demande est « Nouveau » */
function retard(d: Demande, maintenant: number) {
  if (d.statut !== 'nouveau') return null
  const heures = (maintenant - new Date(d.date).getTime()) / 3_600_000
  return heures > delaiPromis(d.type) ? Math.floor(heures) : null
}

export default async function EspaceSippec({ params, searchParams }: PageProps<'/[lang]/espace-sippec'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  if (!(await estConnecte())) {
    return (
      <section className="conteneur py-20 lg:py-28">
        <div className="max-w-md">
          <p className="sur-page">{lang === 'fr' ? 'Accès réservé · Équipes SIPPEC' : 'Restricted access · SIPPEC staff'}</p>
          <h1 className="t-section m-0">{lang === 'fr' ? 'Espace SIPPEC' : 'SIPPEC staff area'}</h1>
          <p className="mt-4 mb-8 text-gris">
            {lang === 'fr'
              ? 'Suivi des demandes reçues par le site\u00a0: devis, réclamations, contacts, candidatures et inscriptions.'
              : 'Requests received through the website: quotes, complaints, contacts, applications and sign-ups.'}
          </p>
          <div className="cadre p-6 sm:p-8">
            <Connexion lang={lang} />
          </div>
        </div>
      </section>
    )
  }

  const q = await searchParams
  const vue: Vue = VUES.some((v) => v.id === q.vue) ? (q.vue as Vue) : 'demandes'
  const filtres: Filtres = { type: vue === 'reclamations' ? 'reclamation' : un(q.type), marche: un(q.marche), statut: un(q.statut), q: un(q.q) }
  const tout = await lireRegistre()
  const liste = filtrerDemandes(tout, filtres)
  const fiches = clients(tout)
  const maintenant = Date.now()
  const nouveaux = tout.filter((d) => d.statut === 'nouveau').length
  const enRetard = tout.filter((d) => retard(d, maintenant) !== null).length
  const reclamationsOuvertes = tout.filter((d) => d.type === 'reclamation' && d.statut !== 'traite').length
  const qs = new URLSearchParams(Object.entries({ vue, ...filtres }).filter((e): e is [string, string] => Boolean(e[1]))).toString()
  const base = chemin(lang, '/espace-sippec')

  return (
    <section className="conteneur pt-10 lg:pt-14 pb-[clamp(72px,9vw,140px)]">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="sur-page">Accès réservé · Équipes SIPPEC</p>
          <h1 className="t-section m-0">Espace SIPPEC</h1>
          <p className="mt-3 mb-0 text-gris">
            {tout.length} demande{tout.length > 1 ? 's' : ''} reçue{tout.length > 1 ? 's' : ''}, {nouveaux} à traiter
            {enRetard > 0 && <span className="text-orange-fonce">, dont {enRetard} hors délai</span>}, {reclamationsOuvertes} réclamation
            {reclamationsOuvertes > 1 ? 's' : ''} ouverte{reclamationsOuvertes > 1 ? 's' : ''}, {fiches.length} client{fiches.length > 1 ? 's' : ''}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`/api/espace/export?${qs}`} className="btn btn-trait">
            Exporter en CSV
          </a>
          <form action={deconnexion}>
            <button type="submit" className="btn btn-plein">
              Se déconnecter
            </button>
          </form>
        </div>
      </header>

      <nav aria-label="Vues" className="mt-8 flex flex-wrap gap-2">
        {VUES.map((v) => (
          <Link key={v.id} href={`${base}?vue=${v.id}`} className="pilule" aria-current={v.id === vue ? 'page' : undefined}>
            {v.nom}
            <span className="chiffres opacity-60">{v.id === 'clients' ? fiches.length : v.id === 'reclamations' ? tout.filter((d) => d.type === 'reclamation').length : tout.length}</span>
          </Link>
        ))}
      </nav>

      {vue !== 'clients' && (
        <form method="get" action={base} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] items-end bg-blanc p-4 border-t-2 border-encre">
          <input type="hidden" name="vue" value={vue} />
          {vue === 'demandes' && (
            <label className="grid gap-1.5 text-sm">
              Type
              <select name="type" defaultValue={filtres.type ?? ''} className={classeChamp}>
                <option value="">Tous</option>
                {(Object.keys(LIBELLES_TYPE) as TypeDemande[]).map((t) => (
                  <option key={t} value={t}>
                    {LIBELLES_TYPE[t]}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="grid gap-1.5 text-sm">
            Service
            <select name="marche" defaultValue={filtres.marche ?? ''} className={classeChamp}>
              <option value="">Local et export</option>
              <option value="local">Côte d’Ivoire</option>
              <option value="export">Export</option>
            </select>
          </label>
          <label className="grid gap-1.5 text-sm">
            Statut
            <select name="statut" defaultValue={filtres.statut ?? ''} className={classeChamp}>
              <option value="">Tous</option>
              {(Object.keys(LIBELLES_STATUT) as Statut[]).map((s) => (
                <option key={s} value={s}>
                  {LIBELLES_STATUT[s]}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm">
            Recherche
            <input type="search" name="q" defaultValue={filtres.q ?? ''} placeholder="Nom, référence, lot…" className={classeChamp} />
          </label>
          <button type="submit" className="btn btn-plein">
            Filtrer
          </button>
        </form>
      )}

      {vue === 'clients' ? (
        <div className="mt-6 overflow-x-auto bg-blanc border-t-2 border-encre">
          {fiches.length === 0 ? (
            <p className="m-0 p-8 text-gris">Aucun client pour l’instant : chaque devis, réclamation, contact ou inscription crée ou complète une fiche.</p>
          ) : (
            <table className="w-full text-left text-[0.9375rem] border-collapse min-w-[56rem]">
              <thead>
                <tr className="text-gris text-sm">
                  {['Client', 'Contact', 'Pays, ville', 'Service', 'Demandes', 'Dernière demande'].map((h) => (
                    <th key={h} scope="col" className="font-medium px-5 py-4">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fiches.map((c) => (
                  <tr key={c.cle} className="border-t border-trait align-top">
                    <th scope="row" className="px-5 py-4 font-medium">
                      {c.nom || '—'}
                      {c.entreprise && <span className="block text-sm font-normal text-gris">{c.entreprise}</span>}
                    </th>
                    <td className="px-5 py-4">
                      {c.email && (
                        <a href={`mailto:${c.email}`} className="lien block">
                          {c.email}
                        </a>
                      )}
                      {c.telephone && (
                        <a href={`tel:${c.telephone.replace(/\s/g, '')}`} className="block chiffres text-gris">
                          {c.telephone}
                        </a>
                      )}
                    </td>
                    <td className="px-5 py-4 text-gris">{[c.pays, c.ville].filter(Boolean).join(', ') || '—'}</td>
                    <td className="px-5 py-4 text-gris">{c.marche === 'export' ? 'Export' : 'Côte d’Ivoire'}</td>
                    <td className="px-5 py-4">
                      <span className="chiffres">{c.demandes}</span>
                      <span className="block text-sm text-gris">{[...c.types].map((t) => LIBELLES_TYPE[t]).join(', ')}</span>
                    </td>
                    <td className="px-5 py-4 text-gris chiffres whitespace-nowrap">{jour(c.derniere)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : liste.length === 0 ? (
        <div className="mt-6 bg-blanc p-8 border-t-2 border-encre">
          <p className="m-0 t-titre">{tout.length === 0 ? 'Aucune demande reçue pour l’instant.' : 'Aucune demande ne correspond à ces filtres.'}</p>
          <p className="mt-2 mb-0 text-gris">
            {tout.length === 0
              ? 'Les formulaires du site arrivent ici : devis, réclamations, contacts, candidatures, Académie et lettre d’information.'
              : 'Élargissez la recherche ou retirez un filtre.'}
          </p>
          {tout.length === 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={chemin(lang, '/devis')} className="btn btn-trait">
                Tester un devis
              </Link>
              <Link href={chemin(lang, '/garanties#reclamation')} className="btn btn-trait">
                Tester une réclamation
              </Link>
            </div>
          )}
        </div>
      ) : (
        <ul className="mt-6 m-0 p-0 list-none grid gap-2">
          {liste.map((d) => {
            const r = retard(d, maintenant)
            return (
              <li key={d.id}>
                <details className="group bg-blanc border-l-[3px] border-transparent open:border-orange transition-colors">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden grid gap-x-6 gap-y-1 p-4 sm:p-5 md:grid-cols-[9.5rem_8.5rem_minmax(0,1fr)_minmax(0,1.2fr)_7rem] md:items-center">
                    <span>
                      <span className="block font-medium chiffres">{d.reference}</span>
                      <span className="block text-[0.8125rem] text-gris chiffres">{fmt(d.date)}</span>
                    </span>
                    <span className="text-sm">
                      {LIBELLES_TYPE[d.type]}
                      <span className="block text-[0.8125rem] text-gris">{d.marche === 'export' ? 'Export' : 'Côte d’Ivoire'}</span>
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate">{d.nom || d.email || '—'}</span>
                      {d.entreprise && <span className="block truncate text-[0.8125rem] text-gris">{d.entreprise}</span>}
                    </span>
                    <span className="min-w-0 text-sm text-gris">
                      <span className="block truncate">{d.objet || d.message || '—'}</span>
                      {d.type === 'reclamation' && d.champs['Numéro de lot (BN)'] && <span className="block truncate chiffres">Lot {d.champs['Numéro de lot (BN)']}</span>}
                    </span>
                    <span>
                      <PastilleStatut s={d.statut} />
                      {r !== null && <span className="block text-[0.8125rem] text-orange-fonce">Hors délai, {r} h</span>}
                    </span>
                  </summary>

                  <div className="border-t border-trait p-4 sm:p-6 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7 grid gap-6">
                      <dl className="m-0 grid gap-x-6 gap-y-3 sm:grid-cols-2 text-[0.9375rem]">
                        {(
                          [
                            ['Nom', d.nom],
                            ['Entreprise', d.entreprise],
                            ['E-mail', d.email],
                            ['Téléphone', d.telephone],
                            ['Pays', d.pays],
                            ['Ville', d.ville],
                            ['Profil', d.profil],
                            ['Langue du site', d.lang === 'en' ? 'Anglais' : 'Français'],
                            ...Object.entries(d.champs),
                          ] as [string, string | undefined][]
                        )
                          .filter(([, v]) => v)
                          .map(([k, v]) => (
                            <div key={k}>
                              <dt className="text-[0.8125rem] text-gris">{k}</dt>
                              <dd className="m-0 break-words">
                                {k === 'E-mail' ? (
                                  <a href={`mailto:${v}?subject=${encodeURIComponent(`Votre demande ${d.reference}`)}`} className="lien">
                                    {v}
                                  </a>
                                ) : k === 'Téléphone' ? (
                                  <a href={`tel:${v!.replace(/\s/g, '')}`} className="lien chiffres">
                                    {v}
                                  </a>
                                ) : (
                                  v
                                )}
                              </dd>
                            </div>
                          ))}
                      </dl>
                      {d.objet && (
                        <div>
                          <p className="m-0 text-[0.8125rem] text-gris">Objet</p>
                          <p className="m-0 mt-1">{d.objet}</p>
                        </div>
                      )}
                      {d.message && (
                        <div>
                          <p className="m-0 text-[0.8125rem] text-gris">Message</p>
                          <p className="m-0 mt-1 whitespace-pre-wrap">{d.message}</p>
                        </div>
                      )}
                      {d.fichiers.length > 0 && (
                        <div>
                          <p className="m-0 text-[0.8125rem] text-gris">Pièces jointes</p>
                          <ul className="m-0 mt-2 p-0 list-none flex flex-wrap gap-2">
                            {d.fichiers.map((f) => (
                              <li key={f.chemin}>
                                <a href={`/api/espace/piece?c=${encodeURIComponent(f.chemin)}`} className="pilule">
                                  {f.nom} <span className="text-gris chiffres">{octets(f.octets)}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5 grid gap-5 content-start">
                      {d.notes.length > 0 && (
                        <ol className="m-0 p-0 list-none grid gap-3">
                          {d.notes.map((n, i) => (
                            <li key={i} className="bg-platre p-3 border-l-2 border-encre text-[0.9375rem]">
                              <span className="block text-[0.8125rem] text-gris chiffres">{fmt(n.date)}</span>
                              <span className="whitespace-pre-wrap">{n.texte}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                      {/* La clé change après chaque mise à jour : le formulaire repart du statut enregistré */}
                      <form key={`${d.statut}-${d.notes.length}`} action={suivre} className="grid gap-3">
                        <input type="hidden" name="id" value={d.id} />
                        <label className="grid gap-1.5 text-sm">
                          Statut
                          <select name="statut" defaultValue={d.statut} className={classeChamp}>
                            {(Object.keys(LIBELLES_STATUT) as Statut[]).map((s) => (
                              <option key={s} value={s}>
                                {LIBELLES_STATUT[s]}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="grid gap-1.5 text-sm">
                          Note de suivi
                          <textarea name="note" rows={3} placeholder="Rappelé le client, devis envoyé…" className={`${classeChamp} py-3`} />
                        </label>
                        <button type="submit" className="btn btn-plein justify-self-start">
                          Enregistrer
                        </button>
                      </form>
                    </div>
                  </div>
                </details>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
