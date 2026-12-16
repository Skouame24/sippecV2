import Link from 'next/link'
import Section from './Section'
import type { ReactNode } from 'react'
import { chemin, type Locale } from '@/i18n/config'

const T = {
  titre: { fr: 'Un chantier, une quantité ?', en: 'A project, a quantity?' },
  texte: {
    fr: 'Décrivez votre besoin, joignez vos plans : le service commercial vous répond sous 24 heures, en Côte d’Ivoire comme à l’export.',
    en: 'Describe what you need and attach your plans: our sales team answers within 24 hours, in Côte d’Ivoire and for export.',
  },
  devis: { fr: 'Demander un devis', en: 'Request a quote' },
}

/**
  Clôture de page : la demande de devis, seule porte d'entrée commerciale (aucun prix sur le site).
  Un panneau orange arrondi, distinct de la bande sombre du pied de page : texte et bouton principal à l'encre.
  Le bouton secondaire passé en prop est un .btn-trait.
*/
export default function BandeDevis({ lang, titre, texte, devisHref, secondaire }: { lang: Locale; titre?: string; texte?: string; devisHref?: string; secondaire?: ReactNode }) {
  return (
    <Section fond="platre" bord="courbe" sens={-1} className="pt-[clamp(72px,8vw,128px)] pb-[clamp(72px,9vw,140px)]">
      <div className="conteneur">
      <div className="grille items-end rounded-[26px] bg-orange px-[clamp(24px,4vw,64px)] py-[clamp(32px,4.4vw,72px)]">
        <h2 className="lg:col-span-6 t-section m-0 text-[clamp(2rem,3.6vw,3.4rem)]">{titre ?? T.titre[lang]}</h2>
        <div className="lg:col-span-5 lg:col-start-8 max-lg:mt-5">
          <p className="m-0 max-w-[52ch]">{texte ?? T.texte[lang]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={devisHref ?? chemin(lang, '/devis')} className="btn btn-plein">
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
