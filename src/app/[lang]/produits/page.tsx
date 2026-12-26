import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { univers, produits, zones, famillesDunUnivers, imageProduit, type UniversId, type ZoneId } from '@/content/catalogue'

/** Le produit qui illustre chaque activité dans les entrées du catalogue */
const ENTREE: Record<string, string> = { plasturgie: 'pvc-u-pression', peinture: 'royal-vinylique-mat', finition: 'plakivoire-standard' }
import GrilleProduits from '@/components/peinture/GrilleProduits'
import LotsProduits from '@/components/site/LotsProduits'
import { carteProduit } from '@/lib/peinture'
import EnTeteCompact from '@/components/site/EnTeteCompact'
import { LIBELLE } from '@/content/vitrine'
import { localiser, FAMILLES } from '@/content/traductions'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Tous les produits', en: 'All products' },
  filtres: { fr: 'Filtrer par métier et usage', en: 'Filter by business and use' },
  actifs: { fr: 'filtres actifs', en: 'filters on' },
  plus: { fr: 'Afficher {n} produits de plus', en: 'Show {n} more products' },
  reste: { fr: 'Encore {n} produits dans cette sélection', en: '{n} more products in this selection' },
  sur: { fr: 'Catalogue · Fabriqué à Yopougon', en: 'Catalogue · Made in Yopougon' },
  rail: { fr: 'La gamme', en: 'The range' },
  rendement: { fr: 'Rendement', en: 'Coverage' },
  cote: { fr: 'À retenir', en: 'Key figure' },
  fiche: { fr: 'Fiche PDF', en: 'PDF sheet' },
  fil: { fr: 'Produits', en: 'Products' },
  trouver: { fr: 'Je choisis mon produit', en: 'Find my product' },
  fiches: { fr: 'Fiches et certificats', en: 'Data sheets and certificates' },
  intro: {
    fr: 'Toute la gamme fabriquée à Yopougon. Filtrez par métier ou par usage sur le chantier, puis ouvrez la fiche du produit.',
    en: 'The full range made in Yopougon. Filter by business line or by use on site, then open the product page.',
  },
  metier: { fr: 'Métier', en: 'Business line' },
  famille: { fr: 'Famille', en: 'Family' },
  usage: { fr: 'Usage', en: 'Use' },
  autres: { fr: 'Autres produits', en: 'Other products' },
  tous: { fr: 'Tous', en: 'All' },
  toutes: { fr: 'Toutes', en: 'All' },
  chercher: { fr: 'Chercher un produit', en: 'Search products' },
  ok: { fr: 'Chercher', en: 'Search' },
  resultats: { fr: 'produits', en: 'products' },
  resultat: { fr: 'produit', en: 'product' },
  effacer: { fr: 'Effacer les filtres', en: 'Clear filters' },
  vide: {
    fr: 'Aucun produit ne correspond. Retirez un filtre, ou décrivez votre besoin dans une demande de devis.',
    en: 'No product matches. Remove a filter, or describe what you need in a quote request.',
  },
}

export async function generateMetadata({ params }: PageProps<'/[lang]/produits'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/produits'), title: L.titre[lang], description: L.intro[lang] }
}

const normaliser = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

type Filtres = { metier?: string; famille?: string; usage?: string; q?: string }

function lien(lang: Locale, f: Filtres) {
  const sp = new URLSearchParams()
  for (const [k, v] of Object.entries(f)) if (v) sp.set(k, v)
  const s = sp.toString()
  return chemin(lang, `/produits${s ? `?${s}` : ''}`)
}

