'use client'

import type { ComponentProps } from 'react'
import { useSearchParams } from 'next/navigation'
import Formulaire from '@/components/site/Formulaire'

/*
  Formulaire de contact, service présélectionné depuis l'adresse (?service=export…).
  L'adresse est lue dans le navigateur : la page Contact reste pré-générée, donc immédiate depuis le menu.
*/
export default function FormulaireContact(props: ComponentProps<typeof Formulaire>) {
  const service = useSearchParams().get('service')
  const champs = props.champs.map((c) => (c.nom === 'service' && service && c.options?.some((o) => o.valeur === service) ? { ...c, defaut: service } : c))
  // Un autre service choisi depuis la page (liens « Écrire au service ») : le formulaire repart avec ce choix
  return <Formulaire key={service ?? ''} {...props} champs={champs} />
}
