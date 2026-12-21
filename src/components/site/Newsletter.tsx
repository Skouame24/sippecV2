'use client'

import { startTransition, useActionState, useId } from 'react'
import { inscrireNewsletter, type EtatFormulaire } from '@/app/[lang]/formulaires'

const initial: EtatFormulaire = { ok: false, erreurs: {} }

export default function Newsletter({ lang, textes, sombre = false }: { lang: 'fr' | 'en'; textes: { label: string; placeholder: string; envoyer: string; merci: string }; sombre?: boolean }) {
  const [etat, envoyer, enCours] = useActionState(inscrireNewsletter, initial)
  const id = `nl${useId().replace(/:/g, '')}`
  if (etat.ok) {
    return (
      <p role="status" className={`m-0 text-[15px] font-semibold ${sombre ? 'text-platre' : ''}`}>
        {textes.merci}
      </p>
    )
  }
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        startTransition(() => envoyer(fd))
      }}
      className="champ"
      data-etat={etat.erreurs.email ? 'erreur' : undefined}
    >
      <input type="hidden" name="lang" value={lang} />
      <label htmlFor={id} className={sombre ? 'text-platre' : ''}>
        {textes.label}
      </label>
      <div className="flex items-stretch gap-2">
        <span className="saisie flex-1 min-w-0">
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={textes.placeholder}
            aria-invalid={!!etat.erreurs.email}
            aria-describedby={etat.erreurs.email ? `${id}-err` : undefined}
          />
        </span>
        <button type="submit" disabled={enCours} className="btn">
          {textes.envoyer}
        </button>
      </div>
      {etat.erreurs.email && (
        <p id={`${id}-err`} className={`aide m-0 ${sombre ? '!text-[#ff9b8f]' : ''}`}>
          {etat.erreurs.email}
        </p>
      )}
    </form>
  )
}
