/*
  Parcours guidé de réclamation dans l'assistant : une question à la fois, puis envoi au même
  enregistrement que le formulaire (numéro R-…, service qualité, 72 heures ouvrées).
  Il fonctionne sans modèle de langue : rien n'est envoyé à l'API de l'assistant.
*/
import { MOTIFS } from '@/content/reclamation'
import { paysExport } from '@/content/entreprise'
import type { Locale } from '@/i18n/config'

export type Choix = { valeur: string; label: string }

export type Etape = {
  cle: 'produit' | 'motif' | 'message' | 'lot' | 'lieu' | 'nom' | 'telephone' | 'email' | 'pays' | 'fichiers'
  question: string
  /** Texte d'exemple dans le champ de saisie */
  exemple: string
  choix?: Choix[]
  /** Réponse possible sans rien saisir (« Je n'ai pas le numéro ») */
  passer?: string
  clavier?: 'text' | 'tel' | 'email'
  autoComplete?: string
  /** Message d'erreur si la réponse ne convient pas, sinon null */
  verifier?: (s: string) => string | null
}

const chiffres = (s: string) => s.replace(/\D/g, '').length

export const TEXTES_PARCOURS = {
  fr: {
    lancer: 'Faire une réclamation guidée',
    intro:
      'Je prends votre réclamation pas à pas : une dizaine de questions courtes. Elle arrive directement au service qualité, qui vous répond sous **72 heures ouvrées**. Vous pouvez arrêter à tout moment.',
    annuler: 'Annuler la réclamation',
    annulee: 'Réclamation annulée. Rien n’a été envoyé. Je reste disponible pour vos questions.',
    photos: 'Choisir des photos',
    sansPhoto: 'Continuer sans photo',
    continuer: 'Continuer',
    fichiersRecus: (n: number) => (n > 1 ? `${n} fichiers joints` : '1 fichier joint'),
    fichiersErreur: 'Joignez au plus 3 fichiers JPG, PNG, WEBP ou PDF, de 4 Mo chacun.',
    recap: 'Voici votre réclamation. Vérifiez-la, puis envoyez-la :',
    consentement: 'En l’envoyant, vous acceptez que SIPPEC utilise ces informations pour traiter votre réclamation.',
    envoyer: 'Envoyer la réclamation',
    recommencer: 'Recommencer',
    envoi: 'Envoi en cours…',
    succes: (ref: string) =>
      `C’est envoyé. Votre réclamation porte le numéro **${ref}** : notez-le, il sert de référence si vous rappelez.\n\nLe service qualité vous répond sous 72 heures ouvrées. Gardez le produit et votre preuve d’achat.`,
    echec: 'L’envoi n’a pas abouti. Réessayez, ou appelez le service commercial au +225 27 23 50 64 58, qui transmet au service qualité.',
    corriger: 'Une information est à corriger :',
    libelles: {
      produit: 'Produit',
      motif: 'Motif',
      message: 'Problème',
      lot: 'Numéro de lot',
      lieu: 'Achat',
      nom: 'Nom',
      telephone: 'Téléphone',
      email: 'E-mail',
      pays: 'Pays',
      fichiers: 'Photos',
    },
    nonCommunique: 'non communiqué',
    aucune: 'aucune',
  },
  en: {
    lancer: 'Make a guided claim',
    intro:
      'I will take your claim step by step: about ten short questions. It goes straight to the quality team, who answer within **72 working hours**. You can stop at any time.',
    annuler: 'Cancel the claim',
    annulee: 'Claim cancelled. Nothing was sent. I am still here for your questions.',
    photos: 'Choose photos',
    sansPhoto: 'Continue without a photo',
    continuer: 'Continue',
    fichiersRecus: (n: number) => (n > 1 ? `${n} files attached` : '1 file attached'),
    fichiersErreur: 'Attach up to 3 JPG, PNG, WEBP or PDF files, 4 MB each.',
    recap: 'Here is your claim. Check it, then send it:',
    consentement: 'By sending it, you agree that SIPPEC may use this information to handle your claim.',
    envoyer: 'Send the claim',
    recommencer: 'Start again',
    envoi: 'Sending…',
    succes: (ref: string) =>
      `Sent. Your claim number is **${ref}**: keep it, it is your reference if you call us.\n\nThe quality team will answer within 72 working hours. Keep the product and your proof of purchase.`,
    echec: 'The claim could not be sent. Try again, or call the sales team on +225 27 23 50 64 58, who will pass it on to quality control.',
    corriger: 'One detail needs correcting:',
    libelles: {
      produit: 'Product',
      motif: 'Reason',
      message: 'Problem',
      lot: 'Batch number',
      lieu: 'Purchase',
      nom: 'Name',
      telephone: 'Phone',
      email: 'Email',
      pays: 'Country',
      fichiers: 'Photos',
    },
    nonCommunique: 'not given',
    aucune: 'none',
  },
}

