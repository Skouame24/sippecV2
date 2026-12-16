import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type T } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { univers, produits, produitsDunUnivers, famillesDunUnivers, imageProduit } from '@/content/catalogue'
import { certifications, chiffres, paysExport, jalons } from '@/content/entreprise'
import { actualites } from '@/content/actualites'
import { services } from '@/content/site'
import { localiser, FAMILLES } from '@/content/traductions'
import { cotesDe } from '@/content/cotes'
import { MUR, couchesMur } from '@/content/mur'
import { feuillesBrochure } from '@/content/brochure'
import { dateLongue } from '@/lib/dates'
import TubeMarque from '@/components/da/TubeMarque'
import Portail, { type PanneauUnivers } from '@/components/da/Portail'
import Specimen, { type ArticleSpecimen } from '@/components/da/Specimen'
import MurEclate from '@/components/da/MurEclate'
import Brochure from '@/components/da/Brochure'
import Reseaux from '@/components/da/Reseaux'
import Atelier from '@/components/site/Atelier'
import Bord from '@/components/site/Bord'
import TitreRotatif from '@/components/site/TitreRotatif'
import BoutonPause from '@/components/site/BoutonPause'
import DefileProduits, { type TuileProduit } from '@/components/site/DefileProduits'
import RecitComplexe from '@/components/site/RecitComplexe'
import { etapesComplexe } from '@/content/recit'
import Reperes from '@/components/site/Reperes'
import IntroMarquage from '@/components/site/IntroMarquage'

/** Ce que l'on fabrique : la fin du titre change (toutes ces destinations sont couvertes par le catalogue) */
const PHRASES = {
  fr: ['l’eau potable.', 'vos murs.', 'l’irrigation.', 'vos façades.', 'le forage.', 'vos plafonds.', 'l’assainissement.'],
  en: ['drinking water.', 'your walls.', 'irrigation.', 'your façades.', 'boreholes.', 'your ceilings.', 'drainage.'],
}

