/* Champs du formulaire de réclamation, communs aux pages Garanties et Contact */
import { produits } from '@/content/catalogue'
import { localiser } from '@/content/traductions'
import { MOTIFS } from '@/content/reclamation'
import { optionsPays } from '@/lib/textes-formulaires'
import type { Locale } from '@/i18n/config'
import type { Champ } from '@/components/site/Formulaire'

export function champsReclamation(lang: Locale): Champ[] {
  const fr = lang === 'fr'
  const options = [...produits]
    .map((p) => ({ valeur: p.nom, label: localiser(p, lang).nom }))
    .sort((a, b) => a.label.localeCompare(b.label, lang))
  return [
    { nom: 'nom', label: fr ? 'Nom' : 'Last name', requis: true, autoComplete: 'family-name' },
    { nom: 'prenom', label: fr ? 'Prénom' : 'First name', autoComplete: 'given-name' },
    { nom: 'email', label: 'E-mail', type: 'email', requis: true, autoComplete: 'email' },
    { nom: 'telephone', label: fr ? 'Téléphone' : 'Phone', type: 'tel', requis: true, autoComplete: 'tel' },
    { nom: 'entreprise', label: fr ? 'Entreprise' : 'Company', autoComplete: 'organization' },
    { nom: 'pays', label: fr ? 'Pays' : 'Country', type: 'select', options: optionsPays(lang), defaut: 'Côte d’Ivoire' },
    { nom: 'ville', label: fr ? 'Ville' : 'City', autoComplete: 'address-level2' },
    { nom: 'produit', label: fr ? 'Produit concerné' : 'Product concerned', type: 'select', requis: true, options: [...options, { valeur: 'Autre', label: fr ? 'Autre produit' : 'Other product' }] },
    { nom: 'lot', label: fr ? 'Numéro de lot (BN), si vous l’avez' : 'Batch number (BN), if you have it', placeholder: 'BN…', aide: fr ? 'Imprimé sur le couvercle, l’étiquette ou le marquage du tube. Sans numéro, décrivez où et quand vous avez acheté le produit.' : 'Printed on the lid, the label or the pipe marking. Without it, say where and when you bought the product.' },
    { nom: 'motif', label: fr ? 'Motif' : 'Reason', type: 'select', requis: true, options: MOTIFS.map((m) => ({ valeur: m.valeur, label: m[lang] })) },
    { nom: 'fabrication', label: fr ? 'Date de fabrication' : 'Production date', type: 'date' },
    { nom: 'achat', label: fr ? 'Date d’achat' : 'Purchase date', type: 'date' },
    { nom: 'lieu', label: fr ? 'Lieu d’achat' : 'Where you bought it', placeholder: fr ? 'Quincaillerie, ville' : 'Shop, city', large: true },
    { nom: 'message', label: fr ? 'Décrivez le problème' : 'Describe the problem', type: 'textarea', requis: true },
    {
      nom: 'fichiers',
      label: fr ? 'Photos ou documents' : 'Photos or documents',
      type: 'file',
      multiple: true,
      accept: 'image/jpeg,image/png,image/webp,application/pdf',
      aide: fr ? 'Jusqu’à 3 fichiers, JPG, PNG, WEBP ou PDF, 4 Mo chacun.' : 'Up to 3 files, JPG, PNG, WEBP or PDF, 4 MB each.',
    },
  ]
}
