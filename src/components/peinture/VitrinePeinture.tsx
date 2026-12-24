import Link from 'next/link'
import type { CartePeinture } from '@/lib/peinture'

/**
  Un rayon en vitrine, façon Sapec : fond clair épuré, sur-titre orange, grand titre centré,
  puis les pots en grand, posés sur leur ombre. Chaque pot mène à sa fiche.
*/
export function VitrineRayon({
  id,
  sur,
  titre,
  texte,
  produits,
  tous,
  tousHref,
  voir,
  fond,
  photos = false,
}: {
  id: string
  sur: string
  titre: string
  texte: string
  produits: CartePeinture[]
  /** Lien vers le rayon complet ; absent quand tous ses produits sont déjà affichés */
  tous?: string
  tousHref: string
  voir: string
  fond: 'blanc' | 'gris'
  /** Visuels photo carrés (tubes) plutôt que pots détourés : pas d'ombre au sol, cadre net */
  photos?: boolean
}) {
  return (
    <section id={id} className={`vitrine-peinture vitrine-peinture--${fond} ${photos ? 'vitrine-peinture--photos' : ''} scroll-mt-24`} aria-labelledby={`${id}-titre`} data-rail={titre} data-ton="clair" data-scene="">
      <div className="conteneur">
        <header className="vitrine-peinture__tete">
          <p className="vitrine-peinture__sur" data-revele="" style={{ ['--i' as string]: 0 }}>
            {sur}
          </p>
          <h2 id={`${id}-titre`} data-revele="" style={{ ['--i' as string]: 1 }}>
            {titre}
          </h2>
          <p className="vitrine-peinture__texte" data-revele="" style={{ ['--i' as string]: 2 }}>
            {texte}
          </p>
        </header>
        <ul className="vitrine-peinture__pots" data-n={produits.length}>
          {produits.map((p, i) => (
            <li key={p.slug} data-revele="" style={{ ['--i' as string]: i % (produits.length === 4 ? 4 : 3) }}>
              <Link href={p.href} className="pot-peinture">
                <span className="pot-peinture__visuel" aria-hidden="true">
                  {p.pot && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.pot} alt="" loading="lazy" decoding="async" />
                  )}
                </span>
                <span className="pot-peinture__nom">{p.nom}</span>
                {p.etiquettes.length > 0 && <span className="pot-peinture__etiquettes">{p.etiquettes.slice(0, 2).join(' · ')}</span>}
                <span className="pot-peinture__voir">
                  {voir} <span aria-hidden="true">›</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {tous && (
        <p className="vitrine-peinture__tous" data-revele="">
          <a href={tousHref}>
            {tous} <span aria-hidden="true">›</span>
          </a>
        </p>
        )}
      </div>
    </section>
  )
}

/**
  Focus produit, façon Sapec : bande pleine largeur à la couleur SIPPEC, texte à gauche,
  le pot en très grand à droite devant le nom de la marque en filigrane.
*/
export function FocusProduit({
  produit,
  marque,
  ton,
  sur,
  points,
  voir,
  devis,
  devisHref,
}: {
  produit: CartePeinture
  marque: string
  ton: 'bleu' | 'encre'
  sur: string
  points: [string, string][]
  voir: string
  devis: string
  devisHref: string
}) {
  const id = `focus-${produit.slug}`
  return (
    <section className={`focus-peinture focus-peinture--${ton}`} aria-labelledby={id} data-rail={sur} data-ton="sombre" data-scene="">
      <div className="conteneur focus-peinture__grille">
        <div className="focus-peinture__texte" data-revele="">
          <p className="focus-peinture__sur">{sur}</p>
          <h2 id={id}>{produit.nom}</h2>
          <p className="focus-peinture__resume">{produit.resume}</p>
          {points.length > 0 && (
            <dl className="focus-peinture__points">
              {points.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="focus-peinture__actions">
            <Link href={produit.href} className="focus-peinture__bouton">
              {voir} <span aria-hidden="true">›</span>
            </Link>
            <Link href={devisHref} className="focus-peinture__lien">
              {devis}
            </Link>
          </div>
        </div>
        <div className="focus-peinture__visuel" aria-hidden="true" data-revele="" style={{ ['--i' as string]: 2 }}>
          <span className="focus-peinture__marque">{marque}</span>
          {produit.pot && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={produit.pot} alt="" loading="lazy" decoding="async" />
          )}
        </div>
      </div>
    </section>
  )
}

/** Grande bande « catalogue », façon Sapec : photo plein cadre, titre centré, un bouton */
export function BandeCatalogue({
  image,
  sur,
  titre,
  action,
  actionHref,
  second,
  secondHref,
  rail,
}: {
  image: string
  sur: string
  titre: string
  action: string
  actionHref: string
  second: string
  secondHref: string
  rail: string
}) {
  return (
    <section className="catalogue-peinture" aria-labelledby="titre-catalogue-peinture" data-rail={rail} data-ton="sombre" data-scene="">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" decoding="async" className="catalogue-peinture__image" />
      <div className="catalogue-peinture__texte">
        <p className="catalogue-peinture__sur" data-revele="">
          {sur}
        </p>
        <h2 id="titre-catalogue-peinture" data-revele="" style={{ ['--i' as string]: 1 }}>
          {titre}
        </h2>
        <div className="catalogue-peinture__actions" data-revele="" style={{ ['--i' as string]: 2 }}>
          <Link href={actionHref} className="hero-peinture__bouton">
            {action} <span aria-hidden="true">›</span>
          </Link>
          <Link href={secondHref} className="hero-peinture__lien">
            {second}
          </Link>
        </div>
      </div>
    </section>
  )
}
