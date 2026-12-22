import type { Locale } from '@/i18n/config'

/*
  Visuel d'une étape de réclamation : le produit détouré (montré entier), la photo du couvercle,
  ou la tuile du numéro R-… que reçoit chaque réclamation.
*/
export default function VisuelEtape({ e, lang }: { e: { image: string; contenir?: boolean; numero?: boolean }; lang: Locale }) {
  if (e.numero)
    return (
      <span className="visuel-etape visuel-etape--numero" aria-hidden="true">
        <small>{lang === 'fr' ? 'Votre numéro de suivi' : 'Your tracking number'}</small>
        <span>R-…</span>
        <small>{lang === 'fr' ? 'Réponse sous 72 h ouvrées' : 'Answer within 72 working hours'}</small>
      </span>
    )
  return (
    <span className={`visuel-etape${e.contenir ? ' visuel-etape--contenir' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={e.image} alt="" loading="lazy" decoding="async" />
    </span>
  )
}
