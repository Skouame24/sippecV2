import Link from 'next/link'
import Section from './Section'
import type { ReactNode } from 'react'
import { chemin, type Locale } from '@/i18n/config'

const T = {
  titre: { fr: 'Un chantier, une quantité\u00a0?', en: 'A project, a quantity?' },
  texte: {
    fr: 'Décrivez votre besoin, joignez vos plans : le service commercial vous répond sous 24 heures ouvrées, en Côte d’Ivoire comme à l’export.',
    en: 'Describe what you need and attach your plans: our sales team answers within 24 working hours, in Côte d’Ivoire and for export.',
  },
  devis: { fr: 'Demander un devis', en: 'Request a quote' },
  sur: { fr: 'Devis gratuit · Réponse sous 24\u00a0h ouvrées', en: 'Free quote · Answer within 24 working hours' },
  rail: { fr: 'Devis', en: 'Quote' },
}

/**
  Clôture de page : la demande de devis, seule porte d'entrée commerciale (aucun prix sur le site).
  Refonte du 20/12/2026 : plus de panneau orange, une clôture blanche et épurée comme les pages métier :
  filet encre, sur-titre orange, grand titre, texte et boutons. Le bouton secondaire passé en prop est un .btn-trait.
*/
export default function BandeDevis({ lang, titre, texte, devisHref, secondaire }: { lang: Locale; titre?: string; texte?: string; devisHref?: string; secondaire?: ReactNode }) {
  return (
    <Section fond="blanc" className="pt-[clamp(72px,8vw,128px)] pb-[clamp(72px,9vw,140px)]" data-rail={T.rail[lang]} data-ton="clair">
      <div className="conteneur">
        <div className="grille items-end border-t border-encre pt-[clamp(28px,3.4vw,48px)]" data-revele="">
          <div className="lg:col-span-7">
            <p className="sur-page">{T.sur[lang]}</p>
            <h2 className="t-section m-0 text-[clamp(2.2rem,4.4vw,4.2rem)] max-w-[16ch]">{titre ?? T.titre[lang]}</h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 max-lg:mt-6">
            <p className="m-0 max-w-[52ch] second">{texte ?? T.texte[lang]}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={devisHref ?? chemin(lang, '/devis')} className="btn btn-orange">
                {T.devis[lang]}
              </Link>
              {secondaire}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