export function etapes(lang: Locale): Etape[] {
  const fr = lang === 'fr'
  return [
    {
      cle: 'produit',
      question: fr
        ? 'Quel produit pose problème ? Donnez son nom et, si possible, son format.'
        : 'Which product is the problem? Give its name and, if you can, its size.',
      exemple: fr ? 'Ex. Royal Vinylique Mat 20 kg' : 'E.g. Royal Vinylique Mat 20 kg',
      verifier: (s) => (s.trim().length >= 2 ? null : fr ? 'Indiquez le nom du produit.' : 'Enter the product name.'),
    },
    {
      cle: 'motif',
      question: fr ? 'Qu’avez-vous constaté ?' : 'What did you notice?',
      exemple: fr ? 'Choisissez ci-dessous, ou écrivez-le' : 'Choose below, or type it',
      choix: MOTIFS.map((m) => ({ valeur: m.valeur, label: m[lang] })),
    },
    {
      cle: 'message',
      question: fr
        ? 'Décrivez le problème en quelques phrases : ce que vous voyez, depuis quand, sur quel support ou quel chantier.'
        : 'Describe the problem in a few sentences: what you see, since when, on which surface or site.',
      exemple: fr ? 'Votre description' : 'Your description',
      verifier: (s) => (s.trim().length >= 10 ? null : fr ? 'Écrivez quelques mots de plus (10 caractères au moins).' : 'Write a few more words (at least 10 characters).'),
    },
    {
      cle: 'lot',
      question: fr
        ? 'Relevez le **numéro de lot (BN)**. Il est imprimé sur le couvercle ou l’étiquette d’un seau, sur le sac, ou dans le marquage le long d’un tube, à côté des dates.'
        : 'Copy the **batch number (BN)**. It is printed on the lid or label of a bucket, on the bag, or in the marking along a pipe, next to the dates.',
      exemple: 'BN…',
      passer: fr ? 'Je n’ai pas le numéro' : 'I don’t have the number',
    },
    {
      cle: 'lieu',
      question: fr
        ? 'Où et quand l’avez-vous acheté ? Le magasin, la ville et la date, même approximative.'
        : 'Where and when did you buy it? The shop, the town and the date, even roughly.',
      exemple: fr ? 'Ex. Quincaillerie, Yopougon, novembre' : 'E.g. Hardware store, Yopougon, November',
      passer: fr ? 'Je ne sais plus' : 'I don’t remember',
    },
    {
      cle: 'nom',
      question: fr ? 'À quel nom enregistrer la réclamation ?' : 'What name should the claim be under?',
      exemple: fr ? 'Nom et prénom' : 'Full name',
      autoComplete: 'name',
      verifier: (s) => (s.trim().length >= 2 ? null : fr ? 'Indiquez votre nom.' : 'Enter your name.'),
    },
    {
      cle: 'telephone',
      question: fr
        ? 'Un numéro où le service qualité peut vous rappeler, avec l’indicatif ?'
        : 'A number where the quality team can call you back, with the country code?',
      exemple: '+225 07 00 00 00 00',
      clavier: 'tel',
      autoComplete: 'tel',
      verifier: (s) =>
        chiffres(s) >= 8 ? null : fr ? 'Indiquez un numéro avec l’indicatif, par exemple +225 07 00 00 00 00.' : 'Enter a number with the country code, for example +225 07 00 00 00 00.',
    },
    {
      cle: 'email',
      question: fr ? 'Votre adresse e-mail, pour recevoir la confirmation ?' : 'Your email address, to receive the confirmation?',
      exemple: fr ? 'nom@exemple.ci' : 'name@example.com',
      clavier: 'email',
      autoComplete: 'email',
      verifier: (s) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim()) ? null : fr ? 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.ci.' : 'Enter a valid email address, for example name@company.com.',
    },
    {
      cle: 'pays',
      question: fr ? 'Dans quel pays êtes-vous ?' : 'Which country are you in?',
      exemple: fr ? 'Choisissez ci-dessous, ou écrivez-le' : 'Choose below, or type it',
      choix: [
        { valeur: 'Côte d’Ivoire', label: 'Côte d’Ivoire' },
        ...paysExport.map((p) => ({ valeur: p.fr, label: p[lang] })),
        { valeur: 'Autre pays', label: fr ? 'Autre pays' : 'Other country' },
      ],
    },
    {
      cle: 'fichiers',
      question: fr
        ? 'Dernière étape : ajoutez des photos du produit et du défaut, avec l’étiquette si possible. Trois fichiers au plus, JPG, PNG ou PDF, 4 Mo chacun.'
        : 'Last step: add photos of the product and the defect, with the label if you can. Up to three files, JPG, PNG or PDF, 4 MB each.',
      exemple: '',
    },
  ]
}

/** Mots qui annoncent un problème sur un produit : l'assistant propose alors le parcours */
export const signaleProbleme = (s: string) =>
  /(reclam|plainte|defaut|defectu|probleme|abime|casse|fissur|fuite|cloque|ecaill|decoll|craquel|jauni|moisi|durci|ne seche pas|ne tient pas|mauvaise qualite|garanti|rembours|claim|complain|defect|faulty|broken|leak|damaged|peel|crack|warrant|refund|bad quality)/.test(
    s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(),
  )

/** Demande explicite de réclamation : le parcours démarre aussitôt */
export const demandeReclamation = (s: string) =>
  /(reclamation|reclamer|faire une plainte|porter plainte|deposer une plainte|make a claim|file a claim|complaint)/.test(
    s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(),
  )
