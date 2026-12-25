import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, tr } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { CONFIDENTIALITE } from '@/content/legal'
import PageLegale from '@/components/site/PageLegale'
import { canon } from '@/lib/seo'

export async function generateMetadata({ params }: PageProps<'/[lang]/confidentialite'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/confidentialite'), title: tr(CONFIDENTIALITE.titre, lang), description: tr(CONFIDENTIALITE.intro, lang) }
}

export default async function PageConfidentialite({ params }: PageProps<'/[lang]/confidentialite'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  return <PageLegale lang={lang} fil={d.nav.accueilCourt} filLabel={d.nav.fil} titre={tr(CONFIDENTIALITE.titre, lang)} intro={tr(CONFIDENTIALITE.intro, lang)} blocs={CONFIDENTIALITE.blocs} />
}
