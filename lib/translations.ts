export type Lang = 'hr' | 'en';

export const translations = {
  hr: {
    nav: {
      services: 'Usluge',
      pricing: 'Cijene',
      contact: 'Kontakt',
      cta: 'Besplatni Pregled',
    },
    hero: {
      badge: '🇭🇷 Lokalni stručnjaci za web dizajn',
      headline: 'Vaš restoran zaslužuje web stranicu koja',
      headlineAccent: 'donosi goste',
      subheadline:
        'Napravimo modernu web stranicu za vaš restoran, apartman ili kafić — i počnite dobivati više rezervacija već ovaj tjedan.',
      cta: 'Dobij besplatni pregled web stranice',
      ctaSub: 'Bez obveze • Odgovaramo u roku 24h',
      scroll: 'Saznaj više',
    },
    ticker: {
      items: [
        '✓ Restoran Konoba: +40% rezervacija u prvom mjesecu',
        '✓ Apartman Adriatic: popunjen cijelo ljeto',
        '✓ Kafić Volta: 3× više Google pretraga',
        '✓ Hotel Villa Maris: +60% direktnih bookinga',
        '✓ Pizzeria Stari Grad: nova stranica za 5 dana',
      ],
    },
    benefits: {
      title: 'Zašto vam treba moderna web stranica?',
      subtitle:
        'Vaši konkurenti već imaju online prisutnost. Ne dozvolite da gosti odu drugdje.',
      items: [
        {
          icon: '📈',
          title: 'Više rezervacija',
          desc: 'Gosti rezerviraju online. Bez web stranice, gube se kod konkurencije.',
        },
        {
          icon: '📱',
          title: 'Mobilni uređaji',
          desc: '80% gostiju pretražuje na mobitelu. Vaša stranica mora izgledati savršeno.',
        },
        {
          icon: '🌍',
          title: 'Vidljivost na Googleu',
          desc: 'Budite prvi rezultat kada gosti traže restoran ili apartman u vašem gradu.',
        },
        {
          icon: '⭐',
          title: 'Profesionalni dojam',
          desc: 'Moderna stranica gradi povjerenje i čini vas legitimnim biznisom.',
        },
      ],
    },
    services: {
      title: 'Što dobivate',
      subtitle: 'Sve što treba vašem biznisu, bez tehničkih komplikacija.',
      items: [
        {
          icon: '🎨',
          title: 'Web dizajn po mjeri',
          desc: 'Dizajniramo stranicu koja odražava vaš brand i privlači vaše idealne goste.',
        },
        {
          icon: '📱',
          title: 'Mobilna optimizacija',
          desc: 'Savršen prikaz na svim uređajima — mobitelu, tabletu i računalu.',
        },
        {
          icon: '📅',
          title: 'Online rezervacije',
          desc: 'Integracija sustava za rezervacije kako gosti mogu odmah rezervirati.',
        },
        {
          icon: '⚡',
          title: 'Brza dostava',
          desc: 'Vaša nova web stranica gotova je za 5–10 radnih dana.',
        },
        {
          icon: '🔍',
          title: 'SEO optimizacija',
          desc: 'Optimiziramo za Google kako bi vas gosti lakše pronašli.',
        },
        {
          icon: '🛠️',
          title: 'Podrška i održavanje',
          desc: 'Tu smo za vas i nakon isporuke. Ažuriranja, izmjene, podrška.',
        },
      ],
    },
    beforeAfter: {
      title: 'Transformacija koja donosi rezultate',
      subtitle:
        'Pogledajte razliku između zastarjele i moderne web stranice — i što to znači za vaš biznis.',
      before: {
        label: 'PRIJE',
        points: [
          'Zastarjeli dizajn iz 2010.',
          'Ne radi na mobitelu',
          'Sporo učitavanje',
          'Gosti odlaze kod konkurencije',
          'Nema online rezervacija',
        ],
      },
      after: {
        label: 'POSLIJE',
        points: [
          'Moderan, profesionalan izgled',
          'Savršen na svim uređajima',
          'Učitava se za manje od 2 sekunde',
          'Gosti rezerviraju direktno',
          'Povećan prihod i vidljivost',
        ],
      },
    },
    industries: {
      title: 'Za svaki lokalni biznis',
      subtitle: 'Razumijemo specifičnosti vaše branše.',
      items: [
        {
          icon: '🍽️',
          title: 'Restorani',
          desc: 'Prikazujemo vaš jelovnik, atmosferu i omogućavamo online rezervacije stolova. Gosti dolaze gladni i voljni potrošiti.',
          features: ['Online jelovnik', 'Rezervacije stolova', 'Galerija hrane', 'Radno vrijeme'],
        },
        {
          icon: '☕',
          title: 'Barovi i kafiće',
          desc: 'Izgradite zajednicu i privucite nove goste s modernon web prisutnošću koja prikazuje vašu atmosferu.',
          features: ['Karta pića', 'Događaji i koncerti', 'Lokacija i parking', 'Instagram feed'],
        },
        {
          icon: '🏖️',
          title: 'Apartmani',
          desc: 'Smanjite provizije i povećajte direktne rezervacije. Vaša stranica 24/7 prodaje vaš smještaj turistima iz cijelog svijeta.',
          features: ['Online booking', 'Galerija smještaja', 'Višejezični sadržaj', 'Automatske potvrde'],
        },
        {
          icon: '🏪',
          title: 'Lokalni biznisi',
          desc: 'Od frizerskog salona do autoservisa — svaki lokalni biznis treba online prisutnost koja privlači nove klijente.',
          features: ['Prikaz usluga', 'Online naručivanje', 'Google Maps integracija', 'Kontakt forma'],
        },
      ],
    },
    pricing: {
      title: 'Transparentne cijene',
      subtitle: 'Bez skrivenih troškova. Znate što dobivate.',
      popular: 'NAJPOPULARNIJE',
      cta: 'Počni danas',
      plans: [
        {
          name: 'Osnovno',
          price: '499',
          desc: 'Idealno za male biznise koji trebaju jednostavnu online prisutnost.',
          features: [
            'Do 5 stranica',
            'Mobilna optimizacija',
            'Kontakt forma',
            'Google Maps',
            'Osnovna SEO optimizacija',
            'Isporuka za 5 dana',
          ],
          notIncluded: ['Online rezervacije', 'Blog', 'E-commerce'],
        },
        {
          name: 'Standard',
          price: '899',
          desc: 'Savršeno za restorane, kafiće i apartmane koji žele više rezervacija.',
          features: [
            'Do 10 stranica',
            'Online rezervacije',
            'Galerija fotografija',
            'Google mapa i SEO',
            'Višejezični sadržaj (HR/EN)',
            'WhatsApp gumb',
            'Isporuka za 7 dana',
            '3 mjeseca podrške',
          ],
          notIncluded: ['E-commerce', 'Blog sustav'],
        },
        {
          name: 'Premium',
          price: '1.499',
          desc: 'Za biznise koji žele maksimalnu online prisutnost i rast.',
          features: [
            'Neograničene stranice',
            'Online rezervacije + plaćanje',
            'Blog sustav',
            'Napredna SEO optimizacija',
            'Google Analytics',
            'Višejezični sadržaj',
            'Email marketing integracija',
            'Isporuka za 10 dana',
            '6 mjeseci podrške',
          ],
          notIncluded: [],
        },
      ],
      note: 'Sve cijene su u EUR + PDV. Hosting i domena se plaćaju zasebno (~15€/mj).',
    },
    testimonials: {
      title: 'Što kažu naši klijenti',
      subtitle: 'Pravi biznisi, pravi rezultati.',
      items: [
        {
          name: 'Marko Horvat',
          business: 'Restoran Konoba Marko, Split',
          text: 'Od kada imamo novu web stranicu, rezervacije su nam porasle za 40%. Gosti nas sami pronalaze na Googleu. Odlična suradnja i brza isporuka!',
          rating: 5,
        },
        {
          name: 'Ana Kovačić',
          business: 'Apartmani Sunce, Makarska',
          text: 'Konačno imam stranicu koja mi donosi direktne rezervacije bez Booking.com provizija. Investicija koja se isplatila već u prvom tjednu.',
          rating: 5,
        },
        {
          name: 'Ivan Perić',
          business: 'Kafić Volta, Rijeka',
          text: 'Super ekipa, odlična komunikacija. Stranica gotova za tjedan dana, a mi smo odmah počeli dobivati upite. Preporučujem svima!',
          rating: 5,
        },
      ],
    },
    trust: {
      items: [
        { icon: '⚡', title: 'Brza isporuka', desc: '5–10 radnih dana' },
        { icon: '🤝', title: 'Jednostavna komunikacija', desc: 'WhatsApp, email, telefon' },
        { icon: '🇭🇷', title: 'Lokalna ekspertiza', desc: 'Razumijemo hrvatsko tržište' },
        { icon: '🔒', title: 'Garancija zadovoljstva', desc: 'Radimo dok niste zadovoljni' },
      ],
    },
    contact: {
      title: 'Počnite privlačiti više gostiju danas',
      subtitle:
        'Ispunite obrazac i dobite besplatni pregled kako bi vaša nova web stranica mogla izgledati — bez ikakve obveze.',
      form: {
        name: 'Vaše ime',
        business: 'Naziv biznisa',
        email: 'Email adresa',
        message: 'Opišite vaš biznis i što trebate...',
        submit: 'Pošalji i dobij besplatni pregled →',
        submitting: 'Šaljem...',
        success: '🎉 Hvala! Javit ćemo vam se u roku 24 sata s vašim besplatnim pregledom.',
        error: 'Nešto je pošlo po krivu. Kontaktirajte nas na WhatsApp.',
      },
    },
    footer: {
      tagline: 'Gradimo web stranice koje donose klijente.',
      rights: '© 2025 WebCraft HR. Sva prava pridržana.',
      links: ['Privatnost', 'Uvjeti korištenja'],
    },
    exitIntent: {
      title: 'Pričekajte!',
      subtitle: 'Dobijte besplatni pregled vaše buduće web stranice',
      desc: 'Za 30 sekundi — ukucajte email i mi ćemo vam pokazati kako bi vaš biznis mogao izgledati online.',
      cta: 'Da, hoću besplatni pregled!',
      dismiss: 'Ne, hvala',
    },
  },

  en: {
    nav: {
      services: 'Services',
      pricing: 'Pricing',
      contact: 'Contact',
      cta: 'Free Preview',
    },
    hero: {
      badge: '🇭🇷 Croatia\'s local web design experts',
      headline: 'Your restaurant deserves a website that',
      headlineAccent: 'brings in guests',
      subheadline:
        'We build modern websites for restaurants, apartments, and cafés in Croatia — so you start getting more bookings this week.',
      cta: 'Get a Free Website Preview',
      ctaSub: 'No commitment • Reply within 24h',
      scroll: 'Learn more',
    },
    ticker: {
      items: [
        '✓ Restaurant Konoba: +40% reservations in month one',
        '✓ Apartment Adriatic: fully booked all summer',
        '✓ Café Volta: 3× more Google searches',
        '✓ Hotel Villa Maris: +60% direct bookings',
        '✓ Pizzeria Stari Grad: new site live in 5 days',
      ],
    },
    benefits: {
      title: 'Why your business needs a modern website',
      subtitle: 'Your competitors are already online. Don\'t let guests walk away.',
      items: [
        {
          icon: '📈',
          title: 'More bookings',
          desc: 'Guests book online. Without a website, they go straight to your competition.',
        },
        {
          icon: '📱',
          title: 'Mobile-first',
          desc: '80% of guests search on their phones. Your site needs to look flawless.',
        },
        {
          icon: '🌍',
          title: 'Google visibility',
          desc: 'Be the first result when guests search for a restaurant or apartment in your city.',
        },
        {
          icon: '⭐',
          title: 'Professional image',
          desc: 'A modern site builds trust and makes your business look legitimate.',
        },
      ],
    },
    services: {
      title: 'What you get',
      subtitle: 'Everything your business needs, without the technical headaches.',
      items: [
        {
          icon: '🎨',
          title: 'Custom web design',
          desc: 'We design a site that reflects your brand and attracts your ideal guests.',
        },
        {
          icon: '📱',
          title: 'Mobile optimization',
          desc: 'Perfect display on all devices — phone, tablet, and desktop.',
        },
        {
          icon: '📅',
          title: 'Online reservations',
          desc: 'Booking system integration so guests can reserve instantly.',
        },
        {
          icon: '⚡',
          title: 'Fast delivery',
          desc: 'Your new website is ready within 5–10 business days.',
        },
        {
          icon: '🔍',
          title: 'SEO optimization',
          desc: 'We optimize for Google so guests find you more easily.',
        },
        {
          icon: '🛠️',
          title: 'Support & maintenance',
          desc: 'We\'re here after delivery too. Updates, changes, support.',
        },
      ],
    },
    beforeAfter: {
      title: 'The transformation that drives results',
      subtitle:
        'See the difference between an outdated and a modern website — and what it means for your business.',
      before: {
        label: 'BEFORE',
        points: [
          'Outdated design from 2010',
          'Doesn\'t work on mobile',
          'Slow loading speed',
          'Guests go to competitors',
          'No online reservations',
        ],
      },
      after: {
        label: 'AFTER',
        points: [
          'Modern, professional look',
          'Perfect on all devices',
          'Loads in under 2 seconds',
          'Guests book directly',
          'Increased revenue & visibility',
        ],
      },
    },
    industries: {
      title: 'For every local business',
      subtitle: 'We understand the specifics of your industry.',
      items: [
        {
          icon: '🍽️',
          title: 'Restaurants',
          desc: 'We showcase your menu, atmosphere, and enable online table reservations. Guests arrive hungry and ready to spend.',
          features: ['Online menu', 'Table reservations', 'Food gallery', 'Opening hours'],
        },
        {
          icon: '☕',
          title: 'Bars & Cafés',
          desc: 'Build a community and attract new guests with a modern web presence that showcases your vibe.',
          features: ['Drinks menu', 'Events & concerts', 'Location & parking', 'Instagram feed'],
        },
        {
          icon: '🏖️',
          title: 'Apartments',
          desc: 'Cut commissions and increase direct bookings. Your site sells your accommodation 24/7 to tourists worldwide.',
          features: ['Online booking', 'Photo gallery', 'Multilingual content', 'Auto-confirmations'],
        },
        {
          icon: '🏪',
          title: 'Local businesses',
          desc: 'From hair salons to auto shops — every local business needs an online presence that attracts new clients.',
          features: ['Services display', 'Online scheduling', 'Google Maps integration', 'Contact form'],
        },
      ],
    },
    pricing: {
      title: 'Transparent pricing',
      subtitle: 'No hidden costs. You know exactly what you get.',
      popular: 'MOST POPULAR',
      cta: 'Get started',
      plans: [
        {
          name: 'Basic',
          price: '499',
          desc: 'Ideal for small businesses that need a simple online presence.',
          features: [
            'Up to 5 pages',
            'Mobile optimization',
            'Contact form',
            'Google Maps',
            'Basic SEO',
            'Delivery in 5 days',
          ],
          notIncluded: ['Online reservations', 'Blog', 'E-commerce'],
        },
        {
          name: 'Standard',
          price: '899',
          desc: 'Perfect for restaurants, cafés, and apartments wanting more bookings.',
          features: [
            'Up to 10 pages',
            'Online reservations',
            'Photo gallery',
            'Google & SEO',
            'Multilingual content (HR/EN)',
            'WhatsApp button',
            'Delivery in 7 days',
            '3 months support',
          ],
          notIncluded: ['E-commerce', 'Blog system'],
        },
        {
          name: 'Premium',
          price: '1,499',
          desc: 'For businesses that want maximum online presence and growth.',
          features: [
            'Unlimited pages',
            'Online reservations + payment',
            'Blog system',
            'Advanced SEO',
            'Google Analytics',
            'Multilingual content',
            'Email marketing integration',
            'Delivery in 10 days',
            '6 months support',
          ],
          notIncluded: [],
        },
      ],
      note: 'All prices in EUR + VAT. Hosting and domain billed separately (~€15/mo).',
    },
    testimonials: {
      title: 'What our clients say',
      subtitle: 'Real businesses, real results.',
      items: [
        {
          name: 'Marko Horvat',
          business: 'Restaurant Konoba Marko, Split',
          text: 'Since getting our new website, reservations are up 40%. Guests find us on Google by themselves. Great collaboration and fast delivery!',
          rating: 5,
        },
        {
          name: 'Ana Kovačić',
          business: 'Apartments Sunce, Makarska',
          text: 'I finally have a site that brings direct bookings without Booking.com commissions. An investment that paid off in the very first week.',
          rating: 5,
        },
        {
          name: 'Ivan Perić',
          business: 'Café Volta, Rijeka',
          text: 'Great team, excellent communication. Site live in a week, and we started getting inquiries right away. Highly recommended!',
          rating: 5,
        },
      ],
    },
    trust: {
      items: [
        { icon: '⚡', title: 'Fast delivery', desc: '5–10 business days' },
        { icon: '🤝', title: 'Easy communication', desc: 'WhatsApp, email, phone' },
        { icon: '🇭🇷', title: 'Local expertise', desc: 'We understand Croatian market' },
        { icon: '🔒', title: 'Satisfaction guarantee', desc: 'We work until you\'re happy' },
      ],
    },
    contact: {
      title: 'Start attracting more guests today',
      subtitle:
        'Fill out the form and get a free preview of what your new website could look like — with no obligation.',
      form: {
        name: 'Your name',
        business: 'Business name',
        email: 'Email address',
        message: 'Describe your business and what you need...',
        submit: 'Send & get free preview →',
        submitting: 'Sending...',
        success: '🎉 Thank you! We\'ll reach out within 24 hours with your free preview.',
        error: 'Something went wrong. Contact us on WhatsApp.',
      },
    },
    footer: {
      tagline: 'We build websites that bring in clients.',
      rights: '© 2025 WebCraft HR. All rights reserved.',
      links: ['Privacy', 'Terms of Use'],
    },
    exitIntent: {
      title: 'Wait!',
      subtitle: 'Get a free preview of your future website',
      desc: 'Takes 30 seconds — enter your email and we\'ll show you what your business could look like online.',
      cta: 'Yes, I want a free preview!',
      dismiss: 'No thanks',
    },
  },
} as const;
