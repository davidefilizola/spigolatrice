import { isValidLocale, t, type Locale } from '@/core/lib/i18n'
import { notFound } from 'next/navigation'
import { site } from '@/content/site'
import Hero from '@/templates/informative/Hero'
import Properties from '@/templates/informative/Properties'
import SocialProof from '@/templates/informative/SocialProof'
import Neighborhood from '@/templates/informative/Neighborhood'
import CTA from '@/core/components/CTA'
import FAQ from '@/core/components/FAQ'
import Contact from '@/core/components/Contact'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const validLocale = locale as Locale

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    url: `${site.url}/${validLocale}`,
    email: site.contact.email,
    telephone: site.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.address,
      postalCode: site.contact.postalCode,
      addressLocality: 'Milano',
      addressRegion: 'Lombardia',
      addressCountry: 'IT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.contact.coordinates.lat,
      longitude: site.contact.coordinates.lng,
    },
    image: `${site.url}${site.seo.ogImage}`,
    sameAs: [site.social.instagram, site.social.facebook, site.social.airbnbHost].filter(Boolean),
    priceRange: '€80–€200',
    department: site.properties.map((p) => ({
      '@type': 'LodgingBusiness',
      name: `${t(p.name, validLocale)} · ${site.name}`,
      identifier: { '@type': 'PropertyValue', propertyID: 'CIN', value: p.cin },
      url: `${site.url}/${validLocale}/case/${p.slug}`,
      image: `${site.url}${p.heroImage}`,
      priceRange: '€80–€200',
      address: {
        '@type': 'PostalAddress',
        streetAddress: p.address,
        postalCode: p.postalCode,
        addressLocality: 'Milano',
        addressRegion: 'Lombardia',
        addressCountry: 'IT',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: p.ratings.overall,
        reviewCount: p.ratings.count,
        bestRating: 5,
        worstRating: 1,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero locale={validLocale} />
      <Properties locale={validLocale} />
      <SocialProof locale={validLocale} />
      <Neighborhood locale={validLocale} />
      <CTA locale={validLocale} />
      <FAQ locale={validLocale} limit={4} />
      <Contact locale={validLocale} />
    </>
  )
}
