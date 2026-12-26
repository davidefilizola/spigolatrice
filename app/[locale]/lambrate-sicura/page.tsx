import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import Container from '@/core/components/Container'
import Section from '@/core/components/Section'
import { site } from '@/content/site'
import { buildPageMetadata } from '@/core/lib/metadata'
import { locales, isValidLocale, t, type Locale } from '@/core/lib/i18n'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

const HERO_IMAGE = '/images/quartiere/05.jpg'

/** Recensioni (già in site.ts) in cui gli ospiti parlano della zona. */
const AREA_REVIEWS = [
  { property: 'donegani', author: 'Antonio' },
  { property: 'grossich', author: 'Luciene' },
  { property: 'donegani', author: 'Elsa' },
]

interface Copy {
  metaTitle: string
  metaDescription: string
  title: string
  intro: string
  heroAlt: string
  sections: { title: string; paragraphs: string[] }[]
  reviewsTitle: string
  faqTitle: string
  faqs: { q: string; a: string }[]
  homesTitle: string
  neighbourhoodLink: string
}

const COPY: Record<Locale, Copy> = {
  it: {
    metaTitle: 'Lambrate è sicura? Com\'è davvero la zona, Milano',
    metaDescription:
      'Sì, Lambrate è una zona sicura: tanti studenti, palazzi abitati, negozi e un supermercato aperto 24 ore. Te lo racconta chi ospita qui da dieci anni.',
    title: 'Lambrate è una zona sicura?',
    intro:
      'Sì. Ospitiamo persone qui da oltre dieci anni e lo diciamo con tranquillità: Lambrate è un quartiere sicuro, abitato e pieno di vita. Ti spieghiamo perché.',
    heroAlt: 'Un locale con i tavolini all\'aperto a Lambrate',
    sections: [
      {
        title: 'È un quartiere di studenti',
        paragraphs: [
          'Accanto a Lambrate ci sono il Politecnico, con il campus Leonardo, e Città Studi, con l\'Università Statale. Durante l\'anno le strade sono piene di ragazzi, dalle lezioni del mattino alla birra della sera.',
          'Vuol dire che in giro c\'è quasi sempre qualcuno: nei bar, alle fermate del tram, davanti ai locali. In una strada frequentata si cammina tranquilli.',
        ],
      },
      {
        title: 'Le case costano molto e i palazzi sono abitati',
        paragraphs: [
          'Nelle vie dove si trovano le nostre case i prezzi sono molto alti: un appartamento ristrutturato costa intorno agli 8.000 euro al metro quadro.',
          'Ci vivono famiglie, professionisti e studenti. Non è una zona di soli uffici che si svuota la sera: le finestre sono accese e i palazzi sono vissuti tutto l\'anno.',
        ],
      },
      {
        title: 'Negozi ovunque, e un supermercato aperto di notte',
        paragraphs: [
          'In via Grossich, sotto casa, c\'è un Carrefour Express aperto fino a poco prima di mezzanotte. A Piola, una fermata di metro più in là, il Carrefour di via Spinoza è aperto 24 ore su 24.',
          'Nel giro di pochi isolati trovi anche Penny, Pam, Unes, Lidl ed Esselunga, oltre a farmacie, bar e ristoranti. Se arrivi tardi, una spesa o qualcosa da mangiare si trovano sempre. Nei giorni festivi gli orari possono cambiare.',
        ],
      },
      {
        title: 'La sera c\'è gente',
        paragraphs: [
          'Lambrate è conosciuta per i suoi birrifici: il Birrificio Lambrate ha due locali, in via Adelchi e in via Golgi. Intorno ci sono trattorie, pizzerie, cucine da tutto il mondo e posti per l\'aperitivo.',
          'È una vita di quartiere, non una zona di discoteche: si esce, si cena e poi si dorme. Molti ospiti ci scrivono proprio che è tranquilla.',
        ],
      },
      {
        title: 'La metro è vicina',
        paragraphs: [
          'Le nostre case sono a 2 minuti a piedi dalla fermata Lambrate della metro M2, la linea verde. La stazione ferroviaria è più lontana, a 6 minuti. Quando rientri la sera il tratto a piedi è breve, lungo strade abitate.',
        ],
      },
    ],
    reviewsTitle: 'Cosa scrivono gli ospiti della zona',
    faqTitle: 'Domande sulla zona',
    faqs: [
      {
        q: 'Che zona di Milano è Lambrate?',
        a: 'È nella parte est della città, nel Municipio 3, accanto a Città Studi. È servita dalla metro M2, la linea verde.',
      },
      {
        q: 'Lambrate è pericolosa di sera?',
        a: 'No. È un quartiere residenziale e universitario, con locali aperti e gente in giro.',
      },
      {
        q: 'Va bene per chi viaggia da solo o con bambini?',
        a: 'Sì. Da noi arrivano famiglie, studenti e professionisti, anche da soli. Il check-in è autonomo e Pamela risponde su WhatsApp per qualsiasi cosa.',
      },
      {
        q: 'C\'è un supermercato aperto tutta la notte?',
        a: 'Sì, il Carrefour di via Spinoza 4, a Piola: una fermata di metro da Lambrate. Quello di via Grossich chiude poco prima di mezzanotte.',
      },
    ],
    homesTitle: 'Dove dormire a Lambrate',
    neighbourhoodLink: 'Leggi la guida completa al quartiere',
  },
  en: {
    metaTitle: 'Is Lambrate safe? What the Milan area is really like',
    metaDescription:
      'Yes, Lambrate is a safe area: many students, lived-in buildings, shops and a 24-hour supermarket. Told by hosts who have welcomed guests here for ten years.',
    title: 'Is Lambrate a safe area?',
    intro:
      'Yes. We have hosted people here for more than ten years and we say it with confidence: Lambrate is a safe, lived-in and lively neighbourhood. Here is why.',
    heroAlt: 'A bar with outdoor tables in Lambrate',
    sections: [
      {
        title: 'It is a student neighbourhood',
        paragraphs: [
          'Next to Lambrate you find Politecnico, with its Leonardo Campus, and Città Studi, with Università Statale. During the year the streets are full of students, from morning classes to an evening beer.',
          'This means there is almost always someone around: in the bars, at the tram stops, outside the pubs. A busy street is a comfortable street to walk on.',
        ],
      },
      {
        title: 'Homes are very expensive and buildings are lived in',
        paragraphs: [
          'In the streets around our apartments, home prices are very high: a renovated apartment costs around 8,000 euros per square metre.',
          'Families, professionals and students live here. It is not an office area that empties at night: the lights are on and the buildings are lived in all year.',
        ],
      },
      {
        title: 'Shops everywhere, and a supermarket open all night',
        paragraphs: [
          'In Via Grossich, right by our apartments, there is a Carrefour Express open until just before midnight. In Piola, one metro stop away, the Carrefour in Via Spinoza is open 24 hours a day.',
          'Within a few blocks you also find Penny, Pam, Unes, Lidl and Esselunga, plus pharmacies, bars and restaurants. If you arrive late, you can always find groceries or something to eat. Hours may change on public holidays.',
        ],
      },
      {
        title: 'There are people around in the evening',
        paragraphs: [
          'Lambrate is known for its breweries: Birrificio Lambrate has two pubs, in Via Adelchi and Via Golgi. Around them there are trattorias, pizzerias, food from all over the world and places for aperitivo.',
          'It is neighbourhood life, not a nightclub area: people go out, have dinner and then sleep. Many guests tell us how quiet it is.',
        ],
      },
      {
        title: 'The metro is close',
        paragraphs: [
          'Our apartments are a 2-minute walk from the Lambrate stop on the M2 metro (green line). The railway station is further away, 6 minutes on foot. When you come back in the evening the walk is short, along residential streets.',
        ],
      },
    ],
    reviewsTitle: 'What guests write about the area',
    faqTitle: 'Questions about the area',
    faqs: [
      {
        q: 'Where in Milan is Lambrate?',
        a: 'It is in the east of the city, in Municipio 3, next to Città Studi. The M2 metro (green line) serves it.',
      },
      {
        q: 'Is Lambrate dangerous at night?',
        a: 'No. It is a residential and university area, with places open and people around.',
      },
      {
        q: 'Is it good for solo travellers or families?',
        a: 'Yes. Our guests are families, students and professionals, also on their own. You check in by yourself and Pamela replies on WhatsApp for anything you need.',
      },
      {
        q: 'Is there a supermarket open all night?',
        a: 'Yes, the Carrefour at Via Spinoza 4 in Piola, one metro stop from Lambrate. The one in Via Grossich closes just before midnight.',
      },
    ],
    homesTitle: 'Where to stay in Lambrate',
    neighbourhoodLink: 'Read the full neighbourhood guide',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const c = COPY[locale]
  return buildPageMetadata({
    locale,
    path: '/lambrate-sicura',
    title: c.metaTitle,
    absoluteTitle: true,
    description: c.metaDescription,
    image: HERO_IMAGE,
  })
}

export default async function LambrateSicuraPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const c = COPY[locale]

  const reviews = AREA_REVIEWS.flatMap(({ property, author }) => {
    const home = site.properties.find((p) => p.slug === property)
    const review = home?.reviews.find((r) => r.author === author)
    return home && review ? [{ home, review }] : []
  })

  return (
    <>
      {/* ─── HERO compatto ─── */}
      <section className="relative h-[50vh] sm:h-[60vh] min-h-[380px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src={HERO_IMAGE} alt={c.heroAlt} fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/85" />
        </div>
        <Container className="relative pb-10 sm:pb-16 text-white">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-amber-300 mb-3">
            {t(site.neighborhood.eyebrow, locale)}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] -tracking-tight max-w-3xl">
            {c.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl">{c.intro}</p>
        </Container>
      </section>

      {/* ─── I motivi ─── */}
      <Section className="bg-stone-50 dark:bg-stone-950">
        <Container>
          <div className="max-w-2xl mx-auto space-y-12">
            {c.sections.map((section) => (
              <article key={section.title}>
                <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 dark:text-stone-100 mb-3 leading-tight">
                  {section.title}
                </h2>
                <div className="space-y-3">
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-stone-700 dark:text-stone-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ))}
            <Link
              href={`/${locale}/quartiere`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 dark:text-amber-500 hover:underline"
            >
              {c.neighbourhoodLink}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </Container>
      </Section>

      {/* ─── Recensioni sulla zona ─── */}
      <Section className="bg-stone-100 dark:bg-stone-900">
        <Container>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 dark:text-stone-100 leading-tight mb-10 text-center">
            {c.reviewsTitle}
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {reviews.map(({ home, review }) => (
              <article
                key={review.author}
                className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl p-5"
              >
                <p className="font-medium text-stone-900 dark:text-stone-100">{review.author}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mb-3">
                  {review.date} · {t(home.name, locale)}
                </p>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed italic">
                  &ldquo;{review.text}&rdquo;
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* ─── Domande ─── */}
      <Section className="bg-stone-50 dark:bg-stone-950">
        <Container>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 dark:text-stone-100 leading-tight mb-10 text-center">
            {c.faqTitle}
          </h2>
          <div className="max-w-2xl mx-auto divide-y divide-stone-200 dark:divide-stone-800">
            {c.faqs.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-medium text-stone-900 dark:text-stone-100 mb-2">{f.q}</h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ─── Le case ─── */}
      <Section className="bg-stone-100 dark:bg-stone-900">
        <Container>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 dark:text-stone-100 leading-tight mb-10 text-center">
            {c.homesTitle}
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {site.properties.map((p) => (
              <Link
                key={p.slug}
                href={`/${locale}/case/${p.slug}`}
                className="group block bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200 dark:bg-stone-700">
                  <Image
                    src={p.cardImage}
                    alt={t(p.name, locale)}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-500 transition-colors">
                    {t(p.name, locale)}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">{t(p.tagline, locale)}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
