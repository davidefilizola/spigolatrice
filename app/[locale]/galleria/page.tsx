import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { site } from '@/content/site'
import { buildPageMetadata } from '@/core/lib/metadata'
import { locales, isValidLocale, t, type Locale } from '@/core/lib/i18n'
import GalleriaContent from './GalleriaContent'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const validLocale = locale as Locale
  const seo = site.seo.pages.galleria
  return buildPageMetadata({
    locale: validLocale,
    path: '/galleria',
    title: t(seo.title, validLocale),
    description: t(seo.description, validLocale),
    image: site.properties[1].heroImage,
  })
}

export default async function GalleriaPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  return <GalleriaContent locale={locale as Locale} />
}