/** Textes de l'accueil */
const A = {
  titreDebut: { fr: 'Fabriqué en Côte d’Ivoire', en: 'Made in Côte d’Ivoire' },
  titrePour: { fr: 'pour', en: 'for' },
  pause: { fr: 'Mettre en pause', en: 'Pause' },
  lecture: { fr: 'Relancer', en: 'Play' },
  defile: { fr: 'Tous les produits SIPPEC', en: 'All SIPPEC products' },
  etapes: { fr: 'Les étapes, du complexe au chantier', en: 'The steps, from the plant to the site' },
  etapePrec: { fr: 'Étape précédente', en: 'Previous step' },
  etapeSuiv: { fr: 'Étape suivante', en: 'Next step' },
  recitPause: { fr: 'Mettre le récit en pause', en: 'Pause the story' },
  recitLecture: { fr: 'Relancer le récit', en: 'Play the story' },
  intro: {
    fr: 'Tubes PVC, PEHD et PPR, peintures Royal et Champion, plâtres et plaques Plakivoire : {n} produits sortent du complexe de Yopougon, chacun avec sa fiche technique.',
    en: 'PVC, HDPE and PPR pipes, Royal and Champion paints, plasters and Plakivoire boards: {n} products leave the Yopougon complex, each with its data sheet.',
  },
  devis: { fr: 'Demander un devis', en: 'Request a quote' },
  trouver: { fr: 'Trouver mon produit', en: 'Find my product' },
  rejouer: { fr: 'Rejouer l’impression', en: 'Print the marking again' },
  tubeLabel: {
    fr: 'Tube PVC-U pression SIPPEC de 110 mm, paroi de 6,6 mm en PN16, avec son marquage imprimé.',
    en: 'SIPPEC PVC-U pressure pipe, 110 mm, 6.6 mm wall in PN16, with its printed marking.',
  },
  diametre: { fr: 'diamètre extérieur', en: 'outside diameter' },
  paroi: {
    fr: 'paroi en\u00a0PN16 (16\u00a0bar)',
    en: 'wall in\u00a0PN16 (16\u00a0bar)',
  },
  emboiture: { fr: 'Emboîture', en: 'Socket' },
  emboitureLeg: { fr: 'pour l’assemblage', en: 'for jointing' },
  preuves: { fr: 'Certifications', en: 'Certifications' },
  delivre: { fr: 'Délivrée par', en: 'Issued by' },

  portailIntro: {
    fr: 'Plasturgie, peinture et finition : survolez un métier pour voir son produit réagir, cliquez pour ouvrir sa gamme.',
    en: 'Pipes, paint and finishing: hover over a line to see its product react, click to open its range.',
  },
  portailLegende: {
    fr: 'Les trois objets sont modélisés en 3D dans le navigateur : un tube PVC-U marqué, un seau de Royal, l’éventail des parements Plakivoire.',
    en: 'All three objects are modelled in 3D in the browser: a marked PVC-U pipe, a pail of Royal, the fan of Plakivoire faces.',
  },
  ouvrir: { fr: 'Ouvrir', en: 'Open' },
  fermer: { fr: 'Fermer', en: 'Close' },
  ouvrirUnivers: { fr: 'Ouvrir le métier', en: 'Open the line' },
  voirProduits: { fr: 'Voir les {n} produits', en: 'See the {n} products' },
  produits: { fr: 'produits', en: 'products' },

  ficheTitre: {
    fr: 'Chaque fiche donne les chiffres du chantier.',
    en: 'Every data sheet gives the figures for the job.',
  },
  ficheIntro: {
    fr: 'Rendement, formats, temps de séchage, dimensions : les cotes viennent des fiches techniques SIPPEC. Survolez une ligne pour voir le produit.',
    en: 'Coverage, pack sizes, drying times, dimensions: the figures come from SIPPEC data sheets. Hover over a row to see the product.',
  },
  catalogue: { fr: 'Tout le catalogue', en: 'The full catalogue' },


  complexeIntro: {
    fr: 'Tout ce que vend SIPPEC sort du complexe industriel de Yopougon : lignes d’extrusion, fabrication des peintures, laboratoires de contrôle et plateforme logistique. Suivez la production, de la ligne jusqu’aux pays d’export.',
    en: 'Everything SIPPEC sells comes out of the Yopougon industrial complex: extrusion lines, paint production, quality labs and the logistics platform. Follow production from the line to the export markets.',
  },
  surface: {
    fr: 'de production et de stockage',
    en: 'of production and storage',
  },
  salaries: { fr: 'salariés à Yopougon', en: 'employees in Yopougon' },
  distributeurs: {
    fr: 'distributeurs dans le réseau',
    en: 'dealers in the network',
  },
  academiciens: {
    fr: 'artisans formés par l’Académie',
    en: 'tradespeople trained by the Academy',
  },
  pays: {
    fr: 'pays : la Côte d’Ivoire et',
    en: 'countries: Côte d’Ivoire and',
  },
  photo: {
    fr: 'Le complexe industriel de Yopougon, vu du ciel.',
    en: 'The Yopougon industrial complex from the air.',
  },
  reperes: { fr: 'Repères', en: 'Milestones' },
  groupe: { fr: 'Découvrir le groupe', en: 'About the group' },

  outilsTitre: { fr: 'Les outils du chantier.', en: 'Tools for the job.' },
  outilsIntro: {
    fr: 'Choisir un produit, calculer une quantité, essayer une teinte, retrouver une fiche : sans inscription.',
    en: 'Choose a product, work out a quantity, try a colour, find a data sheet: no sign-up.',
  },

  docTitre: {
    fr: 'Le catalogue, page par page.',
    en: 'The catalogue, page by page.',
  },
  docIntro: {
    fr: 'Feuilletez un extrait du catalogue. Les {n} fiches techniques de la gamme sont en PDF, à télécharger sans inscription.',
    en: 'Leaf through an extract of the catalogue. The {n} data sheets of the range are PDFs, free to download.',
  },
  docLien: { fr: 'Fiches et certificats', en: 'Data sheets and certificates' },
  livreLabel: {
    fr: 'Extrait du catalogue, utilisez les flèches gauche et droite',
    en: 'Catalogue extract, use the left and right arrow keys',
  },
  prec: { fr: 'Page précédente', en: 'Previous page' },
  suiv: { fr: 'Page suivante', en: 'Next page' },

  actuTitre: { fr: 'Actualités', en: 'News' },
  actuTout: { fr: 'Toutes les actualités', en: 'All news' },
  suivre: { fr: 'Suivre SIPPEC', en: 'Follow SIPPEC' },
  facebook: {
    fr: 'Chantiers, nouveautés et événements',
    en: 'Projects, new products and events',
  },
  youtube: {
    fr: 'Vidéos de l’usine et des produits',
    en: 'Videos of the plant and the products',
  },
  sortie: { fr: 'Ouvre un nouvel onglet', en: 'Opens a new tab' },
} satisfies Record<string, T>

