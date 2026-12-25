import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, tr } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { MENTIONS } from '@/content/legal'
import PageLegale from '@/components/site/PageLegale'
import { canon } from '@/lib/seo'

export async function generateMetadata({ params }: PageProps<'/[lang]/mentions-legales'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/mentions-legales'), title: tr(MENTIONS.titre, lang), description: tr(MENTIONS.intro, lang) }
}

export default async function PageMentions({ params }: PageProps<'/[lang]/mentions-legales'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  return <PageLegale lang={lang} fil={d.nav.accueilCourt} filLabel={d.nav.fil} titre={tr(MENTIONS.titre, lang)} intro={tr(MENTIONS.intro, lang)} blocs={MENTIONS.blocs} />
}
