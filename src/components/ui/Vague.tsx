/**
 * Bord ondulé entre deux sections, repris de la vague de sippec.ci.
 * Se place en bas d'une section : la couleur est celle de la section suivante.
 */
export default function Vague({ couleur, className = '', inverse = false }: { couleur: string; className?: string; inverse?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 w-full h-[clamp(28px,4vw,64px)] ${inverse ? 'top-0 rotate-180' : 'bottom-0'} ${className}`}
    >
      <path d="M0 40 C 180 4, 360 4, 540 30 S 900 70, 1080 40 S 1320 8, 1440 26 L 1440 72 L 0 72 Z" fill={couleur} />
    </svg>
  )
}
