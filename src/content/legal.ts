/*
  Pages légales : mentions légales et confidentialité (audit du 24/12/2026, n° 11).
  Seuls les faits connus sont écrits. Ce que SIPPEC doit fournir (forme juridique, RCCM, durée de
  conservation…) s'affiche « à compléter par SIPPEC », jamais inventé : voir A-CONFIRMER.md.
*/
import type { T } from '@/i18n/config'
import { contact } from './entreprise'

export type BlocLegal = { titre: T; lignes: T[] }

const ACOMPLETER: T = { fr: 'à compléter par SIPPEC', en: 'to be supplied by SIPPEC' }
const a = (fr: string, en: string): T => ({ fr, en })
const champ = (fr: string, en: string, valeur?: string): T =>
  valeur ? { fr: `${fr}\u00a0: ${valeur}`, en: `${en}: ${valeur}` } : { fr: `${fr}\u00a0: ${ACOMPLETER.fr}`, en: `${en}: ${ACOMPLETER.en}` }

export const MENTIONS: { titre: T; intro: T; blocs: BlocLegal[] } = {
  titre: a('Mentions légales', 'Legal notice'),
  intro: a('Qui édite ce site, qui l’héberge, et à quelles conditions vous pouvez réutiliser son contenu.', 'Who publishes this site, who hosts it, and how its content may be reused.'),
  blocs: [
    {
      titre: a('Éditeur du site', 'Publisher'),
      lignes: [
        a('SIPPEC', 'SIPPEC'),
        champ('Forme juridique et capital', 'Legal form and share capital'),
        champ('RCCM', 'Trade register (RCCM)'),
        champ('Numéro de compte contribuable', 'Taxpayer number'),
        champ('Siège', 'Registered office', contact.adresse.join(', ')),
        champ('Téléphone', 'Phone', contact.standard),
        champ('E-mail', 'Email', contact.email),
        champ('Directeur de la publication', 'Publication director'),
      ],
    },
    {
      titre: a('Hébergement', 'Hosting'),
      lignes: [
        champ('Hébergeur du site en ligne', 'Host of the live site'),
        a('Version de travail actuelle : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.', 'Current working version: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States.'),
      ],
    },
    {
      titre: a('Propriété intellectuelle', 'Intellectual property'),
      lignes: [
        a(
          'Les textes, photos, vidéos, logos et marques (Royal, Champion, Prince, Plakivoire…) appartiennent à SIPPEC ou à leurs auteurs. Toute reproduction demande l’accord écrit de SIPPEC.',
          'Texts, photos, videos, logos and brands (Royal, Champion, Prince, Plakivoire…) belong to SIPPEC or to their authors. Any reproduction requires SIPPEC’s written consent.',
        ),
        a(
          'Les fiches techniques en PDF peuvent être téléchargées et transmises telles quelles, pour un chantier ou un appel d’offres.',
          'The PDF data sheets may be downloaded and shared as they are, for a project or a tender.',
        ),
      ],
    },
    {
      titre: a('Informations techniques', 'Technical information'),
      lignes: [
        a(
          'Les rendements, dosages et systèmes de pose donnés sur le site reprennent les fiches techniques. Ils ne remplacent pas les règles de l’art ni l’avis du service technique, qui reste joignable au standard.',
          'Coverage rates, mix ratios and application systems shown on the site come from the data sheets. They do not replace good building practice or the advice of the technical team, reachable through the switchboard.',
        ),
      ],
    },
  ],
}

export const CONFIDENTIALITE: { titre: T; intro: T; blocs: BlocLegal[] } = {
  titre: a('Confidentialité', 'Privacy'),
  intro: a(
    'Ce que SIPPEC fait des informations que vous donnez dans les formulaires du site, et comment les faire corriger ou effacer.',
    'What SIPPEC does with the information you give in the site’s forms, and how to have it corrected or deleted.',
  ),
  blocs: [
    {
      titre: a('Ce qui est collecté', 'What is collected'),
      lignes: [
        a('Demande de devis : nom, société, e-mail, téléphone, profil, ville ou pays, description du besoin et fichiers joints (plans, photos).', 'Quote request: name, company, email, phone, profile, city or country, description of the need and attached files (plans, photos).'),
        a('Réclamation : coordonnées, produit, numéro de lot, description du problème et photos.', 'Claim: contact details, product, batch number, description of the problem and photos.'),
        a('Candidature : coordonnées, poste visé, message et CV.', 'Job application: contact details, position, message and CV.'),
        a('Contact, SIPPEC Académie et lettre d’information : coordonnées et message, ou seulement l’e-mail pour la lettre.', 'Contact, SIPPEC Academy and newsletter: contact details and message, or only the email for the newsletter.'),
      ],
    },
    {
      titre: a('Pourquoi', 'Why'),
      lignes: [
        a(
          'Uniquement pour répondre à votre demande : établir un devis, traiter une réclamation, étudier une candidature ou vous envoyer la lettre. Rien n’est vendu ni cédé à des tiers.',
          'Only to answer your request: prepare a quote, handle a claim, review an application or send you the newsletter. Nothing is sold or passed on to third parties.',
        ),
        a(
          'Chaque demande reçoit un numéro (D-… pour un devis, R-… pour une réclamation) et n’est lue que par le service concerné : commercial, export, qualité ou ressources humaines.',
          'Each request gets a number (D-… for a quote, R-… for a claim) and is read only by the team concerned: sales, export, quality or human resources.',
        ),
      ],
    },
    {
      titre: a('L’assistant du site', 'The site assistant'),
      lignes: [
        a(
          'Les questions posées à l’assistant sont transmises à un service d’intelligence artificielle (Anthropic) pour rédiger la réponse. N’y indiquez pas d’informations personnelles : pour un devis ou une réclamation, l’assistant vous guide vers le formulaire.',
          'Questions asked to the assistant are sent to an artificial intelligence service (Anthropic) to write the answer. Do not include personal information: for a quote or a claim, the assistant guides you to the form.',
        ),
      ],
    },
    {
      titre: a('Durée de conservation', 'Retention period'),
      lignes: [champ('Demandes, réclamations et candidatures', 'Requests, claims and applications')],
    },
    {
      titre: a('Vos droits', 'Your rights'),
      lignes: [
        a(
          `La loi ivoirienne n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel vous donne un droit d’accès, de rectification, d’opposition et d’effacement. Écrivez à ${contact.email}, en rappelant votre numéro de demande si vous l’avez.`,
          `Ivorian law no. 2013-450 of 19 June 2013 on the protection of personal data gives you the right to access, correct, object to and delete your data. Write to ${contact.email}, quoting your request number if you have it.`,
        ),
        a('Vous pouvez aussi saisir l’ARTCI, l’autorité ivoirienne chargée de la protection des données.', 'You may also contact ARTCI, the Ivorian data protection authority.'),
      ],
    },
    {
      titre: a('Cookies et stockage', 'Cookies and storage'),
      lignes: [
        a(
          'Le site n’utilise ni cookie publicitaire ni outil de mesure d’audience. Le navigateur garde seulement, le temps de la visite, la conversation avec l’assistant et l’état du bouton WhatsApp.',
          'The site uses no advertising cookies and no audience measurement tool. The browser only keeps, for the length of the visit, the conversation with the assistant and the state of the WhatsApp button.',
        ),
      ],
    },
  ],
}
