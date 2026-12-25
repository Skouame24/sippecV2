import type { Locale } from '@/i18n/config'
import { chemin, tr } from '@/i18n/config'
import type { BlocLegal } from '@/content/legal'
import EnTete from '@/components/site/EnTete'

/** Gabarit commun des pages légales : en-tête de page sans photo, puis un bloc par rubrique */
export default function PageLegale({
  lang,
  fil,
  filLabel,
  titre,
  intro,
  blocs,
}: {
  lang: Locale
  fil: string
  filLabel: string
  titre: string
  intro: string
  blocs: BlocLegal[]
}) {
  return (
    <>
      <EnTete fil={[{ href: chemin(lang), nom: fil }, { nom: titre }]} filLabel={filLabel} titre={titre} intro={intro} />
      <section className="conteneur pb-[clamp(72px,9vw,140px)]" data-ton="clair">
        <div className="grille items-start">
          <div className="lg:col-span-8 lg:col-start-5">
            {blocs
              .map((b) => ({ ...b, lignes: b.lignes.filter((l) => l.fr) }))
              .filter((b) => b.lignes.length > 0)
              .map((b) => (
              <section key={b.titre.fr} className="border-t border-encre pt-5 pb-10 max-lg:first:border-t-0 max-lg:first:pt-0" aria-labelledby={`legal-${b.titre.fr}`}>
                <h2 id={`legal-${b.titre.fr}`} className="t-bloc m-0">
                  {tr(b.titre, lang)}
                </h2>
                <ul className="m-0 mt-4 p-0 list-none grid gap-2.5 max-w-[68ch]">
                  {b.lignes.map((l) => (
                    <li key={l.fr} className="text-[16px] leading-relaxed">
                      {tr(l, lang)}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
