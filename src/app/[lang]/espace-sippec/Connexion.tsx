'use client'

import { useActionState } from 'react'
import { connexion, type EtatConnexion } from './actions'
import { classeChamp } from '@/components/site/Formulaire'

export default function Connexion() {
  const [etat, envoyer, enCours] = useActionState<EtatConnexion, FormData>(connexion, {})
  return (
    <form action={envoyer} className="grid gap-4">
      <label htmlFor="code" className="font-medium text-[0.9375rem]">
        Code d’accès
      </label>
      <input id="code" name="code" type="password" autoComplete="current-password" required aria-invalid={!!etat.erreur} aria-describedby={etat.erreur ? 'code-err' : undefined} className={classeChamp} />
      {etat.erreur && (
        <p id="code-err" className="m-0 text-[0.8125rem] text-orange-fonce">
          {etat.erreur}
        </p>
      )}
      <button type="submit" className="btn btn-plein justify-self-start" disabled={enCours}>
        {enCours ? 'Vérification…' : 'Entrer'}
      </button>
    </form>
  )
}
