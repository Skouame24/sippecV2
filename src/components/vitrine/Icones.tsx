/** Icônes de la vitrine : trait de 1,6, coins arrondis, héritent de la couleur du texte */
type P = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const Fleche = ({ className = '' }: P) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base} strokeWidth={1.8}>
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
)

export const Chevron = ({ className = '' }: P) => (
  <svg viewBox="0 0 12 12" className={className} aria-hidden="true" {...base} strokeWidth={1.8}>
    <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
  </svg>
)

export const Telephone = ({ className = '' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M5 4h3.5l1.8 4.4-2.3 1.4a11 11 0 0 0 6.2 6.2l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z" />
  </svg>
)

export const Boussole = ({ className = '' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </svg>
)

export const Calcul = ({ className = '' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <rect x="5" y="3.5" width="14" height="17" rx="2.5" />
    <path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01" />
  </svg>
)

export const Palette = ({ className = '' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.4-1.3-1.8-1.3-3 0-.9.7-1.6 1.6-1.6h2.2a3.7 3.7 0 0 0 3.7-3.7C20 6.6 16.4 3.5 12 3.5Z" />
    <circle cx="7.8" cy="11.5" r="1" />
    <circle cx="10" cy="7.6" r="1" />
    <circle cx="14.6" cy="7.6" r="1" />
  </svg>
)

export const Document = ({ className = '' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M7 3.5h7l4 4v13H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5Z" />
    <path d="M13.5 3.5V8h4.5M9 12.5h6M9 16h6" />
  </svg>
)

export const Menu = ({ className = '' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.8}>
    <path d="M4 8h16M4 16h16" />
  </svg>
)

export const Croix = ({ className = '' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.8}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)
