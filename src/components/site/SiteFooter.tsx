import Link from 'next/link'
import { univers } from '@/content/catalogue'
import { ACTUALITES_PUBLIEES } from '@/content/actualites'
import { contact } from '@/content/entreprise'
import { chemin, tr, type Locale } from '@/i18n/config'
import type { Dict } from '@/i18n/dictionaries'
import Newsletter from './Newsletter'
import { LIBELLE } from '@/content/vitrine'
import { IconeReseau } from '@/components/da/Reseaux'

/*
  Pied de page simple : une marque et la lettre d'information, quatre colonnes courtes
  (produits, SIPPEC, services, contact), puis la ligne légale.
*/

const TEXTES = {
  fr: {
    baseline: 'Fabricant ivoirien de tubes, de cuves, de peintures et de plâtres, à Yopougon depuis 2011.',
    produits: 'Nos produits',
    catalogue: 'Catalogue complet',
    sippec: 'SIPPEC',
    groupe: 'Le groupe',
    actualites: 'Actualités',
    carrieres: 'Carrières',
    distributeur: 'Devenir distributeur',
    ouAcheter: 'Où acheter',
    services: 'Services',
    trouver: 'Je choisis mon produit',
    simulateur: 'Simulateur de couleurs',
    calculette: 'Calculette peinture',
    fiches: 'Fiches et certificats',
    academie: 'SIPPEC Académie',
    garanties: 'Garanties et réclamations',
    contact: 'Nous contacter',
    commercial: 'Service commercial',
    standard: 'Standard',
    reclamation: 'Faire une réclamation',
    tousContacts: 'Tous les contacts',
    nl: 'La lettre d’information SIPPEC',
    nlPlaceholder: 'votre@email.com',
    nlEnvoyer: 'S’inscrire',
    nlMerci: 'Inscription enregistrée. Merci.',
    mentions: 'Mentions légales',
    confidentialite: 'Confidentialité',
  },
  en: {
    baseline: 'Ivorian maker of pipes, tanks, paints and plasters, in Yopougon since 2011.',
    produits: 'Our products',
    catalogue: 'Full catalogue',
    sippec: 'SIPPEC',
    groupe: 'The group',
    actualites: 'News',
    carrieres: 'Careers',
    distributeur: 'Become a dealer',
    ouAcheter: 'Where to buy',
    services: 'Services',
    trouver: 'Find my product',
    simulateur: 'Colour simulator',
    calculette: 'Paint calculator',
    fiches: 'Data sheets and certificates',
    academie: 'SIPPEC Academy',
    garanties: 'Warranties and claims',
    contact: 'Contact us',
    commercial: 'Sales',
    standard: 'Switchboard',
    reclamation: 'Make a claim',
    tousContacts: 'All contacts',
    nl: 'The SIPPEC newsletter',
    nlPlaceholder: 'your@email.com',
    nlEnvoyer: 'Sign up',
    nlMerci: 'You are signed up. Thank you.',
    mentions: 'Legal notice',
    confidentialite: 'Privacy',
  },
}

export default function SiteFooter({ lang, d }: { lang: Locale; d: Dict }) {
  const t = TEXTES[lang]
  const colonnes: { titre: string; liens: [string, string][] }[] = [
    { titre: t.sippec, liens: [[t.groupe, '/groupe'], ...(ACTUALITES_PUBLIEES ? ([[t.actualites, '/actualites']] as [string, string][]) : []), [t.carrieres, '/carrieres'], [t.ouAcheter, '/ou-acheter'], [t.distributeur, '/contact#distributeur']] },
    {
      titre: t.services,
      liens: [[t.trouver, '/trouver'], [t.simulateur, '/simulateur'], [t.calculette, '/calculette'], [t.fiches, '/documents'], [t.academie, '/academie'], [t.garanties, '/garanties']],
    },
  ]

  return (
    <footer className="v-pied">
      <div className="v-conteneur">
        <div className="haut">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/marque/logo-sippec.svg" alt="SIPPEC" width={150} height={38} className="logo" />
            <p className="baseline">{t.baseline}</p>
          </div>
          <div className="lettre">
            <Newsletter lang={lang} sombre textes={{ label: t.nl, placeholder: t.nlPlaceholder, envoyer: t.nlEnvoyer, merci: t.nlMerci }} />
          </div>
        </div>

        <div className="colonnes">
          <nav aria-label={t.produits}>
            <h2>{t.produits}</h2>
            <ul>
              {univers.map((u) => (
                <li key={u.id}>
                  <Link href={chemin(lang, `/metiers/${u.id}`)}>
                    {tr(LIBELLE[u.id], lang)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={chemin(lang, '/produits')}>{t.catalogue}</Link>
              </li>
            </ul>
          </nav>
          {colonnes.map((c) => (
            <nav key={c.titre} aria-label={c.titre}>
              <h2>{c.titre}</h2>
              <ul>
                {c.liens.map(([nom, href]) => (
                  <li key={href}>
                    <Link href={chemin(lang, href)}>{nom}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2>{t.contact}</h2>
            <ul className="contacts">
              <li>
                <a href={`tel:${contact.commercial.replace(/\s/g, '')}`}>
                  <small>{t.commercial}</small>
                  <b>{contact.commercial}</b>
                </a>
              </li>
              <li>
                <a href={`tel:${contact.standard.replace(/\s/g, '')}`}>
                  <small>{t.standard}</small>
                  <b>{contact.standard}</b>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <Link href={chemin(lang, '/contact#reclamation')}>{t.reclamation}</Link>
              </li>
              <li>
                <Link href={chemin(lang, '/contact')}>{t.tousContacts}</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bas">
        <div className="v-conteneur">
          <span>
            © {new Date().getFullYear()} SIPPEC · {contact.adresse.join(', ')}. {d.footer.droits}
          </span>
          <span className="liens">
            {contact.reseaux.map((r) => (
              <a key={r.nom} href={r.url} target="_blank" rel="noopener" aria-label={r.nom}>
                <IconeReseau nom={r.nom} className="size-[18px]" />
              </a>
            ))}
            <Link href={chemin(lang, '/mentions-legales')}>{t.mentions}</Link>
            <Link href={chemin(lang, '/confidentialite')}>{t.confidentialite}</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
