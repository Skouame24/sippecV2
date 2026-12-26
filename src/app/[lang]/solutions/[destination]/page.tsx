import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { univers, produits as produitsCatalogue, imageProduit, type UniversId } from '@/content/catalogue'
import { solutions, destinations, produitsDeCategorie, type Destination } from '@/content/solutions'
import { TEXTE_DESTINATION, ancre, produit } from '@/lib/vues'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'
import EnTeteCompact from '@/components/site/EnTeteCompact'
import { BESOINS } from '@/content/besoins'
import { localiser } from '@/content/traductions'
import Section from '@/components/site/Section'
import ListeProduits from '@/components/site/ListeProduits'
import BandeDevis from '@/components/site/BandeDevis'
import { canon } from '@/lib/seo'

type P = NonNullable<ReturnType<typeof produit>>

const L = {
  solutions: { fr: 'Solutions', en: 'Solutions' },
  besoins: { fr: 'Par besoin', en: 'By need' },
  sommaire: { fr: 'Sommaire de la page', en: 'On this page' },
  sur: { fr: 'Solutions · Par destination du chantier', en: 'Solutions · By type of project' },
  trouver: { fr: 'Je choisis mon produit', en: 'Find my product' },
  metier: { fr: 'Tout le métier', en: 'The whole business line' },
  produits: { fr: 'produits', en: 'products' },
  produit: { fr: 'produit', en: 'product' },
  devisTitre: { fr: 'Vous ne trouvez pas le bon produit ?', en: 'Can’t find the right product?' },
  devisTexte: {
    fr: 'Décrivez votre chantier : un technico-commercial vous oriente et vous envoie un devis sous 24 heures ouvrées.',
    en: 'Describe your project: a technical sales advisor will point you to the right products and send a quote within 24 working hours.',
  },
}

export function generateStaticParams() {
  return destinations.map((d) => ({ destination: d.id }))
}

const trouverDestination = (id: string) => destinations.find((d) => d.id === id)

export async function generateMetadata({ params }: PageProps<'/[lang]/solutions/[destination]'>): Promise<Metadata> {
  const { lang, destination } = await params
  const d = trouverDestination(destination)
  if (!hasLocale(lang) || !d) return {}
  return { ...canon(lang, `/solutions/${d.id}`), title: tr(d.titre, lang), description: TEXTE_DESTINATION[d.id][lang] }
}

/** Catégories d'un métier pour une destination, avec leurs produits réels */
function categories(u: UniversId, dest: Destination, lang: Locale) {
  return solutions[u][dest].map((c) => ({
    id: c.id,
    nom: tr(c.nom, lang),
    texte: tr(c.texte, lang),
    image: c.image,
    n: produitsDeCategorie(c).filter((s) => produit(s)).length,
    sous: c.sous
      .map((s) => ({ id: s.id, nom: tr(s.nom, lang), produits: s.produits.map(produit).filter((p): p is P => p !== undefined) }))
      .filter((s) => s.produits.length > 0),
  }))
}

