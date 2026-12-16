import Link from 'next/link'
import { univers } from '@/content/catalogue'
import { contact } from '@/content/entreprise'
import { services } from '@/content/site'
import { solutions, destinations } from '@/content/solutions'
import { chemin, tr, type Locale } from '@/i18n/config'
import type { Dict } from '@/i18n/dictionaries'
import Newsletter from './Newsletter'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'
import { IconeReseau } from '@/components/da/Reseaux'
import Bord from './Bord'

const TEXTES = {
  fr: {
    appel: 'Un chantier, une question : le bon service vous répond sous 24 heures.',
    devis: 'Demander un devis',
    tout: 'Tout le métier',
    services: 'Services',
    sippec: 'SIPPEC',
    groupe: 'Le groupe',
    commercial: 'Service commercial et export',
    distributeur: 'Devenir distributeur',
    carrieres: 'Carrières',
    actualites: 'Actualités',
    contact: 'Contacts',
    catalogue: 'Catalogue complet',
    nl: 'La lettre d’information SIPPEC',
    nlPlaceholder: 'votre@email.com',
    nlEnvoyer: 'S’inscrire',
    nlMerci: 'Inscription enregistrée. Merci.',
    standard: 'Standard',
    commercialTel: 'Service commercial',
    suivre: 'Suivre SIPPEC',
    espace: 'Espace SIPPEC',
    marquage: 'SIPPEC   YOPOUGON   CÔTE D’IVOIRE   DEPUIS 2011   ISO 9001:2015   AGRÉMENT ONEP',
  },
  en: {
    appel: 'A project, a question: the right team answers within 24 hours.',
    devis: 'Request a quote',
    tout: 'The whole line',
    services: 'Services',
    sippec: 'SIPPEC',
    groupe: 'The group',
    commercial: 'Sales and export',
    distributeur: 'Become a distributor',
    carrieres: 'Careers',
    actualites: 'News',
    contact: 'Contacts',
    catalogue: 'Full catalogue',
    nl: 'The SIPPEC newsletter',
    nlPlaceholder: 'your@email.com',
    nlEnvoyer: 'Sign up',
    nlMerci: 'You are signed up. Thank you.',
    standard: 'Switchboard',
    commercialTel: 'Sales',
    suivre: 'Follow SIPPEC',
    espace: 'SIPPEC staff area',
    marquage: 'SIPPEC   YOPOUGON   CÔTE D’IVOIRE   SINCE 2011   ISO 9001:2015   ONEP APPROVED',
  },
}

const lien = 'cible text-platre/72 hover:text-platre hover:underline underline-offset-4 decoration-orange'
const titre = 'm-0 mb-4 font-titre font-semibold text-[1.3rem] leading-none text-platre flex items-center gap-2.5'

