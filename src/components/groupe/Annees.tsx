/*
  Repères du groupe : une frise de dates, chacune avec sa photo et son jalon.
  Sur grand écran, les dates se lisent de gauche à droite sur une même règle ;
  sur téléphone, la frise devient verticale. Rien n'est épinglé : tout se lit en un coup d'œil.
*/
export default function Annees({ jalons, titre, sur }: { jalons: { annee: string; texte: string; image?: string }[]; titre: string; sur: string }) {
  return (
    <div className="annees">
      <header className="annees__tete">
        <p className="annees__sur">{sur}</p>
        <h2 id="titre-reperes">{titre}</h2>
      </header>
      <ol className="annees__liste">
        {jalons.map((j, k) => (
          <li key={j.annee} data-revele="" style={{ ['--i' as string]: k }}>
            {j.image && (
              <span className="annees__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={j.image} alt="" loading="lazy" decoding="async" />
              </span>
            )}
            <span className="annees__point" aria-hidden="true" />
            <span className="annees__annee num">{j.annee}</span>
            <p>{j.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
