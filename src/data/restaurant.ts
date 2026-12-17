// Contenuti del ristorante. Modifica qui testi, contatti, orari e immagini.
// Le immagini vanno in /public/images/ (se il file manca viene mostrato un segnaposto).
// Lasciando vuoti telefono, WhatsApp o Maps, i relativi pulsanti restano disattivati.

export const restaurant = {
  name: 'Ristorante Olio Piccante',
  shortName: 'Olio Piccante',
  city: 'Roma',
  foundedYear: 1956,
  demoBadge: 'Sito dimostrativo',

  contact: {
    phone: '+39 3423716606',
    whatsapp: '393423716606',
    whatsappMessage: 'Buongiorno, vorrei prenotare un tavolo da Olio Piccante.',
    email: 'info@oliopiccante.example',
    mapsUrl: 'https://share.google/cjpJgwr7Bg4eyTBY2',
  },

  address: {
    street: 'Via del Gusto 56',
    city: 'Roma',
    note: 'Indirizzo fittizio',
  },

  hours: [{ days: 'Martedì–Domenica', time: '12:00–15:00 / 19:00–23:00' }],

  social: [
    { label: 'Instagram', href: '' },
    { label: 'Facebook', href: '' },
  ],

  legal: [
    { label: 'Privacy policy', href: '#' },
    { label: 'Cookie policy', href: '#' },
    { label: 'Note legali', href: '#' },
  ],

  images: {
    hero: { src: '/images/05-_DSC4508-1.jpg', alt: 'Tavoli all\'aperto di Ristorante Olio Piccante' },
    story: { src: '/images/14-_DSC4526.jpg', alt: 'Sala del ristorante con tavoli apparecchiati' },
    gallery: [
      { src: '/images/01-_DSC4502.jpg', alt: 'Sala del ristorante Olio Piccante' },
      { src: '/images/07-_DSC4512.jpg', alt: 'Atmosfera e tavoli di Olio Piccante' },
      { src: '/images/cliente che mangia.jfif', alt: 'Cliente che gusta un piatto' },
      { src: '/images/pizze.jfif', alt: 'Pizze appena sfornate' },
      { src: '/images/carne.jfif', alt: 'Piatto di carne' },
    ],
  },

  content: {
    hero: {
      eyebrow: 'Dal 1956, specialisti del gusto',
      title: 'Ristorante Olio Piccante',
      tagline: 'La tradizione ha un sapore. Noi lo rendiamo indimenticabile.',
      subtitle:
        'Dal 1956 portiamo in tavola il cuore della cucina italiana. Sapori autentici, ingredienti selezionati e una passione che si tramanda nel tempo. A Roma, ogni piatto racconta una storia.',
      primaryCta: { label: 'Prenota un tavolo', href: '#prenota' },
      secondaryCta: { label: 'Scopri il nostro menu', href: '#menu' },
    },
    story: {
      eyebrow: 'Il gusto che attraversa le generazioni',
      title: 'Settant\'anni di storia. Una passione che non cambia.',
      stats: [
        { value: '1956', label: 'custodi della tradizione culinaria italiana' },
        { value: '70', label: 'anni di passione per la buona cucina' },
        { value: '3', label: 'grandi specialità: primi, secondi e pizze' },
      ],
      body:
        'Da Olio Piccante crediamo che la buona cucina sia fatta di ingredienti genuini, ricette tramandate e persone che amano stare insieme. Ogni giorno portiamo in tavola il piacere delle cose fatte bene.',
      cta: { label: 'Scopri le nostre specialità', href: '#menu' },
    },
    menu: {
      eyebrow: 'I sapori parlano da soli',
      title: 'Scopri il gusto autentico della nostra cucina.',
      description:
        'Dai grandi classici della tradizione romana alle nostre pizze, ogni piatto è preparato per regalarti un\'esperienza da ricordare.',
      fullMenuCta: 'Apri il menu completo',
    },
    restaurant: {
      eyebrow: 'Una storia fatta di passione',
      title: 'Non serviamo soltanto piatti. Creiamo ricordi.',
      body:
        'Nel cuore di Roma, Ristorante Olio Piccante è da generazioni un luogo d\'incontro per chi ama la buona cucina. Qui la tradizione si rinnova ogni giorno, tra profumi familiari, ricette autentiche e il piacere di condividere la tavola.',
    },
    booking: {
      eyebrow: 'Prenota il tuo tavolo',
      title: 'La buona cucina non si racconta soltanto. Si vive.',
      body:
        'Un pranzo in famiglia, una cena speciale o una serata tra amici: ogni occasione è quella giusta per ritrovarsi da Olio Piccante. Ti aspettiamo per condividere il gusto della tradizione.',
      whatsappLabel: 'Prenota su WhatsApp',
      callLabel: 'Chiamaci',
      mapsLabel: 'Apri su Maps',
      whatsappCompactLabel: 'WhatsApp',
      callCompactLabel: 'Chiama',
    },
    menuPage: {
      eyebrow: 'Menu digitale',
      title: 'Il nostro menu',
      description: 'Primi, secondi e pizze della casa. Seleziona una categoria per sfogliare i piatti.',
      backLabel: 'Torna alla home',
    },
  },
} as const;