export default function SiteFooter({ lang, d }: { lang: Locale; d: Dict }) {
  const t = TEXTES[lang]
  return (
    <footer className="bg-encre text-platre trame a-bord">
      <Bord forme="courbe" className="bg-encre trame bord-pied" />
      <div className="conteneur pt-[clamp(64px,8vw,120px)] pb-12">
        <div className="grille items-end pb-14 border-b border-platre/14">
          <p className="t-section m-0 lg:col-span-7 max-w-[17ch]">{t.appel}</p>
          <div className="lg:col-span-5 max-lg:mt-10 grid gap-5">
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-5">
              <a href={`tel:${contact.standard.replace(/\s/g, '')}`} className="group">
                <span className="block text-[13.5px] text-platre/65">{t.standard}</span>
                <span className="num block text-[1.7rem] leading-tight whitespace-nowrap group-hover:text-orange">{contact.standard}</span>
              </a>
              <a href={`tel:${contact.commercial.replace(/\s/g, '')}`} className="group">
                <span className="block text-[13.5px] text-platre/65">{t.commercialTel}</span>
                <span className="num block text-[1.7rem] leading-tight whitespace-nowrap group-hover:text-orange">{contact.commercial}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={chemin(lang, '/devis')} className="btn">
                {t.devis}
              </Link>
              <a href={`mailto:${contact.email}`} className="cible font-semibold underline underline-offset-4 decoration-platre/40 hover:decoration-orange">
                {contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-[var(--gouttiere)] gap-y-12 pt-14 md:grid-cols-3 lg:grid-cols-5">
          {univers.map((u) => {
            const vus = new Set<string>()
            const cats = destinations
              .flatMap((dest) => solutions[u.id][dest.id].map((c) => ({ c, dest: dest.id })))
              .filter(({ c }) => {
                const cle = tr(c.nom, lang)
                return vus.has(cle) ? false : (vus.add(cle), true)
              })
              .slice(0, 6)
            return (
              <nav key={u.id} aria-label={tr(u.nom, lang)}>
                <p className={titre}>
                  <span aria-hidden="true" className="size-2.5 rounded-[1px]" style={{ background: COULEUR_UNIVERS[u.id] }} />
                  {tr(u.nom, lang)}
                </p>
                <ul className="m-0 p-0 list-none grid gap-2.5 pointer-coarse:gap-0 text-[15px]">
                  {cats.map(({ c, dest }) => (
                    <li key={c.id}>
                      <Link href={chemin(lang, `/solutions/${dest}#${u.id}-${c.id}`)} className={lien}>
                        {tr(c.nom, lang)}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href={chemin(lang, `/metiers/${u.id}`)} className="cible font-semibold text-platre hover:underline underline-offset-4 decoration-orange">
                      {t.tout}
                    </Link>
                  </li>
                </ul>
              </nav>
            )
          })}
          <nav aria-label={t.services}>
            <p className={titre}>{t.services}</p>
            <ul className="m-0 p-0 list-none grid gap-2.5 pointer-coarse:gap-0 text-[15px]">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={chemin(lang, s.href)} className={lien}>
                    {tr(s.nom, lang)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={chemin(lang, '/produits')} className={lien}>
                  {t.catalogue}
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label={t.sippec}>
            <p className={titre}>{t.sippec}</p>
            <ul className="m-0 p-0 list-none grid gap-2.5 pointer-coarse:gap-0 text-[15px]">
              {(
                [
                  [t.groupe, '/groupe'],
                  [t.commercial, '/contact#export'],
                  [t.distributeur, '/contact#distributeur'],
                  [t.carrieres, '/carrieres'],
                  [t.actualites, '/actualites'],
                  [t.contact, '/contact'],
                ] as const
              ).map(([nom, href]) => (
                <li key={href}>
                  <Link href={chemin(lang, href)} className={lien}>
                    {nom}
                  </Link>
                </li>
              ))}
            </ul>
            <address className="not-italic mt-6 text-[14px] leading-relaxed text-platre/65">
              {contact.adresse.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </nav>
        </div>

        <div className="grid gap-10 mt-14 pt-10 border-t border-platre/14 lg:grid-cols-12 lg:gap-[var(--gouttiere)] items-end">
          <div className="lg:col-span-5">
            <Newsletter
              lang={lang}
              sombre
              textes={{
                label: t.nl,
                placeholder: t.nlPlaceholder,
                envoyer: t.nlEnvoyer,
                merci: t.nlMerci,
              }}
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:justify-self-end">
            <p className={titre}>{t.suivre}</p>
            <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
              {contact.reseaux.map((r) => (
                <li key={r.nom}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 h-11 px-4 rounded-[3px] shadow-[inset_0_0_0_1.5px_rgb(237_239_236/0.4)] hover:bg-platre hover:text-encre font-semibold text-[15px]"
                  >
                    <IconeReseau nom={r.nom} className="size-[18px]" />
                    {r.nom}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-platre/14">
        <div className="conteneur pt-6 pb-8 grid gap-4">
          <p className="marquage m-0 whitespace-pre overflow-hidden text-ellipsis text-[clamp(11px,1.2vw,18px)] text-platre/88" aria-hidden="true">
            {t.marquage}
          </p>
          <div className="flex flex-wrap justify-between gap-3 text-[13.5px] text-platre/62">
            <span>
              © {new Date().getFullYear()} SIPPEC. {d.footer.droits}
            </span>
            <Link href={chemin(lang, '/espace-sippec')} className="cible hover:text-platre hover:underline underline-offset-4">
              {t.espace}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
