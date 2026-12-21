import Link from 'next/link'
import TitreOnglet from '@/components/site/TitreOnglet'

/* Pas d'accès aux paramètres ici : message bilingue, liens vers les deux accueils */
export default function Introuvable() {
  return (
    <section className="conteneur pt-[clamp(56px,8vw,120px)] pb-[clamp(72px,9vw,140px)]">
      <TitreOnglet titre="Page introuvable · SIPPEC" />
      <div className="grille items-end">
        <p className="lg:col-span-5 m-0 num text-[clamp(7rem,20vw,19rem)] leading-[0.78] text-transparent [-webkit-text-stroke:2px_var(--color-encre)]" aria-hidden="true">
          404
        </p>
        <div className="lg:col-span-6 lg:col-start-7 max-lg:mt-8">
          <p className="sur-page">Erreur 404 · Error 404</p>
          <h1 className="entete-page__titre">Page introuvable</h1>
          <p className="mt-6 mb-0 chapo">Cette adresse ne correspond à aucune page. Le produit a peut-être changé de nom : cherchez-le dans le catalogue.</p>
          <p lang="en" className="mt-2 mb-0 second max-w-[52ch]">
            This page does not exist. The product may have been renamed: look for it in the catalogue.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/fr/produits" className="btn">
              Voir le catalogue
            </Link>
            <Link href="/fr" className="btn btn-trait">
              Accueil
            </Link>
            <Link href="/en/produits" lang="en" className="btn btn-trait">
              Product catalogue
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
