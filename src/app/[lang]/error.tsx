'use client' // Les limites d'erreur sont des composants client

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'

/* Page d'erreur d'une page du site : dit ce qui s'est passé et comment repartir */
const L = {
  fr: {
    titre: 'Cette page n’a pas pu s’afficher',
    texte: 'Un incident technique a interrompu son chargement. Réessayez : la plupart du temps, cela suffit. Si le problème continue, le service commercial reste joignable depuis la page Contact.',
    reessayer: 'Réessayer',
    accueil: 'Retour à l’accueil',
    contact: 'Contact',
    reference: 'Référence de l’incident, à donner au service commercial',
  },
  en: {
    titre: 'This page could not be displayed',
    texte: 'A technical incident interrupted loading. Try again: most of the time, that is enough. If the problem persists, the sales team can be reached from the Contact page.',
    reessayer: 'Try again',
    accueil: 'Back to home',
    contact: 'Contact',
    reference: 'Incident reference, to give to the sales team',
  },
}

export default function Erreur({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  const params = useParams<{ lang?: string }>()
  const lang = params?.lang === 'en' ? 'en' : 'fr'
  const t = L[lang]

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="conteneur pt-[clamp(56px,8vw,120px)] pb-[clamp(72px,9vw,140px)]">
      <div className="max-w-[46rem]">
        <p className="sur-page">SIPPEC · {lang === 'en' ? 'Error' : 'Erreur'}</p>
        <h1 className="entete-page__titre">{t.titre}</h1>
        <p className="mt-6 mb-0 chapo">{t.texte}</p>
        {error.digest && (
          <p className="mt-5 mb-0 text-[14px] second">
            {t.reference} : <span className="num text-encre">{error.digest}</span>
          </p>
        )}
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={() => unstable_retry()} className="btn">
            {t.reessayer}
          </button>
          <Link href={`/${lang}`} className="btn btn-trait">
            {t.accueil}
          </Link>
          <Link href={`/${lang}/contact`} className="btn btn-trait">
            {t.contact}
          </Link>
        </div>
      </div>
    </section>
  )
}
