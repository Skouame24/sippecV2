import Link from 'next/link'

/**
  Fil d'Ariane : la dernière étape est la page courante.
  clair : sur fond encre. encre : sur un aplat d'univers (cyan, orange, béton), où l'anthracite manque de contraste.
*/
export default function Fil({ etapes, label, clair, encre }: { etapes: { href?: string; nom: string }[]; label: string; clair?: boolean; encre?: boolean }) {
  const ton = clair ? 'text-platre/72' : encre ? 'text-encre/85' : 'text-anthracite'
  const survol = clair ? 'hover:text-platre' : 'hover:text-encre'
  const courant = clair ? 'text-platre' : 'text-encre'
  return (
    <nav aria-label={label} className={`text-[14px] ${ton}`}>
      <ol className="flex flex-wrap gap-x-2 gap-y-1 pointer-coarse:gap-y-0 m-0 p-0 list-none">
        {etapes.map((e, i) => (
          <li key={i} className="flex items-center gap-2">
            {e.href ? (
              <Link href={e.href} className={`cible ${survol} underline-offset-4 hover:underline`}>
                {e.nom}
              </Link>
            ) : (
              <span aria-current="page" className={`${courant} font-semibold`}>
                {e.nom}
              </span>
            )}
            {i < etapes.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
