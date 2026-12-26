import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Container from '@/core/components/Container'
import { site } from '@/content/site'
import { buildPageMetadata } from '@/core/lib/metadata'
import { locales, isValidLocale, type Locale } from '@/core/lib/i18n'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

const contacts = `${site.contact.email}, ${site.contact.phone}`

const COPY: Record<
  Locale,
  {
    title: string
    description: string
    updated: string
    sections: { title: string; paragraphs: string[] }[]
  }
> = {
  it: {
    title: 'Informativa privacy',
    description:
      'Quali dati raccoglie il sito Spigolatrice di Lambrate, perché li usa, chi li tratta e come puoi chiederne la cancellazione.',
    updated: 'Ultimo aggiornamento: 26 dicembre 2026',
    sections: [
      {
        title: 'Chi tratta i tuoi dati',
        paragraphs: [
          `La titolare del trattamento è Pamela Pinna, persona fisica, che gestisce gli appartamenti di Spigolatrice di Lambrate a Milano. Puoi contattarla qui: ${contacts}.`,
        ],
      },
      {
        title: 'Il modulo di contatto',
        paragraphs: [
          'Quando ci scrivi dal modulo raccogliamo nome, email e testo del messaggio. Li usiamo per risponderti e, se ti interessa, per organizzare il soggiorno. La base giuridica è la richiesta che ci fai tu, prima di un eventuale contratto (art. 6, par. 1, lett. b del GDPR).',
          'I tre campi sono obbligatori: senza non possiamo risponderti. Non usiamo questi dati per inviarti pubblicità e non li vendiamo a nessuno.',
          'Il messaggio passa da Web3Forms, un servizio di Web3Creative (India) che lo inoltra alla casella email della titolare, su Gmail (Google).',
        ],
      },
      {
        title: 'WhatsApp, telefono, email e Airbnb',
        paragraphs: [
          'Se ci contatti in questi modi, trattiamo i dati che decidi di inviarci per gli stessi motivi. WhatsApp e Airbnb trattano i tuoi dati anche per conto proprio, secondo le loro informative.',
        ],
      },
      {
        title: 'Navigazione, statistiche e cookie',
        paragraphs: [
          'Il sito è ospitato da Vercel (Stati Uniti), che per farlo funzionare tratta dati tecnici come l\'indirizzo IP. Usiamo anche Vercel Web Analytics per contare le visite in forma aggregata e senza cookie. La base giuridica è il nostro interesse a far funzionare e migliorare il sito (art. 6, par. 1, lett. f del GDPR).',
          'Il sito salva nel tuo browser solo la preferenza tra tema chiaro e scuro.',
          'La mappa nella sezione contatti è di Google Maps. Quando si carica, Google riceve il tuo indirizzo IP e può usare i propri cookie.',
        ],
      },
      {
        title: 'Dove finiscono i dati e per quanto tempo',
        paragraphs: [
          'Alcuni di questi fornitori trattano dati fuori dall\'Unione Europea, in base agli accordi sul trattamento dei dati che mettono a disposizione.',
          'Conserviamo i messaggi per il tempo necessario a risponderti e a gestire l\'eventuale soggiorno, salvo obblighi di legge più lunghi. Puoi chiederci di cancellarli in qualsiasi momento.',
        ],
      },
      {
        title: 'I tuoi diritti',
        paragraphs: [
          `Puoi chiederci di vedere, correggere, cancellare o ricevere i tuoi dati, di limitarne l'uso oppure opporti. Basta scrivere a ${site.contact.email}. Se ritieni che qualcosa non vada, puoi fare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).`,
        ],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    description:
      'What data the Spigolatrice di Lambrate website collects, why we use it, who processes it and how to ask us to delete it.',
    updated: 'Last updated: 26 December 2026',
    sections: [
      {
        title: 'Who handles your data',
        paragraphs: [
          `The data controller is Pamela Pinna, a private individual who runs the Spigolatrice di Lambrate apartments in Milan. You can reach her here: ${contacts}.`,
        ],
      },
      {
        title: 'The contact form',
        paragraphs: [
          'When you write to us through the form we collect your name, email and message. We use them to reply and, if you wish, to arrange your stay. The legal basis is your own request before a possible contract (Art. 6(1)(b) GDPR).',
          'All three fields are required: without them we cannot reply. We do not use this data for advertising and we do not sell it.',
          'Your message goes through Web3Forms, a service by Web3Creative (India), which forwards it to the controller\'s email account on Gmail (Google).',
        ],
      },
      {
        title: 'WhatsApp, phone, email and Airbnb',
        paragraphs: [
          'If you contact us this way, we use the data you choose to send for the same reasons. WhatsApp and Airbnb also process your data on their own behalf, under their own policies.',
        ],
      },
      {
        title: 'Browsing, statistics and cookies',
        paragraphs: [
          'The website is hosted by Vercel (United States), which processes technical data such as your IP address to make it work. We also use Vercel Web Analytics to count visits in aggregate form and without cookies. The legal basis is our interest in running and improving the website (Art. 6(1)(f) GDPR).',
          'The website only saves your light or dark theme preference in your browser.',
          'The map in the contact section comes from Google Maps. When it loads, Google receives your IP address and may use its own cookies.',
        ],
      },
      {
        title: 'Where data goes and for how long',
        paragraphs: [
          'Some of these providers process data outside the European Union, under the data processing agreements they make available.',
          'We keep messages for as long as we need to reply and manage your stay, unless the law requires longer. You can ask us to delete them at any time.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          `You can ask to see, correct, delete or receive your data, limit its use or object to it. Just write to ${site.contact.email}. If you think something is wrong, you can complain to the Italian data protection authority (garanteprivacy.it).`,
        ],
      },
    ],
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
  return buildPageMetadata({ locale, path: '/privacy', title: c.title, description: c.description })
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const c = COPY[locale]

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28">
      <Container>
        <article className="max-w-2xl">
          <h1 className="font-serif text-4xl sm:text-5xl text-stone-900 dark:text-stone-100 leading-[1.05] -tracking-tight">
            {c.title}
          </h1>
          <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">{c.updated}</p>

          {c.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="font-serif text-2xl text-stone-900 dark:text-stone-100 mb-3">{section.title}</h2>
              <div className="space-y-3">
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-stone-700 dark:text-stone-300 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </article>
      </Container>
    </div>
  )
}