const SPECIMENS = [
  'royal-vinylique-mat',
  'royal-glycero-brillant',
  'champion-vinylique-interieur',
  'enduit-pate-77',
  'graffiato',
  'plakivoire-standard',
  'pvc-u-pression',
]

export default async function Accueil({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const t = (k: keyof typeof A) => A[k][lang]
  const p = (slug: string) => produits.find((x) => x.slug === slug)
  const href = (slug: string) => chemin(lang, `/produits/${slug}`)
  const famille = (f: string) => (lang === 'en' ? (FAMILLES[f] ?? f) : f)
  const nb = (n: number) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB')

  const panneaux: PanneauUnivers[] = univers.map((u) => {
    const n = produitsDunUnivers(u.id).length
    return {
      id: u.id,
      nom: tr(u.nom, lang),
      gamme: tr(u.sousTitre, lang),
      resume: tr(u.resume, lang),
      familles: famillesDunUnivers(u.id).map(([f]) => famille(f)),
      href: chemin(lang, `/metiers/${u.id}`),
      voir: t('voirProduits').replace('{n}', String(n)),
      total: `${n} ${t('produits')}`,
    }
  })

  const articles: ArticleSpecimen[] = SPECIMENS.flatMap((slug) => {
    const x = p(slug)
    if (!x) return []
    const l = localiser(x, lang)
    const cotes = cotesDe(x, lang, l.caracteristiques)
    return [
      {
        nom: l.nom,
        famille: l.famille,
        href: href(slug),
        image: imageProduit(x),
        valeur: cotes[0]?.[0],
        donnees: cotes,
      },
    ]
  })

  const feuilles = feuillesBrochure(lang)
  const nbFiches = produits.filter((x) => x.fiche.disponible).length

  const L = (fr: string, en: string) => (lang === 'fr' ? fr : en)

  /* Rangées du défilé : plasturgie et finition d'un côté, peintures de l'autre (produits avec visuel) */
  const tuile = (x: (typeof produits)[number]): TuileProduit[] => {
    const img = imageProduit(x)
    if (!img) return []
    const l = localiser(x, lang)
    return [{ slug: x.slug, nom: l.nom, famille: l.famille, href: href(x.slug), image: img }]
  }
  const rangees = [
    [...produitsDunUnivers('plasturgie'), ...produitsDunUnivers('finition')].flatMap(tuile),
    produitsDunUnivers('peinture').flatMap(tuile),
  ]

  /* Le récit du complexe : chaque étape s'appuie sur une donnée publiée (jalons, chiffres, certifications, pays) */
  const etapes = etapesComplexe(lang)

  return (
    <>
      <IntroMarquage passer={lang === 'fr' ? 'Passer l’intro' : 'Skip the intro'} />
      {/* ── Ouverture : le titre qui change, le tube marqué, tous les produits ─────────── */}
      <section className="pb-[clamp(96px,10vw,176px)]" aria-labelledby="titre-accueil">
        <div className="conteneur pt-[clamp(36px,5vw,84px)]">
          <TitreRotatif id="titre-accueil" debut={t('titreDebut')} pour={t('titrePour')} phrases={PHRASES[lang]} />
          <div className="grille items-end mt-[clamp(22px,2.6vw,40px)]">
            <p className="chapo m-0 lg:col-span-6">{t('intro').replace('{n}', String(produits.length))}</p>
            <div className="lg:col-span-6 max-lg:mt-6 flex flex-wrap gap-2.5 lg:justify-end">
              <Link href={chemin(lang, '/devis')} className="btn">
                {t('devis')}
              </Link>
              <Link href={chemin(lang, '/trouver')} className="btn btn-trait">
                {t('trouver')}
              </Link>
            </div>
          </div>
        </div>
        <div className="relative">
          <TubeMarque
            className="h-[clamp(320px,40vw,600px)]"
            label={t('tubeLabel')}
            rejouer={t('rejouer')}
            cotes={{
              diametre: 'Ø 110 mm',
              diametreLegende: t('diametre'),
              paroi: lang === 'fr' ? '6,6 mm' : '6.6 mm',
              paroiLegende: t('paroi'),
              emboiture: t('emboiture'),
              emboitureLegende: t('emboitureLeg'),
            }}
          />
          <BoutonPause className="absolute left-[var(--marge)] bottom-3 z-10" pause={t('pause')} lecture={t('lecture')} />
        </div>
        <div className="conteneur">
          <p className="m-0 pt-4 pb-7 petit second max-w-none">{d.hero.legende}</p>
        </div>
        <DefileProduits rangees={rangees} label={t('defile')} />
        <div className="conteneur mt-[clamp(40px,5vw,72px)]">
          <ul aria-label={t('preuves')} className="panneau m-0 p-0 list-none grid grid-cols-2 lg:grid-cols-4">
            {certifications.map((c, i) => (
              <li
                key={c.nom}
                className={`p-[clamp(16px,2vw,28px)] ${i > 0 ? 'lg:border-l' : ''} ${i % 2 ? 'max-lg:border-l' : ''} ${i > 1 ? 'max-lg:border-t' : ''} border-[var(--trait-a)]`}
              >
                <span className="num block text-[1.5rem] leading-none">{c.nom}</span>
                <span className="block mt-2 text-[14px] leading-snug">{tr(c.objet, lang)}</span>
                <span className="block text-[13px] second">
                  {t('delivre')} {c.organisme}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Portail : les trois métiers ─────────────────────────────── */}
      <section className="bg-encre text-platre trame" aria-labelledby="titre-metiers">
        <Bord forme="courbe" className="bg-encre trame" />
        <div className="conteneur pt-[clamp(56px,7vw,110px)] pb-[clamp(40px,4vw,56px)]">
          <div className="grille items-end">
            <h2 id="titre-metiers" className="t-section m-0 lg:col-span-7">
              {d.metiers.titre}
            </h2>
            <p className="m-0 lg:col-span-5 max-lg:mt-5 text-[#C9CCCC]">{t('portailIntro')}</p>
          </div>
        </div>
        <Portail
          panneaux={panneaux}
          textes={{
            ouvrir: t('ouvrir'),
            fermer: t('fermer'),
            ouvrirUnivers: t('ouvrirUnivers'),
          }}
        />
        <div className="conteneur">
          <p className="m-0 pt-5 pb-[clamp(56px,7vw,110px)] border-t border-platre/14 petit text-[#B9BDBD] max-w-[80ch]">{t('portailLegende')}</p>
        </div>
      </section>

      {/* ── Fiches cotées ───────────────────────────────────────────── */}
      <section className="bande" aria-labelledby="titre-fiches">
        <Bord forme="dents" className="bg-platre grain" />
        <div className="conteneur">
          <div className="grille items-end mb-[clamp(40px,5vw,72px)]">
            <h2 id="titre-fiches" className="t-section m-0 lg:col-span-7">
              {t('ficheTitre')}
            </h2>
            <p className="m-0 lg:col-span-5 max-lg:mt-5 second">{t('ficheIntro')}</p>
          </div>
          <div className="panneau p-[clamp(10px,1.4vw,20px)]">
            <Specimen articles={articles} />
          </div>
          <p className="mt-7 mb-0">
            <Link href={chemin(lang, '/produits')} className="btn btn-trait">
              {t('catalogue')}, {produits.length} {t('produits')}
            </Link>
          </p>
        </div>
      </section>

      {/* ── Mur éclaté ──────────────────────────────────────────────── */}
      <section className="bg-blanc bande pb-[clamp(170px,16vw,260px)]" aria-labelledby="titre-mur">
        <Bord forme="courbe" sens={-1} className="bg-blanc" />
        <div className="conteneur">
          <MurEclate textes={{ ecart: MUR.ecart[lang], label: MUR.label[lang] }} couches={couchesMur(lang)}>
            <h2 id="titre-mur" className="t-section m-0 text-[clamp(2.2rem,4vw,4rem)]">
              {MUR.titre[lang]}
            </h2>
            <p className="mt-5 mb-0 second">{MUR.intro[lang]}</p>
          </MurEclate>
        </div>
      </section>

      {/* ── Le complexe de Yopougon, raconté en étapes ──────────────── */}
      <section className="bg-encre text-platre trame bande" aria-labelledby="titre-complexe">
        <Bord forme="coulure" className="bg-encre trame" />
        <div className="conteneur pt-[clamp(24px,4vw,64px)]">
          <RecitComplexe
            etapes={etapes}
            titreId="titre-complexe"
            lang={lang}
            textes={{ etapes: t('etapes'), prec: t('etapePrec'), suiv: t('etapeSuiv'), pause: t('recitPause'), lecture: t('recitLecture') }}
          >
            <p className="m-0 text-[#C9CCCC] max-w-[48ch]">{t('complexeIntro')}</p>
            <Link href={chemin(lang, '/groupe')} className="btn btn-sur-nuit mt-7">
              {t('groupe')}
            </Link>
          </RecitComplexe>
          <div className="mt-[clamp(64px,8vw,120px)]">
            <Reperes titre={t('reperes')} jalons={jalons.map((j) => ({ annee: j.annee, texte: tr(j.texte, lang) }))} />
          </div>
        </div>
      </section>

      {/* ── Outils ──────────────────────────────────────────────────── */}
      <section className="bande" aria-labelledby="titre-outils">
        <Bord forme="courbe" className="bg-platre grain" />
        <div className="conteneur">
          <div className="grille items-end mb-[clamp(36px,4vw,56px)]">
            <h2 id="titre-outils" className="t-section m-0 lg:col-span-7">
              {t('outilsTitre')}
            </h2>
            <p className="m-0 lg:col-span-5 max-lg:mt-5 second">{t('outilsIntro')}</p>
          </div>
          <Atelier
            outils={services.map((s) => ({ id: s.id, nom: tr(s.nom, lang), texte: tr(s.texte, lang), href: chemin(lang, s.href) }))}
            image="/media/pages/sippec-academie/moments/Sippec_acadmie_BF_2.webp"
            academiciens={chiffres.academiciens}
            textes={{
              question: L('Où se trouve votre chantier ?', 'Where is your project?'),
              interieur: L('Intérieur', 'Interior'),
              exterieur: L('Extérieur', 'Exterior'),
              surface: L('Surface à peindre', 'Area to paint'),
              couches: L('Couches', 'Coats'),
              produit: L('Produit', 'Product'),
              fiche: L('Fiche technique', 'Data sheet'),
              telecharger: L('Télécharger', 'Download'),
              formes: L('artisans formés', 'tradespeople trained'),
              reponse: L('Réponse sous 72 heures ouvrées', 'Answer within 72 working hours'),
              controle: L('Chaque lot est contrôlé au laboratoire.', 'Every batch is checked in the lab.'),
            }}
          />
        </div>
      </section>

      {/* ── Catalogue feuilletable ──────────────────────────────────── */}
      <section className="bg-ivoire grain bande" aria-labelledby="titre-doc">
        <Bord forme="dents" className="bg-ivoire grain" />
        <div className="conteneur grille items-center">
          <div className="lg:col-span-4">
            <h2 id="titre-doc" className="t-section m-0 text-[clamp(2.2rem,4vw,4rem)]">
              {t('docTitre')}
            </h2>
            <p className="mt-5 mb-0 second">{t('docIntro').replace('{n}', String(nbFiches))}</p>
            <Link href={chemin(lang, '/documents')} className="btn btn-plein mt-7">
              {t('docLien')}
            </Link>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-10">
            <Brochure
              feuilles={feuilles}
              textes={{
                prec: t('prec'),
                suiv: t('suiv'),
                label: t('livreLabel'),
                etapes: lang === 'fr' ? ['Couverture', 'Pages 2 et 3', 'Page 4, dos'] : ['Cover', 'Pages 2 and 3', 'Page 4, back'],
              }}
            />
          </div>
        </div>
      </section>

      {/* ── Actualités et réseaux ───────────────────────────────────── */}
      <section className="bande" aria-labelledby="titre-actu">
        <Bord forme="courbe" sens={-1} className="bg-platre grain" />
        <div className="conteneur">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h2 id="titre-actu" className="t-section m-0">
              {t('actuTitre')}
            </h2>
            <Link href={chemin(lang, '/actualites')} className="cible lien font-semibold">
              {t('actuTout')}
            </Link>
          </div>
          <div className="grille gap-y-[var(--gouttiere)]">
            {actualites.slice(0, 3).map((a, k) => (
              <Link
                key={a.slug}
                href={chemin(lang, `/actualites/${a.slug}`)}
                className={`carte-actu ${k === 0 ? 'une lg:col-span-7 lg:row-span-2' : 'ligne lg:col-span-5'}`}
              >
                <span className={`visuel ${k === 0 ? 'aspect-[16/10]' : ''}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.image} alt="" loading="lazy" />
                </span>
                <div style={k === 0 ? { display: 'contents' } : undefined}>
                  <span className="meta">
                    <span className="puce">{tr(a.theme, lang)}</span>
                    {dateLongue(a, lang)}
                  </span>
                  <h3>{tr(a.titre, lang)}</h3>
                  {k === 0 && <p>{tr(a.chapo, lang)}</p>}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-[clamp(56px,6vw,88px)] grille items-center">
            <h3 className="t-bloc m-0 lg:col-span-4 max-lg:mb-5">{t('suivre')}</h3>
            <div className="lg:col-span-8">
              <Reseaux
                textes={{
                  facebook: t('facebook'),
                  youtube: t('youtube'),
                  sortie: t('sortie'),
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