/** Ligne de filtre : index vertical sur grand écran, pastilles sur mobile. Le nombre dit ce qu'on obtiendra. */
function Filtre({ href, actif, n, couleur, children }: { href: string; actif: boolean; n: number; couleur?: string; children: React.ReactNode }) {
  return (
    <li className="lg:border-t lg:border-trait">
      <Link
        href={href}
        aria-current={actif ? 'true' : undefined}
        className={`flex items-center gap-2.5 text-[15px] max-lg:h-11 max-lg:px-3.5 max-lg:rounded-[3px] lg:py-2.5 lg:pr-1 ${
          actif
            ? 'font-semibold text-encre max-lg:bg-encre max-lg:text-platre'
            : 'text-encre max-lg:shadow-[inset_0_0_0_1px_var(--color-beton)] lg:hover:bg-blanc lg:hover:pl-2 transition-[padding,background-color] duration-300'
        }`}
      >
        {couleur && <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[1px]" style={{ background: couleur }} />}
        <span className="flex-1">{children}</span>
        <span className={`num text-[1rem] ${actif ? '' : 'text-anthracite'}`}>{n}</span>
      </Link>
    </li>
  )
}

export default async function Catalogue({ params, searchParams }: PageProps<'/[lang]/produits'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const sp = await searchParams
  const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)
  const f: Filtres = { metier: un(sp.metier), famille: un(sp.famille), usage: un(sp.usage), q: un(sp.q) }

  const metier = univers.find((u) => u.id === f.metier)?.id as UniversId | undefined
  const zone = zones.find((z) => z.id === f.usage)?.id as ZoneId | undefined
  // « Autres produits » : ceux qui ne relèvent d'aucun usage de chantier (casque, colles d'atelier)
  const autres = f.usage === 'autres'
  const usage = autres ? 'autres' : zone
  const q = f.q ? normaliser(f.q.trim()) : ''

  const texte = (p: (typeof produits)[number]) =>
    normaliser(`${p.nom} ${p.famille} ${p.resume} ${lang === 'en' ? Object.values(localiser(p, 'en')).filter((x) => typeof x === 'string').join(' ') : ''}`)
  type Critere = { metier?: UniversId; famille?: string; zone?: ZoneId; autres?: boolean; q?: string }
  const correspond = (p: (typeof produits)[number], c: Critere) =>
    (!c.metier || p.univers === c.metier) &&
    (!c.famille || p.famille === c.famille) &&
    (!c.zone || p.zones.includes(c.zone)) &&
    (!c.autres || p.zones.length === 0) &&
    (!c.q || texte(p).includes(c.q))
  const compter = (c: Critere) => produits.filter((p) => correspond(p, c)).length

  const liste = produits.filter((p) => correspond(p, { metier, famille: f.famille, zone, autres, q }))
  const filtre = Boolean(metier || f.famille || zone || autres || q)
  const nAutres = compter({ metier, famille: f.famille, autres: true, q })
  const titreFiltre = 'font-titre font-semibold text-[1.3rem] leading-none m-0 mb-3'

  const filtres = (
    <>
    <nav aria-label={L.metier[lang]}>
      <h2 className={titreFiltre}>{L.metier[lang]}</h2>
      <ul className="m-0 p-0 list-none max-lg:flex max-lg:flex-wrap max-lg:gap-1.5">
        <Filtre href={lien(lang, { usage, q: f.q })} actif={!metier} n={compter({ zone, autres, q })}>
          {L.tous[lang]}
        </Filtre>
        {univers.map((u) => (
          <Filtre
            key={u.id}
            href={lien(lang, { metier: u.id, usage, q: f.q })}
            actif={metier === u.id}
            n={compter({ metier: u.id, zone, autres, q })}
            couleur={COULEUR_UNIVERS[u.id]}
          >
            {tr(u.nom, lang)}
          </Filtre>
        ))}
      </ul>
    </nav>

    {metier && (
      <nav aria-label={L.famille[lang]}>
        <h2 className={titreFiltre}>{L.famille[lang]}</h2>
        <ul className="m-0 p-0 list-none max-lg:flex max-lg:flex-wrap max-lg:gap-1.5">
          <Filtre href={lien(lang, { metier, usage, q: f.q })} actif={!f.famille} n={compter({ metier, zone, autres, q })}>
            {L.toutes[lang]}
          </Filtre>
          {famillesDunUnivers(metier)
            .map(([fam]) => [fam, compter({ metier, famille: fam, zone, autres, q })] as const)
            .filter(([fam, n]) => n > 0 || f.famille === fam)
            .map(([fam, n]) => (
              <Filtre key={fam} href={lien(lang, { metier, famille: fam, usage, q: f.q })} actif={f.famille === fam} n={n}>
                {lang === 'en' ? (FAMILLES[fam] ?? fam) : fam}
              </Filtre>
            ))}
        </ul>
      </nav>
    )}

    <nav aria-label={L.usage[lang]}>
      <h2 className={titreFiltre}>{L.usage[lang]}</h2>
      <ul className="m-0 p-0 list-none max-lg:flex max-lg:flex-wrap max-lg:gap-1.5">
        <Filtre href={lien(lang, { metier, famille: f.famille, q: f.q })} actif={!zone && !autres} n={compter({ metier, famille: f.famille, q })}>
          {L.tous[lang]}
        </Filtre>
        {zones
          .map((z) => [z, compter({ metier, famille: f.famille, zone: z.id, q })] as const)
          .filter(([z, n]) => n > 0 || zone === z.id)
          .map(([z, n]) => (
            <Filtre key={z.id} href={lien(lang, { metier, famille: f.famille, usage: z.id, q: f.q })} actif={zone === z.id} n={n}>
              {tr(z.nom, lang)}
            </Filtre>
          ))}
        {(nAutres > 0 || autres) && (
          <Filtre href={lien(lang, { metier, famille: f.famille, usage: 'autres', q: f.q })} actif={autres} n={nAutres}>
            {L.autres[lang]}
          </Filtre>
        )}
      </ul>
    </nav>
    </>
  )

  return (
    <>
      {/* ── Titre réduit, une entrée par activité, puis la grille tout de suite (26/12/2026) ── */}
      <EnTeteCompact
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]}
        filLabel={d.nav.fil}
        titre={L.titre[lang]}
        intro={L.intro[lang]}
        actions={
          <>
            <Link href={chemin(lang, '/trouver')} className="cible lien font-semibold text-[15px]">
              {L.trouver[lang]}
            </Link>
            <Link href={chemin(lang, '/documents')} className="cible lien font-semibold text-[15px]">
              {L.fiches[lang]}
            </Link>
          </>
        }
        enfants={
          <nav aria-label={L.metier[lang]}>
            <ul className="entrees-metier">
              {univers.map((u) => {
                const vitrine = produits.find((p) => p.slug === ENTREE[u.id])
                return (
                  <li key={u.id}>
                    <Link href={lien(lang, { metier: metier === u.id ? undefined : u.id, usage, q: f.q })} aria-current={metier === u.id ? 'true' : undefined} style={{ ['--u' as string]: COULEUR_UNIVERS[u.id] }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {vitrine ? <img src={imageProduit(vitrine)} alt="" /> : <span />}
                      <span>
                        <b>{tr(LIBELLE[u.id], lang)}</b>
                        <small>{tr(u.sousTitre, lang)}</small>
                      </span>
                      <span className="num">{compter({ metier: u.id, zone, autres, q })}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        }
      />
      <section className="conteneur pb-[clamp(72px,9vw,140px)]" data-rail={L.rail[lang]} data-ton="clair">
        <div className="grille items-start pt-2">
          <aside className="lg:col-span-3 grid grid-cols-1 gap-9 lg:sticky lg:top-24">
            <form action={chemin(lang, '/produits')} method="get" role="search" className="champ max-lg:hidden">
              {metier && <input type="hidden" name="metier" value={metier} />}
              {f.famille && <input type="hidden" name="famille" value={f.famille} />}
              {usage && <input type="hidden" name="usage" value={usage} />}
              <label htmlFor="q">{L.chercher[lang]}</label>
              <div className="flex items-stretch gap-2">
                <span className="saisie flex-1 min-w-0">
                  <input id="q" name="q" type="search" defaultValue={f.q} autoComplete="off" />
                </span>
                <button type="submit" className="btn btn-plein px-3.5" aria-label={L.ok[lang]} title={L.ok[lang]}>
                  <svg viewBox="0 0 20 20" width="20" height="20" className="size-5" aria-hidden="true">
                    <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
                    <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.9" />
                  </svg>
                </button>
              </div>
            </form>

            <div className="max-lg:hidden grid grid-cols-1 gap-9">{filtres}</div>
            {/* Téléphone : les filtres dans un panneau, pour atteindre les produits tout de suite */}
            <details className="filtres-mobile lg:hidden" open={filtre || undefined}>
              <summary>
                {L.filtres[lang]}
                {filtre && <span className="filtres-mobile__actif">{L.actifs[lang]}</span>}
              </summary>
              <div className="grid grid-cols-1 gap-7 pt-6">{filtres}</div>
            </details>
          </aside>

          <div className="lg:col-span-9 max-lg:mt-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
              <p className="m-0 flex items-baseline gap-2.5" aria-live="polite">
                <span className="num text-[clamp(2.2rem,3.4vw,3rem)] leading-none">{liste.length}</span>
                <span className="font-semibold">{liste.length > 1 ? L.resultats[lang] : L.resultat[lang]}</span>
              </p>
              {filtre && (
                <Link href={chemin(lang, '/produits')} className="lien text-[15px] font-semibold">
                  {L.effacer[lang]}
                </Link>
              )}
            </div>
            {liste.length ? (
              <LotsProduits key={liste.map((p) => p.slug).join()} total={liste.length} textes={{ plus: L.plus[lang], reste: L.reste[lang] }}>
                <GrilleProduits
                  cartes={liste.map((p) => ({ ...carteProduit(p, lang), libelle: p.univers === 'peinture' ? L.rendement[lang] : L.cote[lang] }))}
                  t={{ fiche: L.fiche[lang] }}
                />
              </LotsProduits>
            ) : (
              <div className="border-t border-trait pt-8">
                <p className="m-0 max-w-[56ch] chapo">{L.vide[lang]}</p>
                <Link href={chemin(lang, '/devis')} className="btn mt-7">
                  {d.nav.devis}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
