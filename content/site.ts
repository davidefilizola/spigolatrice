import { fotoCase } from './foto'

/**
 * Unica fonte di verità del sito Spigolatrice di Lambrate.
 * Tre appartamenti in affitto breve a Milano, quartiere universitario Lambrate.
 */
export const site = {
  // ─── Identità ────────────────────────────────────────────────
  name: 'Spigolatrice di Lambrate',
  shortName: 'Spigolatrice',
  url: 'https://spigolatricedilambrate.com',

  // ─── Contatti ────────────────────────────────────────────────
  contact: {
    email: 'pamelapinna79@gmail.com',
    phone: '+39 339 4467784',
    address: 'Piazza Donegani, Milano',
    postalCode: '20133',
    coordinates: { lat: 45.4845, lng: 9.2392 },
    whatsappMessage: {
      it: 'Ciao Pamela! Ti scrivo dal sito spigolatricedilambrate.com, vorrei informazioni sugli appartamenti.',
      en: "Hi Pamela! I'm writing from spigolatricedilambrate.com, I'd like info about the apartments.",
    },
  },

  // ─── Social ──────────────────────────────────────────────────
  social: {
    instagram: '',
    facebook: '',
    airbnbHost: 'https://www.airbnb.it/users/show/556885153',
  },

  // ─── SEO ─────────────────────────────────────────────────────
  seo: {
    keywords: [
      'affitti brevi milano',
      'appartamenti milano lambrate',
      'spigolatrice di lambrate',
      'casa vacanze milano',
      'milano quartiere universitario',
      'milan short term rental',
      'milan apartments lambrate',
      'lambrate apartments',
      'airbnb lambrate',
      'milano politecnico alloggio',
    ],
    ogImage: '/images/logo-og.png',
    // Titolo e descrizione delle pagine interne nei risultati di ricerca.
    // Quelli delle case stanno dentro ogni property (campo `seo`).
    pages: {
      galleria: {
        title: { it: 'Foto degli appartamenti a Lambrate', en: 'Photos of our Lambrate apartments' },
        description: {
          it: 'Le foto dei tre appartamenti a Milano Lambrate: camere, cucine, bagni, la terrazza di Casa Grossich e il balcone di Casa Buschi.',
          en: 'Photos of our three apartments in Milan Lambrate: bedrooms, kitchens, bathrooms, the Grossich terrace and the Buschi balcony.',
        },
      },
      quartiere: {
        title: { it: 'Lambrate, Milano: che zona è? Guida al quartiere', en: 'Lambrate, Milan: what is the area like? Local guide' },
        description: {
          it: 'Com\'è la zona Lambrate a Milano: sicurezza, metro M2, aeroporti, supermercati, locali, Politecnico e Fuorisalone, raccontati da chi ospita in zona.',
          en: 'What Lambrate in Milan is like: safety, M2 metro, airports, supermarkets, bars, Politecnico and Design Week, told by your local hosts.',
        },
      },
      faq: {
        title: { it: 'Check-in, metro, parcheggio: le FAQ', en: 'Check-in, metro, parking: FAQ' },
        description: {
          it: 'Orari di check-in e check-out, metro, aeroporti, parcheggio, animali, bambini e pagamenti: le risposte sui nostri appartamenti a Milano Lambrate.',
          en: 'Check-in and check-out times, metro, airports, parking, pets, children and payments: answers about our apartments in Milan Lambrate.',
        },
      },
    },
  },

  // ─── Navigazione ─────────────────────────────────────────────
  nav: [
    { href: '#case', label: { it: 'Le Case', en: 'Apartments' } },
    { href: '#chi-siamo', label: { it: 'Recensioni', en: 'Reviews' } },
    { href: '/quartiere', label: { it: 'Quartiere', en: 'Neighbourhood' } },
    { href: '/galleria', label: { it: 'Galleria', en: 'Gallery' } },
    { href: '/faq', label: { it: 'FAQ', en: 'FAQ' } },
    { href: '#contatti', label: { it: 'Contatti', en: 'Contact' } },
  ],

  // ─── Hero ────────────────────────────────────────────────────
  hero: {
    eyebrow: { it: 'Affitti brevi a Milano · Lambrate', en: 'Short-term stays in Milan · Lambrate' },
    title: {
      it: 'Tre case nel cuore universitario di Milano',
      en: "Three homes in Milan's university heart",
    },
    subtitle: {
      it: 'Spigolatrice di Lambrate è una piccola realtà di affitti brevi gestita con cura da Pamela. Tre appartamenti, lo stesso quartiere vivo a due passi dalla metro, a dieci minuti dal Duomo.',
      en: 'Spigolatrice di Lambrate is a small short-stay rental gently hosted by Pamela. Three apartments, the same lively neighbourhood two minutes from the metro, ten minutes from the Duomo.',
    },
    image: '/images/case/donegani/28.jpg',
    cta: { it: 'Contattaci', en: 'Contact us' },
  },

  // ─── About ───────────────────────────────────────────────────
  about: {
    eyebrow: { it: 'Chi siamo', en: 'Who we are' },
    title: { it: 'Tre case, una sola cura per gli ospiti', en: 'Three homes, one care for guests' },
    image: '/images/case/donegani/02.jpg',
    body: [
      {
        it: 'Spigolatrice di Lambrate nasce dalla passione di Pamela per la sua città e per l\'accoglienza. Da oltre dieci anni accompagniamo viaggiatori, studenti, famiglie e professionisti che visitano Milano: oggi gestiamo tre appartamenti, tutti nel quartiere universitario di Lambrate, ciascuno con la sua personalità.',
        en: "Spigolatrice di Lambrate was born from Pamela's love for her city and for hospitality. For more than ten years we have hosted travellers, students, families and professionals visiting Milan. Today we run three apartments, all in Milan's Lambrate university district — each with its own personality.",
      },
      {
        it: 'Tre case "amate dagli ospiti" su Airbnb, con valutazioni medie tra 4,92 e 4,98 stelle. La differenza la fa l\'attenzione ai dettagli: check-in flessibile, comunicazione in tempo reale, case sempre pulite e attrezzate con tutto il necessario.',
        en: 'Three "Guest Favorite" homes on Airbnb, with average ratings between 4.92 and 4.98. The difference is in the details: flexible check-in, real-time communication, spotless homes equipped with everything you need.',
      },
    ],
  },

  // ─── Quartiere (condiviso fra le 3 case) ─────────────────────
  neighborhood: {
    eyebrow: { it: 'Lambrate · Milano', en: 'Lambrate · Milan' },
    title: { it: 'Un quartiere vivo, sicuro e ben collegato', en: 'A lively, safe and well-connected neighbourhood' },
    intro: {
      it: 'Lambrate è il quartiere universitario di Milano: vivace ma silenzioso quando serve, sicuro a tutte le ore, pieno di servizi sotto casa e a due passi dai principali punti di interesse della città.',
      en: 'Lambrate is the university district of Milan: lively but quiet when needed, safe at all hours, full of amenities on your doorstep and just steps from the city\'s main highlights.',
    },
    body: [
      {
        it: 'Tutte e tre le case si trovano nel quartiere universitario di Lambrate, una delle aree più vivaci di Milano: sicuro, ben servito, pieno di negozi, supermercati, ristoranti, bar e farmacie. Il supermercato Carrefour sotto casa è aperto dalle 7 a mezzanotte.',
        en: "All three apartments are in Milan's Lambrate university district — one of the city's liveliest, safest and best-served areas, full of shops, supermarkets, restaurants, bars and pharmacies. The Carrefour supermarket nearby is open 7 a.m. to midnight.",
      },
      {
        it: 'A due minuti a piedi dalla metropolitana M2 (linea verde) e a sei dalla stazione FS di Lambrate: Piazza Duomo è a dieci minuti, la Stazione Centrale a dieci minuti, l\'aeroporto di Linate raggiungibile con un bus diretto.',
        en: 'Two minutes on foot to the M2 metro (green line) and six to the Lambrate railway station: ten minutes to Piazza Duomo, ten minutes to Milano Centrale, and a direct bus to Linate airport.',
      },
      {
        it: 'A pochi passi: Politecnico di Milano Campus Leonardo, Università Statale, CNR, East Market e Fuori Salone di via Ventura, Istituto Nazionale dei Tumori, Istituto Neurologico Besta, Istituto Clinico Città Studi. L\'auto non serve, ma se l\'avete c\'è un parcheggio custodito sotto casa.',
        en: 'A short walk away: Politecnico di Milano Leonardo Campus, Università Statale, CNR, East Market and Fuori Salone in Via Ventura, Istituto Nazionale dei Tumori, Istituto Neurologico Besta, Istituto Clinico Città Studi. You won\'t need a car — but if you have one, there\'s a guarded car park downstairs.',
      },
    ],
    // Feature compatte mostrate in home (Neighborhood section)
    features: [
      {
        icon: '🚇',
        title: { it: 'Super collegato', en: 'Well connected' },
        text: {
          it: 'Metro M2 a 2 minuti, stazione FS Lambrate a 6 minuti, dieci minuti a Piazza Duomo e dieci alla Stazione Centrale.',
          en: 'M2 metro 2 minutes away, Lambrate FS station 6 minutes, ten minutes to Piazza Duomo and ten to Milano Centrale.',
        },
      },
      {
        icon: '✈️',
        title: { it: 'Tutti e tre gli aeroporti', en: 'All three airports' },
        text: {
          it: 'Linate in ~15 min con bus diretto, Malpensa in ~50 min col Malpensa Express, Bergamo Orio in ~1h15.',
          en: 'Linate in ~15 min by direct bus, Malpensa in ~50 min via Malpensa Express, Bergamo Orio in ~1h15.',
        },
      },
      {
        icon: '🛒',
        title: { it: 'Servizi sotto casa', en: 'Everything at your doorstep' },
        text: {
          it: 'Supermercato Carrefour aperto dalle 7 a mezzanotte, farmacie, negozi, bar e ristoranti a pochi passi.',
          en: 'Carrefour supermarket open 7 a.m. to midnight, pharmacies, shops, bars and restaurants just steps away.',
        },
      },
      {
        icon: '🎓',
        title: { it: 'Cuore universitario', en: 'University heart' },
        text: {
          it: 'A piedi raggiungi Politecnico Campus Leonardo, Università Statale Città Studi e il CNR.',
          en: 'Walking distance to Politecnico Leonardo Campus, Università Statale Città Studi and the CNR.',
        },
      },
      {
        icon: '🌳',
        title: { it: 'Vivace e tranquillo', en: 'Lively yet quiet' },
        text: {
          it: 'Aperitivi, design week (Fuori Salone di via Ventura), East Market: tutto qui. E case silenziose quando torni a dormire.',
          en: 'Aperitivi, design week (Fuori Salone in Via Ventura), East Market: it all happens here. And homes that are quiet when you come back to sleep.',
        },
      },
      {
        icon: '🏥',
        title: { it: 'Strutture sanitarie', en: 'Healthcare' },
        text: {
          it: 'A due passi dall\'Istituto Nazionale dei Tumori, Istituto Neurologico Besta e Istituto Clinico Città Studi.',
          en: 'Steps away from Istituto Nazionale dei Tumori, Istituto Neurologico Besta and Istituto Clinico Città Studi.',
        },
      },
    ],
    // Gallery del quartiere: 6 foto locali (01-06) + 6 Wikimedia Commons (07-12).
    // Le attribuzioni Wikimedia sono in public/images/quartiere/credits.json.
    gallery: [
      { src: '/images/quartiere/01.jpg', alt: 'Stazione Lambrate FS',                      width: 1280, height: 720, layout: 'full' as const, caption: { it: 'Stazione FS Lambrate, a 6 minuti dalle case', en: 'Lambrate FS station, 6 minutes from the apartments' } },
      { src: '/images/quartiere/13.jpg', alt: 'Piazza Leonardo da Vinci · Politecnico di Milano', width: 1280, height: 960, layout: 'full' as const, caption: { it: 'Piazza Leonardo da Vinci · Politecnico di Milano', en: 'Piazza Leonardo da Vinci · Politecnico di Milano' } },
      { src: '/images/quartiere/03.jpg', alt: 'Ingresso M2 Lambrate',                       width: 800,  height: 1200, layout: 'tall' as const, caption: { it: 'Ingresso metropolitana M2 Lambrate', en: 'M2 metro entrance, Lambrate' } },
      { src: '/images/quartiere/07.jpg', alt: 'Politecnico di Milano · Campus Leonardo',    width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Politecnico di Milano · Campus Leonardo', en: 'Politecnico di Milano · Leonardo Campus' } },
      { src: '/images/quartiere/05.jpg', alt: 'Locale del quartiere con dehor',              width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Locali e dehor a Lambrate', en: 'Bars and outdoor seating in Lambrate' } },
      { src: '/images/quartiere/04.jpg', alt: 'Fermata bus Airport Express',                 width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Bus diretto per Linate dalla porta di casa', en: 'Direct bus to Linate from the doorstep' } },
      { src: '/images/quartiere/08.jpg', alt: 'Piazza Leonardo da Vinci',                    width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Piazza Leonardo da Vinci', en: 'Piazza Leonardo da Vinci' } },
      { src: '/images/quartiere/09.jpg', alt: 'Chiesa SS. Nome di Maria, Lambrate',          width: 800,  height: 1200, layout: 'tall' as const, caption: { it: 'Chiesa del SS. Nome di Maria, Lambrate', en: 'Church of the Holy Name of Mary, Lambrate' } },
      { src: '/images/quartiere/06.jpg', alt: 'Strada di Lambrate',                          width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Vita di quartiere', en: 'Neighbourhood life' } },
      { src: '/images/quartiere/10.jpg', alt: 'Piazza Vigili del Fuoco',                     width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Piazza Vigili del Fuoco', en: 'Piazza Vigili del Fuoco' } },
      { src: '/images/quartiere/02.jpg', alt: 'Stazione Lambrate FS · frontale',             width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Stazione FS Lambrate', en: 'Lambrate railway station' } },
      { src: '/images/quartiere/11.jpg', alt: 'Edificio storico del Politecnico',            width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Politecnico · edificio storico', en: 'Politecnico · historical building' } },
      { src: '/images/quartiere/12.jpg', alt: 'Tram in centro Milano',                       width: 1200, height: 900, layout: 'half' as const, caption: { it: 'Tram per il centro', en: 'Tram to the centre' } },
    ],
  },

  // ─── Social proof (recensioni + post-it) ─────────────────────
  // Mostra rating aggregati delle 3 case + 4 recensioni hand-picked (varietà di lingue)
  // + mosaico di post-it scritti a mano lasciati dagli ospiti
  socialProof: {
    eyebrow: { it: 'Amati dagli ospiti', en: 'Guest favourites' },
    title: { it: '3 case, oltre 350 recensioni', en: '3 homes, over 350 reviews' },
    intro: {
      it: 'Le nostre tre case sono tra le più apprezzate di Airbnb a Milano. Quello che ci rende felici, però, sono i biglietti che gli ospiti lasciano sul muro.',
      en: 'Our three homes are among Airbnb\'s top-rated in Milan. What makes us happy, though, are the handwritten notes guests leave on the wall.',
    },
    // Selezione: 4 recensioni mix di lingue (IT, EN, PT, DE)
    featuredReviews: [
      { property: 'donegani' as const, author: 'Arianna' },
      { property: 'donegani' as const, author: 'Michelle' },
      { property: 'grossich' as const, author: 'Luciene' },
      { property: 'donegani' as const, author: 'Christiane' },
    ],
    postit: [
      { src: '/images/postit/01.jpg', alt: { it: 'Biglietti di ringraziamento lasciati dagli ospiti', en: 'Thank-you notes left by guests' }, tilt: -3 },
      { src: '/images/postit/02.jpg', alt: { it: 'Biglietto di ringraziamento di Veena e Venkat', en: 'Thank-you note from Veena and Venkat' }, tilt: 2  },
      { src: '/images/postit/03.jpg', alt: { it: 'Biglietto di un ospite per la Superhost', en: 'Guest note for the Superhost' }, tilt: -2 },
      { src: '/images/postit/04.jpg', alt: { it: 'Biglietto di una famiglia con il disegno di un bambino', en: 'Family note with a child\'s drawing' }, tilt: 4  },
    ],
    ctaLabel: { it: 'Leggi tutte le recensioni su Airbnb', en: 'Read all reviews on Airbnb' },
  },

  // ─── Le tre case ─────────────────────────────────────────────
  // Ogni Property è una pagina dedicata in /[locale]/case/[slug]
  properties: [
    // ─── DONEGANI ──────────────────────────────────────────────
    {
      slug: 'donegani',
      name: { it: 'Casa Donegani', en: 'Donegani Apartment' },
      address: 'Piazza Donegani, Milano',
      postalCode: '20133',
      cin: 'IT015146C26UM87T2O',
      airbnbUrl: 'https://airbnb.com/h/spigolatrice3',
      seo: {
        title: { it: 'Appartamento a Lambrate per 4, zona Politecnico | Casa Donegani', en: 'Milan apartment near Politecnico, sleeps 4 | Donegani' },
        description: {
          it: 'Appartamento di 50 mq in Piazza Donegani, Milano: camera grande, cucina abitabile, WiFi, self check-in. Fino a 4 ospiti.',
          en: '50 sqm renovated apartment in Piazza Donegani, Milan: large bedroom, eat-in kitchen, Wi-Fi, self check-in. Sleeps up to 4.',
        },
      },
      cardImage: '/images/case/donegani/01.jpg',
      heroImage: '/images/case/donegani/02.jpg',
      tagline: {
        it: 'Ristrutturato da poco, accogliente, ideale per coppie e piccole famiglie.',
        en: 'Recently renovated, cosy, ideal for couples and small families.',
      },
      features: {
        guests: 4,
        bedrooms: 1,
        beds: { it: '1 camera grande fino a 4 persone', en: '1 large bedroom up to 4 people' },
        bathrooms: 1,
        sqm: 50 as number | undefined,
        outdoor: undefined as { it: string; en: string } | undefined,
      },
      amenities: [
        { it: 'WiFi', en: 'Wi-Fi' },
        { it: 'Lavatrice', en: 'Washing machine' },
        { it: 'Asciugatrice', en: 'Dryer' },
        { it: 'Riscaldamento', en: 'Heating' },
        { it: 'Ventilatori a soffitto', en: 'Ceiling fans' },
        { it: 'Lavastoviglie', en: 'Dishwasher' },
        { it: 'Cucina attrezzata', en: 'Fully equipped kitchen' },
        { it: 'Asciugamani e lenzuola', en: 'Towels and linens' },
        { it: 'Ascensore', en: 'Elevator' },
      ],
      longDescription: [
        {
          it: 'Cinquanta metri quadri ristrutturati da poco da un architetto, in un palazzo con ascensore. È la casa giusta per una coppia, una famiglia piccola o chi viene a Milano per studio o lavoro.',
          en: 'Fifty square metres recently renovated by an architect, in a building with a lift. It suits a couple, a small family or anyone coming to Milan for study or work.',
        },
        {
          it: 'La camera è grande e ha due zone: il letto matrimoniale in ferro battuto e, accanto alla finestra, un divano letto per altre due persone. Ci si dorme fino in quattro. Ci sono anche l\'armadio con specchio, la TV e il ventilatore a soffitto.',
          en: 'The bedroom is large and has two areas: a wrought-iron double bed and, by the window, a daybed for two more people. It sleeps up to four. There is also a wardrobe with mirror, a TV and a ceiling fan.',
        },
        {
          it: 'La cucina è abitabile, con tavolo da pranzo, piano cottura, microonde, frigorifero e lavastoviglie. Puoi cucinare e mangiare con calma, senza cercare un ristorante ogni sera.',
          en: 'The eat-in kitchen has a dining table, hob, microwave, fridge and dishwasher. You can cook and eat at your own pace, without looking for a restaurant every night.',
        },
        {
          it: 'Il bagno ha la doccia con finestra. In casa trovi lavatrice e asciugatrice, e già pronti asciugamani, lenzuola, coperte, sapone e bagnoschiuma.',
          en: 'The bathroom has a shower with a window. There is a washing machine and a dryer, and you will find towels, sheets, blankets, soap and shower gel ready for you.',
        },
      ],
      // Testo della sezione "La zona", scritto per questa casa.
      area: {
        title: { it: 'A piedi dal Politecnico e da Città Studi', en: 'Walk to Politecnico and Città Studi' },
        body: [
          {
            it: 'Piazza Donegani è tra la stazione di Lambrate e Città Studi. A piedi arrivi al Politecnico, Campus Leonardo, all\'Università Statale e al CNR: è comoda per studenti, ricercatori e per chi viene per un esame o un convegno.',
            en: 'Piazza Donegani sits between Lambrate station and Città Studi. You can walk to Politecnico\'s Leonardo Campus, Università Statale and the CNR, which makes it handy for students, researchers and anyone here for an exam or a conference.',
          },
          {
            it: 'Sono vicini anche l\'Istituto Nazionale dei Tumori, l\'Istituto Neurologico Besta e l\'Istituto Clinico Città Studi. Se accompagni un familiare per una visita, qui hai una cucina, una lavatrice e orari liberi.',
            en: 'Istituto Nazionale dei Tumori, Istituto Neurologico Besta and Istituto Clinico Città Studi are also nearby. If you are with a relative for a medical visit, here you have a kitchen, a washing machine and no fixed hours.',
          },
          {
            it: 'La metro M2 di Lambrate è a due minuti e Piazza Duomo a dieci. Intorno trovi supermercati, farmacie, bar e ristoranti.',
            en: 'The Lambrate M2 metro is two minutes away and Piazza Duomo ten. Supermarkets, pharmacies, bars and restaurants are all around.',
          },
        ],
      },
      ratings: {
        overall: 4.98,
        count: 116,
        topPercent: 1,
        breakdown: { cleanliness: 5.0, accuracy: 5.0, checkin: 5.0, communication: 5.0, location: 4.9, value: 5.0 },
      },
      reviews: [
        {
          author: 'Arianna',
          location: '',
          date: 'Aprile 2026',
          text: "Pamela è una persona d'oro davvero, mi ha mandato tutti i dettagli per il self check-in e ha avuto premura che tutto fosse perfetto, rimanendo a disposizione durante il mio soggiorno.",
        },
        {
          author: 'Antonio',
          location: '',
          date: 'Novembre 2025',
          text: 'Appartamento pulito e ben organizzato in zona tranquilla dove è possibile trovare tutto nelle vicinanze. Metro linea verde ad un passo. Host gentile e disponibile. Super!',
        },
        {
          author: 'Michelle',
          location: 'Los Angeles, California',
          date: 'Marzo 2026',
          text: "This was our last stop on our trip and I'm glad it was! Plenty of space to organize ourselves for packing in this lovely apartment. There's an on-site elevator which was incredibly helpful.",
        },
        {
          author: 'Elsa',
          location: '',
          date: 'Aprile 2026',
          text: "Nous avons passé deux nuits chez Pamela. Le logement est très bien, fonctionnel, très propre et très confortable. Le quartier est calme et le métro à proximité.",
        },
        {
          author: 'Christiane',
          location: '',
          date: 'Aprile 2026',
          text: 'Kommunikation war ganz easy und unkompliziert, flexibler Check-in sehr praktisch. Die Gegend hatte eine gute Atmosphäre — ruhig aber zwischendurch auch viel los.',
        },
      ],
      // Tutte le foto della casa, in ordine narrativo. Layout per la pagina /galleria
      gallery: buildGallery('donegani'),
    },

    // ─── GROSSICH ──────────────────────────────────────────────
    {
      slug: 'grossich',
      name: { it: 'Casa Grossich', en: 'Grossich Apartment' },
      address: 'Via Grossich, Milano',
      postalCode: '20131',
      cin: 'IT015146C2HYBSXS34',
      airbnbUrl: 'https://airbnb.com/h/spigolatrice2',
      seo: {
        title: { it: 'Appartamento con terrazza a Lambrate, 5 ospiti | Casa Grossich', en: 'Milan apartment with terrace, sleeps 5 | Grossich, Lambrate' },
        description: {
          it: '65 mq, due camere e grande terrazza in Via Grossich, Milano Lambrate. Aria condizionata, lavastoviglie. Fino a 5 ospiti.',
          en: '65 sqm, two bedrooms and a large terrace in Via Grossich, Milan Lambrate. Air conditioning, dishwasher. Sleeps up to 5.',
        },
      },
      cardImage: '/images/case/grossich/01.jpg',
      heroImage: '/images/case/grossich/02.jpg',
      tagline: {
        it: 'Due camere, grande terrazzo, fino a cinque ospiti. Silenziosa e luminosa.',
        en: 'Two bedrooms, large terrace, sleeps up to five. Quiet and bright.',
      },
      features: {
        guests: 5,
        bedrooms: 2,
        beds: { it: '1 matrimoniale + 1 singolo · 2 singoli nell\'altra camera', en: '1 double + 1 single · 2 singles in the other room' },
        bathrooms: 1,
        sqm: 65 as number | undefined,
        outdoor: { it: 'Ampia terrazza', en: 'Large terrace' } as { it: string; en: string } | undefined,
      },
      amenities: [
        { it: 'WiFi', en: 'Wi-Fi' },
        { it: 'Aria condizionata in ogni camera', en: 'Air conditioning in every room' },
        { it: 'Lavatrice', en: 'Washing machine' },
        { it: 'Asciugatrice', en: 'Dryer' },
        { it: 'Lavastoviglie', en: 'Dishwasher' },
        { it: 'Riscaldamento', en: 'Heating' },
        { it: 'Cucina attrezzata', en: 'Fully equipped kitchen' },
        { it: 'Ferro da stiro', en: 'Iron' },
        { it: 'Phon', en: 'Hair dryer' },
        { it: 'Terrazza con sedie e tavolino', en: 'Terrace with table and chairs' },
        { it: 'Ascensore', en: 'Elevator' },
      ],
      longDescription: [
        {
          it: 'Sessantacinque metri quadri con due camere e una grande terrazza affacciata sul verde del cortile. È una casa molto silenziosa, adatta a una famiglia o a due coppie di amici.',
          en: 'Sixty-five square metres with two bedrooms and a large terrace over the green courtyard. It is a very quiet home, good for a family or two couples of friends.',
        },
        {
          it: 'La camera principale ha il letto matrimoniale a baldacchino, un terzo letto singolo e la porta finestra sulla terrazza. Nella seconda camera ci sono due letti singoli. Si arriva fino a cinque persone, e l\'aria condizionata è in tutte e due le stanze.',
          en: 'The main bedroom has a canopy double bed, a third single bed and a French window to the terrace. The second bedroom has two single beds. It sleeps up to five, with air conditioning in both rooms.',
        },
        {
          it: 'La terrazza ha tavolino e sedie e guarda gli alberi: va bene per la colazione, per leggere o per lavorare un\'ora all\'aperto.',
          en: 'The terrace has a table and chairs and looks onto the trees. It is a good spot for breakfast, reading or an hour of work outdoors.',
        },
        {
          it: 'In cucina trovi lavastoviglie, forno, microonde, bollitore e macchina del caffè. In bagno ci sono doccia, lavatrice e asciugatrice, phon, shampoo e bagnoschiuma. Ci sono anche asse e ferro da stiro.',
          en: 'The kitchen has a dishwasher, oven, microwave, kettle and coffee machine. The bathroom has a shower, washer and dryer, hair dryer, shampoo and shower gel. An iron and ironing board are there too.',
        },
      ],
      // Testo della sezione "La zona", scritto per questa casa.
      area: {
        title: { it: 'Una via tranquilla vicino a tutto', en: 'A quiet street close to everything' },
        body: [
          {
            it: 'Via Grossich è a due minuti a piedi dalla metro M2, a sei dalla stazione FS di Lambrate e a dieci minuti da Piazza Duomo. Da qui partono anche tram, autobus e il bus diretto per Linate.',
            en: 'Via Grossich is a two-minute walk from the M2 metro, six minutes from Lambrate railway station and ten minutes from Piazza Duomo. Trams, buses and the direct bus to Linate airport also leave from here.',
          },
          {
            it: 'Il palazzo ha un giardino condominiale e le camere danno sull\'interno. La sera hai a pochi passi birrifici, trattorie e locali per l\'aperitivo.',
            en: 'The building has a shared garden and the bedrooms face the inner side. In the evening, craft breweries, trattorias and aperitivo bars are a short walk away.',
          },
          {
            it: 'Arrivi a piedi anche in via Ventura, cuore del Fuorisalone a Lambrate, e all\'East Market con il suo vintage e lo street food.',
            en: 'You can also walk to Via Ventura, the heart of Design Week in Lambrate, and to East Market for vintage and street food.',
          },
        ],
      },
      ratings: {
        overall: 4.92,
        count: 118,
        topPercent: 10,
        breakdown: { cleanliness: 4.9, accuracy: 4.9, checkin: 5.0, communication: 5.0, location: 4.9, value: 4.9 },
      },
      reviews: [
        {
          author: 'Diana',
          location: '',
          date: 'Marzo 2026',
          text: 'Host molto disponibile, davvero un posto carino e una bella, ampia cucina.',
        },
        {
          author: 'Emanuele',
          location: '',
          date: 'Aprile 2026',
          text: 'Comunicazione buonissima! Grazie mille!',
        },
        {
          author: 'Yemisi',
          location: 'Whitby, Canada',
          date: 'Aprile 2026',
          text: "We had a great visit to Milan at Pamela's unit. The location is close to the train station and easy to commute. The unit was very clean and Pamela was hospitable — she left some coffee.",
        },
        {
          author: 'Dominik',
          location: 'Zurigo, Svizzera',
          date: 'Marzo 2026',
          text: 'We loved our stay in Milan. Pamela was friendly and responded quickly. Her apartment was big enough for two couples. It is located a few minutes walk from the subway.',
        },
        {
          author: 'Lillian & Margaret',
          location: '',
          date: 'Febbraio 2026',
          text: 'This was a fantastic place to stay for both the price and the location. Was exactly like the description and pictures posted on the website. She was super flexible with our check-in.',
        },
        {
          author: 'Luciene',
          location: '',
          date: 'Maggio 2026',
          text: 'Excelente espaço. Anfitriã dedicada. Localização perfeita para se deslocar por Milão. Ambiente muito tranquilo e familiar. Metrô a poucos passos.',
        },
      ],
      gallery: buildGallery('grossich'),
    },

    // ─── BUSCHI ────────────────────────────────────────────────
    {
      slug: 'buschi',
      name: { it: 'Casa Buschi', en: 'Buschi Apartment' },
      address: 'Via Averardo Buschi, Milano',
      postalCode: '20131',
      cin: 'IT015146C2KQW7W5CR',
      airbnbUrl: 'https://airbnb.com/h/spigolatrice1',
      seo: {
        title: { it: 'Appartamento per gruppi a Milano Lambrate, 7 posti | Casa Buschi', en: 'Milan apartment for groups, sleeps 7 | Buschi, Lambrate' },
        description: {
          it: '80 mq con due camere, cucina grande e balcone in Via Buschi, Milano Lambrate. Per famiglie e gruppi fino a 7 ospiti.',
          en: '80 sqm with two bedrooms, a large kitchen and balcony in Via Buschi, Milan Lambrate. For families and groups of up to 7.',
        },
      },
      cardImage: '/images/case/buschi/13.jpg',
      heroImage: '/images/case/buschi/13.jpg',
      tagline: {
        it: '80 mq spaziosi, due camere flessibili, fino a sette ospiti. Perfetta per gruppi e famiglie.',
        en: '80 sqm of space, two flexible bedrooms, sleeps up to seven. Perfect for groups and families.',
      },
      features: {
        guests: 7,
        bedrooms: 2,
        beds: { it: '1 matrimoniale + 1 singolo · fino a 4 letti nell\'altra camera', en: '1 double + 1 single · up to 4 beds in the other room' },
        bathrooms: 1,
        sqm: 80 as number | undefined,
        outdoor: { it: 'Balcone', en: 'Balcony' } as { it: string; en: string } | undefined,
      },
      amenities: [
        { it: 'WiFi super veloce', en: 'High-speed Wi-Fi' },
        { it: 'Aria condizionata', en: 'Air conditioning' },
        { it: 'Lavatrice', en: 'Washing machine' },
        { it: 'Asciugatrice', en: 'Dryer' },
        { it: 'Riscaldamento', en: 'Heating' },
        { it: 'Cucina ampia attrezzata', en: 'Large fully equipped kitchen' },
        { it: 'Vasca da bagno', en: 'Bathtub' },
        { it: 'Ferro da stiro', en: 'Iron' },
        { it: 'Phon', en: 'Hair dryer' },
        { it: 'Balcone con sedie e tavolino', en: 'Balcony with table and chairs' },
        { it: 'Ripostiglio', en: 'Storage room' },
        { it: 'Ascensore', en: 'Elevator' },
      ],
      longDescription: [
        {
          it: 'Ottanta metri quadri per stare insieme: due camere, una cucina grande, il bagno con la vasca, un ripostiglio e il balcone. È la più grande delle tre case e ci si dorme fino in sette.',
          en: 'Eighty square metres to spend time together: two bedrooms, a large kitchen, a bathroom with bathtub, a storage room and a balcony. It is the largest of our three homes and sleeps up to seven.',
        },
        {
          it: 'Nella prima camera c\'è un letto matrimoniale in ferro battuto, e si può aggiungere un singolo. Nella seconda scegli tu: due, tre o quattro letti, singoli o matrimoniali. Scrivici chi siete e prepariamo la combinazione giusta.',
          en: 'The first bedroom has a wrought-iron double bed, and we can add a single. In the second you choose: two, three or four beds, single or double. Tell us who is coming and we will set up the right mix.',
        },
        {
          it: 'In cucina si mangia in sette allo stesso tavolo. Ci sono fornelli, forno, microonde, bollitore, moka e una TV. La porta finestra dà sul balcone, con tavolino e sedie.',
          en: 'Seven people can eat at the same table in the kitchen. There is a hob, oven, microwave, kettle, moka pot and a TV. The French window opens onto the balcony, with a small table and chairs.',
        },
        {
          it: 'La casa ha aria condizionata, WiFi veloce, lavatrice e asciugatrice. Su una parete ci sono i biglietti lasciati dagli ospiti: se ti va, aggiungi il tuo.',
          en: 'The home has air conditioning, fast Wi-Fi, a washing machine and a dryer. One wall is covered with notes left by guests: feel free to add yours.',
        },
      ],
      // Testo della sezione "La zona", scritto per questa casa.
      area: {
        title: { it: 'Comoda anche per chi arriva in gruppo', en: 'Easy for groups too' },
        body: [
          {
            it: 'Via Buschi è a due minuti dalla metro M2 e a sei dalla stazione FS di Lambrate. In dieci minuti siete in Piazza Duomo o alla Stazione Centrale, comodo quando ognuno arriva con un treno diverso.',
            en: 'Via Buschi is two minutes from the M2 metro and six from Lambrate railway station. In ten minutes you are in Piazza Duomo or at Milano Centrale, which helps when everyone arrives on a different train.',
          },
          {
            it: 'Per la spesa di un gruppo c\'è il Carrefour, aperto dalle 7 a mezzanotte. Intorno trovi anche Esselunga, farmacie, bar e ristoranti.',
            en: 'For group shopping there is a Carrefour supermarket, open from 7 a.m. to midnight. Esselunga, pharmacies, bars and restaurants are close by too.',
          },
          {
            it: 'Se arrivate in auto potete parcheggiare in strada, oppure nel parcheggio custodito a pagamento sotto casa.',
            en: 'If you come by car you can park on the street, or in the paid guarded car park downstairs.',
          },
        ],
      },
      ratings: {
        overall: 4.92,
        count: 117,
        topPercent: 5,
        breakdown: { cleanliness: 4.9, accuracy: 4.9, checkin: 4.9, communication: 5.0, location: 4.9, value: 4.9 },
      },
      reviews: [
        {
          author: 'Ivana',
          location: '',
          date: 'Ottobre 2025',
          text: "Il soggiorno è stato molto piacevole, l'host Pamela sempre disponibile ad ogni richiesta o informazione, soprattutto in modo molto veloce. L'appartamento ha tutto ciò che occorre.",
        },
        {
          author: 'Matteo',
          location: '',
          date: 'Marzo 2026',
          text: 'Pamela è la migliore host che mi abbia mai accolto. La disponibilità in persona!!! Consigliatissimo.',
        },
        {
          author: 'Bojidara',
          location: '',
          date: 'Maggio 2026',
          text: "We had a great time staying at Pamela's place. It was big enough for five people, comfortable to reach the center of the city, next to a metro and train station.",
        },
        {
          author: 'Marian',
          location: 'Berrien Center, Michigan',
          date: 'Maggio 2026',
          text: 'The apartment is great, had everything you need. There was both a washer and dryer. The location was great with a short walk to the metro.',
        },
        {
          author: 'Zofia',
          location: '',
          date: 'Aprile 2026',
          text: 'Bardzo polecam zatrzymać się u Pameli podczas pobytu w Mediolanie. Apartament znajduje się 3 min od metra, niedaleko centrum, w spokojnej okolicy.',
        },
        {
          author: 'Ingrid',
          location: 'Città del Messico, Messico',
          date: 'Aprile 2026',
          text: "Pamela's place is good for families like mine or medium size groups. You can walk to the supermarket, the metro is just 3 min walk and you can find delicious local food around.",
        },
      ],
      gallery: buildGallery('buschi'),
    },
  ],

  // ─── Galleria (anteprima home — 5 foto top-pick) ─────────────
  gallery: {
    title: { it: 'Galleria', en: 'Gallery' },
    intro: {
      it: 'Uno sguardo dentro le tre case di Spigolatrice di Lambrate.',
      en: 'A glimpse inside the three Spigolatrice di Lambrate apartments.',
    },
    viewAll: { it: 'Vedi tutte le foto', en: 'View all photos' },
    images: [
      { src: '/images/case/buschi/02.jpg',  alt: 'Casa Buschi · cucina',         width: 1600, height: 900,  layout: 'full' as const, caption: { it: 'Casa Buschi · cucina e zona pranzo', en: 'Buschi · kitchen and dining' } },
      { src: '/images/case/donegani/02.jpg', alt: 'Casa Donegani · salotto',      width: 1200, height: 1200, layout: 'half' as const, caption: { it: 'Casa Donegani',                   en: 'Donegani' } },
      { src: '/images/case/grossich/01.jpg', alt: 'Casa Grossich · camera',       width: 1200, height: 1200, layout: 'half' as const, caption: { it: 'Casa Grossich',                   en: 'Grossich' } },
      { src: '/images/case/buschi/07.jpg',   alt: 'Casa Buschi · camera',         width: 1200, height: 1200, layout: 'half' as const, caption: { it: 'Casa Buschi · camera',            en: 'Buschi · bedroom' } },
      { src: '/images/case/donegani/22.jpg', alt: 'Casa Donegani · dettagli',     width: 1200, height: 1200, layout: 'half' as const, caption: { it: 'Tutta la galleria',               en: 'See the full gallery' } },
    ],
  },

  // ─── CTA banner ──────────────────────────────────────────────
  cta: {
    title: { it: 'Pronto a venire a Milano?', en: 'Ready to come to Milan?' },
    description: {
      it: 'Scrivici per qualsiasi domanda, oppure prenota direttamente su Airbnb. Rispondiamo entro poche ore.',
      en: "Drop us a line for any question, or book directly on Airbnb. We reply within a few hours.",
    },
    button: { it: 'Scrivici', en: 'Contact us' },
  },

  // ─── FAQ ─────────────────────────────────────────────────────
  // In home vengono mostrate solo le prime 5. Per l'elenco completo c'è /faq.
  faq: {
    title: { it: 'Domande frequenti', en: 'Frequently asked questions' },
    items: [
      {
        q: { it: 'A che ora sono check-in e check-out?', en: 'What time are check-in and check-out?' },
        a: {
          it: 'All\'orario che preferisci, sia per arrivare sia per ripartire. Il check-in è autonomo: ti mandiamo le istruzioni per tempo e puoi arrivare anche di notte o nel weekend. Pamela resta in contatto via WhatsApp per qualsiasi cosa.',
          en: 'Whenever you like, both when you arrive and when you leave. You check in by yourself: we send the instructions ahead of time, so you can arrive late at night or at the weekend. Pamela stays in touch on WhatsApp for anything you need.',
        },
      },
      {
        q: { it: 'Quanto è vicina la metropolitana?', en: 'How close is the metro?' },
        a: {
          it: 'A due minuti a piedi. Le tre case sono a meno di 200 metri dalla fermata M2 Lambrate (linea verde). La stazione FS di Lambrate è a 6 minuti a piedi. Dalla metro il Duomo è a 10 minuti, la Stazione Centrale a 10 minuti.',
          en: 'Two minutes on foot. The three apartments are less than 200 m from the M2 Lambrate metro stop (green line). Lambrate railway station is a 6-minute walk. From the metro it\'s 10 minutes to the Duomo and 10 minutes to Milano Centrale.',
        },
      },
      {
        q: { it: 'Lambrate è una zona sicura?', en: 'Is Lambrate a safe area?' },
        a: {
          it: 'Sì. È un quartiere universitario e residenziale, pieno di studenti, negozi e locali, con palazzi abitati tutto l\'anno. A Piola, una fermata di metro più in là, c\'è anche un supermercato aperto 24 ore su 24.',
          en: 'Yes. It is a university and residential area, full of students, shops and bars, with buildings lived in all year. In Piola, one metro stop away, there is also a supermarket open 24 hours a day.',
        },
        link: {
          href: '/lambrate-sicura',
          label: { it: 'Com\'è davvero la zona', en: 'What the area is really like' },
        },
      },
      {
        q: { it: 'Come raggiungo gli aeroporti?', en: 'How do I get to the airports?' },
        a: {
          it: 'Linate in ~15 minuti con il bus diretto da piazza Bottini, a pochi passi da casa. Malpensa in ~50 minuti con il Malpensa Express dalla Stazione Centrale (10 minuti di metro da casa). Bergamo Orio in ~1h15 con bus diretto.',
          en: 'Linate in ~15 minutes by direct bus from Piazza Bottini, steps from the apartments. Malpensa in ~50 minutes via the Malpensa Express from Milano Centrale (10 min by metro from home). Bergamo Orio in ~1h15 by direct bus.',
        },
      },
      {
        q: { it: 'Accettate pagamenti in criptovalute?', en: 'Do you accept cryptocurrency payments?' },
        a: {
          it: 'Sì. Oltre ai metodi standard di Airbnb accettiamo anche Bitcoin e altre criptovalute su accordo diretto. Scrivici per concordare i dettagli prima della prenotazione.',
          en: 'Yes. In addition to Airbnb\'s standard methods we also accept Bitcoin and other cryptocurrencies by direct arrangement. Get in touch to set things up before booking.',
        },
        link: {
          href: '/cripto',
          label: { it: 'Scopri di più sui pagamenti in cripto', en: 'Learn more about crypto payments' },
        },
      },
      {
        q: { it: 'Quanti ospiti possono soggiornare?', en: 'How many guests can stay?' },
        a: {
          it: 'Donegani fino a 4 ospiti, Grossich fino a 5, Buschi fino a 7. Le configurazioni dei letti sono flessibili: scrivici per studiare quella migliore per te.',
          en: 'Donegani sleeps up to 4, Grossich up to 5, Buschi up to 7. Bed configurations are flexible — write us to plan the right one for you.',
        },
      },
      {
        q: { it: 'Cosa trovo in casa?', en: 'What will I find in the apartment?' },
        a: {
          it: 'Cucina completamente attrezzata, lavatrice, asciugatrice, WiFi, riscaldamento, aria condizionata o ventilatori. Asciugamani, lenzuola, shampoo, bagnoschiuma e phon sono già in casa.',
          en: 'Fully equipped kitchen, washing machine, dryer, Wi-Fi, heating, air conditioning or fans. Towels, sheets, shampoo, shower gel and hair dryer are already provided.',
        },
      },
      {
        q: { it: 'Sono adatte a famiglie con bambini?', en: 'Are the apartments family-friendly?' },
        a: {
          it: 'Sì, le case sono perfette per famiglie e gruppi. Buschi (fino a 7 ospiti) e Grossich (fino a 5) sono particolarmente comode per nuclei numerosi; Donegani è ideale per coppie e piccole famiglie. Su richiesta possiamo organizzare lettini o sedie per bambini.',
          en: 'Yes, the apartments are great for families and groups. Buschi (up to 7) and Grossich (up to 5) work well for larger groups; Donegani is ideal for couples and small families. Cots or high-chairs on request.',
        },
      },
      {
        q: { it: 'C\'è il parcheggio?', en: 'Is there parking?' },
        a: {
          it: 'In zona è facile parcheggiare gratuitamente sulla strada. In alternativa, sotto casa c\'è un parcheggio custodito a pagamento. Considera che con la metro a 2 minuti e il treno a 6 l\'auto a Milano è raramente necessaria.',
          en: 'Free street parking is easy to find in the area. Alternatively, there is a paid guarded car park downstairs. Note that with the metro 2 minutes away and trains 6 minutes away, you rarely need a car in Milan.',
        },
      },
      {
        q: { it: 'Sono ammessi animali domestici?', en: 'Are pets allowed?' },
        a: {
          it: 'Su richiesta, valutiamo caso per caso. Scrivici prima di prenotare specificando taglia e tipo di animale.',
          en: 'On request, case by case. Please write to us before booking with details about the pet (size, type).',
        },
      },
      {
        q: { it: 'Sono previste pulizie durante il soggiorno?', en: 'Is there cleaning during the stay?' },
        a: {
          it: 'Le pulizie standard sono incluse a inizio e fine soggiorno. Per soggiorni lunghi possiamo organizzare pulizie intermedie su richiesta a un costo aggiuntivo.',
          en: 'Standard cleaning is included at the beginning and end of the stay. For longer stays we can arrange mid-stay cleaning on request at an extra cost.',
        },
      },
    ],
  },

  // ─── Sezione contatti (form) ─────────────────────────────────
  contactSection: {
    title: { it: 'Contattaci', en: 'Contact us' },
    form: {
      name: { it: 'Il tuo nome', en: 'Your name' },
      email: { it: 'La tua email', en: 'Your email' },
      message: { it: 'Il tuo messaggio', en: 'Your message' },
      send: { it: 'Invia messaggio', en: 'Send message' },
      success: {
        it: 'Messaggio inviato! Ti risponderemo a breve.',
        en: 'Message sent! We will get back to you soon.',
      },
      error: {
        it: 'Si è verificato un errore. Riprova o scrivici direttamente via email o WhatsApp.',
        en: 'An error occurred. Please try again or write us directly by email or WhatsApp.',
      },
      privacy: {
        it: 'Usiamo i tuoi dati solo per risponderti.',
        en: 'We only use your details to reply to you.',
      },
    },
  },

  // ─── Footer ──────────────────────────────────────────────────
  footer: {
    rights: { it: 'Tutti i diritti riservati', en: 'All rights reserved' },
    host: { it: 'Host: Pamela Pinna', en: 'Host: Pamela Pinna' },
    // Codice Identificativo Nazionale: obbligatorio in ogni annuncio, sito compreso.
    cin: { it: 'CIN', en: 'National ID code (CIN)' },
    privacy: { it: 'Informativa privacy', en: 'Privacy policy' },
  },

  // ─── Theme toggle (a11y) ─────────────────────────────────────
  theme: {
    toggleDark: { it: 'Attiva modalità scura', en: 'Enable dark mode' },
    toggleLight: { it: 'Attiva modalità chiara', en: 'Enable light mode' },
  },
} as const

// ─── Helper: costruisce la gallery di una casa dalle foto in public/images/case/{slug}/01..N.jpg ──
// Il layout alterna in modo da generare un pattern Airbnb-style nella griglia masonry.
function buildGallery(slug: keyof typeof fotoCase) {
  const out: Array<{ src: string; alt: { it: string; en: string }; width: number; height: number; layout: 'full' | 'half' | 'tall'; caption: { it: string; en: string } }> = []
  const nome = `${slug.charAt(0).toUpperCase()}${slug.slice(1)}`
  const casa = `Casa ${nome}`
  fotoCase[slug].forEach(([it, en], index) => {
    const i = index + 1
    const n = String(i).padStart(2, '0')
    // Pattern: ogni 7 foto una full, ogni 5 una tall, le altre half
    const layout: 'full' | 'half' | 'tall' = i % 7 === 1 ? 'full' : i % 5 === 0 ? 'tall' : 'half'
    out.push({
      src: `/images/case/${slug}/${n}.jpg`,
      alt: { it: `${casa}: ${it.charAt(0).toLowerCase()}${it.slice(1)}`, en: `${nome} Apartment: ${en.charAt(0).toLowerCase()}${en.slice(1)}` },
      width: layout === 'tall' ? 800 : layout === 'full' ? 1600 : 1200,
      height: layout === 'tall' ? 1200 : layout === 'full' ? 900 : 1200,
      layout,
      caption: { it: '', en: '' },
    })
  })
  return out
}

// Tipo helper esportato (usato dai componenti per tipizzare singole property)
export type Property = (typeof site.properties)[number]
export type PropertySlug = Property['slug']