export default async function PageSolutions({ params }: PageProps<'/[lang]/solutions/[destination]'>) {
  const { lang, destination } = await params
  const dest = trouverDestination(destination)
  if (!hasLocale(lang) || !dest) notFound()
  const d = await getDictionary(lang)
  const autre = destinations.find((x) => x.id !== dest.id)!
  const metiers = univers
    .map((u) => ({ id: u.id, nom: tr(u.nom, lang), sousTitre: tr(u.sousTitre, lang), cats: categories(u.id, dest.id, lang) }))
    .filter((m) => m.cats.length > 0)
  const compte = (n: number) => `${n} ${n > 1 ? L.produits[lang] : L.produit[lang]}`

  return (
    <>
      {/* ── Entrées par besoin : les produits à utiliser ensemble, dans l'ordre du chantier (26/12/2026) ── */}
      <EnTeteCompact
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.solutions[lang] }, { nom: tr(dest.nom, lang) }]}
        filLabel={d.nav.fil}
        titre={tr(dest.titre, lang)}
        intro={TEXTE_DESTINATION[dest.id][lang]}
        actions={
          <>
            <Link href={chemin(lang, '/trouver')} className="cible lien font-semibold text-[15px]">
              {L.trouver[lang]}
            </Link>
            <Link href={chemin(lang, `/solutions/${autre.id}`)} className="cible lien font-semibold text-[15px]">
              {tr(autre.titre, lang)}
            </Link>
          </>
        }
        enfants={
          <ul className="besoins" aria-label={L.besoins[lang]}>
            {/* Les besoins de cette destination d'abord, les autres ensuite, tous dans le même style */}
            {[...BESOINS.filter((b) => b.destination === dest.id), ...BESOINS.filter((b) => b.destination !== dest.id)].map((b) => (
              <li key={b.id}>
                <h2>{tr(b.nom, lang)}</h2>
                <p>{tr(b.texte, lang)}</p>
                <ol>
                  {b.produits.map((x) => {
                    const p = produitsCatalogue.find((y) => y.slug === x.slug)
                    if (!p) return null
                    return (
                      <li key={x.slug}>
                        <Link href={chemin(lang, `/produits/${p.slug}`)}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={imageProduit(p)} alt="" loading="lazy" />
                          <span>
                            <b>{localiser(p, lang).nom}</b>
                            <small>{tr(x.role, lang)}</small>
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ol>
              </li>
            ))}
          </ul>
        }
      />

      {/* ── Sommaire : métier, catégorie, sous-catégories (comme le méga-menu de l'ancien site) ── */}
      <nav aria-label={L.sommaire[lang]} className="bg-blanc" data-rail={L.sommaire[lang]} data-ton="clair">
        <div className="conteneur py-[clamp(40px,5vw,72px)] grid gap-x-[var(--gouttiere)] gap-y-10 md:grid-cols-3">
          {metiers.map((m) => (
            <div key={m.id} className="border-t border-encre pt-4" data-revele="">
              <a href={`#${m.id}`} className="flex items-center gap-3 min-h-11 t-bloc hover:text-orange-fonce">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-[2px]" style={{ background: COULEUR_UNIVERS[m.id] }} />
                {m.nom}
              </a>
              <ul className="mt-5 m-0 p-0 list-none">
                {m.cats.map((c) => (
                  <li key={c.id} className="py-0.5 border-t border-trait">
                    <a href={`#${ancre(m.id, c.id)}`} className="flex items-center justify-between gap-4 min-h-11 font-semibold hover:text-orange-fonce">
                      {c.nom}
                      <span className="num text-[1.05rem] font-semibold second">{c.n}</span>
                    </a>
                    {c.sous.length > 1 && (
                      <ul className="-mt-1 mb-1 p-0 list-none flex flex-wrap gap-x-4 text-[14px] second">
                        {c.sous.map((s) => (
                          <li key={s.id}>
                            <a href={`#${ancre(m.id, c.id, s.id)}`} className="lien inline-flex items-center min-h-11">
                              {s.nom}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {metiers.map((m, im) => (
        <Section key={m.id} id={m.id} aria-labelledby={`titre-${m.id}`} fond={im % 2 ? 'voile' : 'blanc'} className="scroll-mt-24 bande" data-rail={m.nom} data-ton="clair">
          <div className="conteneur">
            <header className="flex flex-wrap items-end justify-between gap-6 border-b border-encre pb-6">
              <div>
                <h2 id={`titre-${m.id}`} className="t-section m-0 flex items-center gap-4">
                  <span aria-hidden="true" className="size-[0.32em] shrink-0 rounded-[2px]" style={{ background: COULEUR_UNIVERS[m.id] }} />
                  {m.nom}
                </h2>
                <p className="mt-3 mb-0 surtitre">{m.sousTitre}</p>
              </div>
              <Link href={chemin(lang, `/metiers/${m.id}`)} className="btn btn-trait">
                {L.metier[lang]}
              </Link>
            </header>

            <div className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(56px,7vw,104px)]">
              {m.cats.map((c) => (
                <article key={c.id} id={ancre(m.id, c.id)} className="scroll-mt-24 grille items-start" data-revele="">
                  <div className="lg:col-span-4 lg:sticky lg:top-24 max-lg:mb-8">
                    {c.image && (
                      <div className="relative aspect-[4/3] overflow-hidden bg-voile">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                      </div>
                    )}
                    <h3 className="t-bloc mt-6 mb-0">{c.nom}</h3>
                    <p className="mt-3 mb-0 second max-w-[40ch]">{c.texte}</p>
                    <p className="mt-4 mb-0 num text-[1.35rem] leading-none">{compte(c.n)}</p>
                  </div>
                  <div className="lg:col-span-8 grid grid-cols-1 gap-10">
                    {c.sous.map((s) => (
                      <div key={s.id} id={ancre(m.id, c.id, s.id)} className="scroll-mt-24 min-w-0">
                        {(c.sous.length > 1 || s.nom !== c.nom) && (
                          <h4 className="t-titre m-0 pb-3 flex items-baseline justify-between gap-4">
                            {s.nom}
                            <span className="num text-[1.05rem] second">{s.produits.length}</span>
                          </h4>
                        )}
                        <ListeProduits liste={s.produits} lang={lang} famille={false} />
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Section>
      ))}

      <BandeDevis
        lang={lang}
        titre={L.devisTitre[lang]}
        texte={L.devisTexte[lang]}
        secondaire={
          <Link href={chemin(lang, '/trouver')} className="btn btn-trait">
            {L.trouver[lang]}
          </Link>
        }
      />
    </>
  )
}
