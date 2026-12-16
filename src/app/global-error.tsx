'use client' // Remplace la mise en page racine quand celle-ci échoue : elle porte ses propres <html> et <body>

import './globals.css'

export default function ErreurGlobale({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <html lang="fr">
      <body className="bg-platre text-encre">
        <title>SIPPEC : incident technique</title>
        <main className="conteneur pt-[clamp(56px,10vw,140px)] pb-[clamp(72px,9vw,140px)]">
          <div className="max-w-[46rem]">
            <h1 className="t-page m-0">Le site n’a pas pu s’afficher</h1>
            <p className="mt-6 mb-0 chapo">Un incident technique a interrompu le chargement. Réessayez dans un instant.</p>
            <p lang="en" className="mt-2 mb-0 second">
              The site could not load because of a technical incident. Please try again in a moment.
            </p>
            {error.digest && (
              <p className="mt-5 mb-0 text-[14px] second">
                Référence / Reference : <span className="num text-encre">{error.digest}</span>
              </p>
            )}
            <div className="mt-10 flex flex-wrap gap-3">
              <button type="button" onClick={() => unstable_retry()} className="btn">
                Réessayer / Try again
              </button>
              {/* Lien classique : le routeur peut être hors service ici */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/fr" className="btn btn-trait">
                Accueil
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
