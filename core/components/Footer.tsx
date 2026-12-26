import Image from 'next/image'
import Link from 'next/link'
import Container from '@/core/components/Container'
import WhatsAppButton from '@/core/components/WhatsAppButton'
import { site } from '@/content/site'
import { t, type Locale } from '@/core/lib/i18n'

interface FooterProps {
  locale: Locale
}

export default function Footer({ locale }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-900">
      <Container className="py-14">
        <div className="grid sm:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt={site.name}
                  fill
                  sizes="48px"
                  className="object-contain rounded-full"
                />
              </span>
              <p className="font-serif text-lg text-stone-900 dark:text-stone-100 leading-tight">{site.name}</p>
            </div>
            <p className="mt-3 text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
              {site.contact.address}
            </p>
            <p className="mt-1 text-xs text-stone-400 dark:text-stone-500">
              {t(site.footer.host, locale)}
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-2">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                className="w-fit text-sm text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
              >
                {t(item.label, locale)}
              </Link>
            ))}
          </nav>

          {/* Contact + Social */}
          <div className="flex flex-col gap-2">
            <a
              href={`tel:${site.contact.phone.replace(/\s/g, '')}`}
              className="w-fit text-sm text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
            >
              {site.contact.phone}
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="w-fit text-sm text-amber-700 dark:text-amber-500 hover:underline"
            >
              {site.contact.email}
            </a>
            <WhatsAppButton locale={locale} variant="link" className="mt-0.5" />
            <div className="mt-2 flex gap-4">
              {site.social.instagram && (
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
                >
                  Instagram
                </a>
              )}
              {site.social.facebook && (
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
                >
                  Facebook
                </a>
              )}
            </div>
          </div>
        </div>

        <p className="mt-12 text-xs text-stone-500 dark:text-stone-400">
          {t(site.footer.cin, locale)}:{' '}
          {site.properties.map((p) => `${t(p.name, locale)} ${p.cin}`).join(' · ')}
        </p>

        <p className="mt-3 text-xs text-stone-400 dark:text-stone-600">
          © {new Date().getFullYear()} {site.name}. {t(site.footer.rights, locale)}.{' '}
          <Link
            href={`/${locale}/privacy`}
            className="hover:text-stone-700 dark:hover:text-stone-300 underline-offset-2 hover:underline transition-colors"
          >
            {t(site.footer.privacy, locale)}
          </Link>
          {' · '}
          <a
            href="https://webdesign.spigolatricedilambrate.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-700 dark:hover:text-stone-300 underline-offset-2 hover:underline transition-colors"
          >
            {locale === 'en' ? 'Site by Studio Web ↗' : 'Sito realizzato da Studio Web ↗'}
          </a>
        </p>
      </Container>
    </footer>
  )
}
