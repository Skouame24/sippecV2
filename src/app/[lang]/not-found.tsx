'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import TitreOnglet from '@/components/site/TitreOnglet'

const T = {
  fr: {
    onglet: 'Page introuvable · SIPPEC',
    sur: 'Erreur 404',
    titre: 'Page introuvable',
    texte: 'Cette adresse ne correspond à aucune page. Le produit a peut-être changé de nom : cherchez-le dans le catalogue.',
    catalogue: 'Voir le catalogue',
    accueil: 'Accueil',
  },
  en: {
    onglet: 'Page not found · SIPPEC',
    sur: 'Error 404',
    titre: 'Page not found',
    texte: 'This address does not match any page. The product may have been renamed: look for it in the catalogue.',
    catalogue: 'See the catalogue',
    accueil: 'Home',
  },
}

/* Pas de paramètres dans not-found : la langue se lit dans l'adresse (/en/… sinon français) */
export default function Introuvable() {
  const lang = usePathname()?.startsWith('/en') ? 'en' : 'fr'
  const t = T[lang]
  return (
    <section className="conteneur pt-[clamp(56px,8vw,120px)] pb-[clamp(72px,9vw,140px)]">
      <TitreOnglet titre={t.onglet} />
      <div className="grille items-end">
        <p className="lg:col-span-5 m-0 num text-[clamp(7rem,20vw,19rem)] leading-[0.78] text-transparent [-webkit-text-stroke:2px_var(--color-encre)]" aria-hidden="true">
          404
        </p>
        <div className="lg:col-span-6 lg:col-start-7 max-lg:mt-8">
          <p className="sur-page">{t.sur}</p>
          <h1 className="entete-page__titre">{t.titre}</h1>
          <p className="mt-6 mb-0 chapo">{t.texte}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`/${lang}/produits`} className="btn">
              {t.catalogue}
            </Link>
            <Link href={`/${lang}`} className="btn btn-trait">
              {t.accueil}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
