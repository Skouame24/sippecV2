import { whatsapp } from '@/content/site'
import type { Locale } from '@/i18n/config'
import IconeService from './IconeService'
import Newsletter from './Newsletter'

const T = {
  fr: {
    titre: 'Les actualités sur WhatsApp',
    texte: 'Nouveaux produits, salons, conseils de chantier : suivez la chaîne SIPPEC, sans inscription.',
    cta: 'Suivre la chaîne',
    titreLettre: 'Les actualités par e-mail',
    texteLettre: 'Nouveaux produits, salons, conseils de chantier : recevez la lettre SIPPEC.',
    nl: { label: 'Votre adresse e-mail', placeholder: 'Votre adresse e-mail', envoyer: 'S’inscrire', merci: 'C’est noté, à bientôt.' },
  },
  en: {
    titre: 'News on WhatsApp',
    texte: 'New products, trade fairs, site tips: follow the SIPPEC channel, no sign-up needed.',
    cta: 'Follow the channel',
    titreLettre: 'News by e-mail',
    texteLettre: 'New products, trade fairs, site tips: get the SIPPEC newsletter.',
    nl: { label: 'Your e-mail address', placeholder: 'Your e-mail address', envoyer: 'Subscribe', merci: 'Thanks, you’re on the list.' },
  },
}

/** Encart sombre : chaîne WhatsApp et lettre d'information. Tant que le lien de la chaîne n'est pas fourni, la lettre seule. */
export default function BlocWhatsApp({ lang }: { lang: Locale }) {
  const t = T[lang]
  const chaine = !whatsapp.aConfirmer
  return (
    <aside className="rounded-[2px] bg-encre text-platre p-[clamp(24px,2.4vw,36px)] flex flex-col">
      {chaine && <IconeService id="whatsapp" className="size-8 text-[#25d366] mb-5" />}
      <h2 className="t-bloc text-platre m-0">{chaine ? t.titre : t.titreLettre}</h2>
      <p className="m-0 mt-3 text-platre/75">{chaine ? t.texte : t.texteLettre}</p>
      {chaine && (
        <div className="mt-6">
          <a href={whatsapp.chaine} target="_blank" rel="noopener noreferrer" className="btn">
            {t.cta}
          </a>
        </div>
      )}
      <div className={chaine ? 'mt-auto pt-10' : 'mt-6'}>
        <Newsletter lang={lang} sombre textes={t.nl} />
      </div>
    </aside>
  )
}
