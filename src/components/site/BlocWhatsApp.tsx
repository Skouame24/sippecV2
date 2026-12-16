import { whatsapp } from '@/content/site'
import type { Locale } from '@/i18n/config'
import IconeService from './IconeService'
import Newsletter from './Newsletter'

const T = {
  fr: {
    titre: 'Les actualités sur WhatsApp',
    texte: 'Nouveaux produits, salons, conseils de chantier : suivez la chaîne SIPPEC, sans inscription.',
    cta: 'Suivre la chaîne',
    nl: { label: 'Ou recevez la lettre par e-mail', placeholder: 'Votre adresse e-mail', envoyer: 'S’inscrire', merci: 'C’est noté, à bientôt.' },
  },
  en: {
    titre: 'News on WhatsApp',
    texte: 'New products, trade fairs, site tips: follow the SIPPEC channel, no sign-up needed.',
    cta: 'Follow the channel',
    nl: { label: 'Or get the newsletter by e-mail', placeholder: 'Your e-mail address', envoyer: 'Subscribe', merci: 'Thanks, you’re on the list.' },
  },
}

/** Encart sombre : chaîne WhatsApp et lettre d'information */
export default function BlocWhatsApp({ lang }: { lang: Locale }) {
  const t = T[lang]
  return (
    <aside className="rounded-[2px] bg-encre text-platre p-[clamp(24px,2.4vw,36px)] flex flex-col">
      <IconeService id="whatsapp" className="size-8 text-[#25d366]" />
      <h2 className="t-bloc text-platre mt-5 mb-0">{t.titre}</h2>
      <p className="m-0 mt-3 text-platre/75">{t.texte}</p>
      <div className="mt-6">
        <a href={whatsapp.chaine} target="_blank" rel="noopener noreferrer" className="btn">
          {t.cta}
        </a>
      </div>
      <div className="mt-auto pt-10">
        <Newsletter lang={lang} sombre textes={t.nl} />
      </div>
    </aside>
  )
}
