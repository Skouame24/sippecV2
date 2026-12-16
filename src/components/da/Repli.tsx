/**
 * Image fixe d'une scène 3D, posée sous la toile : visible tant que la 3D n'est pas prête,
 * et pour de bon si le navigateur ne la charge pas (vieux téléphone, poste verrouillé).
 * Les images sont des captures de la scène, dans public/media/repli/ (ordinateur et mobile).
 */
export default function Repli({ nom, prioritaire = false }: { nom: string; prioritaire?: boolean }) {
  return (
    <picture className="repli" aria-hidden="true">
      <source media="(max-width: 1023px)" srcSet={`/media/repli/${nom}-mobile.webp`} />
      <img
        src={`/media/repli/${nom}.webp`}
        alt=""
        decoding="async"
        loading={prioritaire ? 'eager' : 'lazy'}
        fetchPriority={prioritaire ? 'high' : 'auto'}
      />
    </picture>
  )
}
