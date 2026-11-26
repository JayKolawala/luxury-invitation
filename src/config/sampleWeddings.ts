import type { WeddingConfig } from '../types/wedding';

export const royalHeritageWedding: WeddingConfig = {
  id: 'royal-heritage-udaipur',
  couple: {
    partner1First: 'Aarav',
    partner1Last: 'Singhania',
    partner2First: 'Meera',
    partner2Last: 'Rathore',
    monogram: 'A & M',
    hashtag: '#AaravKiMeera',
    weddingDateISO: '2027-02-14T16:30:00+05:30',
    weddingDateDisplay: '14 February 2027',
    locationDisplay: 'Udaipur, Rajasthan',
  },
  opening: {
    enabled: true,
    eyebrow: 'An Imperial Celebration',
    greeting: 'Together with their families, request the honour of your presence',
    personalizedPrefix: 'Cordially welcoming',
    enterLabel: 'Enter Invitation',
  },
  hero: {
    eyebrow: 'Save the Dates · 12–14 February 2027',
    tagline: 'Three twilight evenings of heritage, music, and sacred vows upon the Lake of Dreams.',
    backgroundImage: '/images/hero-couple.jpg',
    posterImage: '/images/hero-couple.jpg',
    scrollLabel: 'Scroll to Unfold',
  },
  family: {
    eyebrow: 'The Families',
    heading: 'With the Blessings of Our Elders',
    brideFamily: {
      relationLabel: 'Daughter of',
      names: 'Maharajkumari Devika & Kunwar Vikramaditya Rathore',
      lineage: 'House of Mewar · Jodhpur',
    },
    groomFamily: {
      relationLabel: 'Son of',
      names: 'Smt. Gayatri Devi & Shri Harshvardhan Singhania',
      lineage: 'Singhania Estate · New Delhi',
    },
    invitationMessage:
      'With hearts full of gratitude and joy, our families invite you to gather beneath the carved arches of Jagmandir Island Palace as Aarav and Meera begin their lifelong journey together.',
    blessingsQuote: '“Two souls, one timeless rhythm — written in starlight, sealed in heritage.”',
  },
  story: {
    eyebrow: 'Chronicle',
    heading: 'A Story Woven in Quiet Moments',
    subtitle: 'From an unexpected conversation in a rainy Jaipur courtyard to a promise beside Lake Pichola.',
    milestones: [
      {
        id: 'first-encounter',
        yearOrSeason: 'Monsoon · 2022',
        title: 'An Evening in Jaipur',
        location: 'Rambagh Colonnade, Jaipur',
        narrative:
          'What began as a shared table during a classical sitar recital stretched past midnight—long after the lanterns had dimmed and the rain softened against the sandstone.',
        image: '/images/story-proposal.jpg',
        imageAlt: 'Couple walking beneath carved stone colonnades during twilight mist',
        pullQuote: 'In the stillness between ragas, we found a conversation that never truly ended.',
      },
      {
        id: 'the-seasons',
        yearOrSeason: 'Winter · 2024',
        title: 'Across Continents & Letters',
        location: 'London · New Delhi',
        narrative:
          'Through two winters of handwritten postcards, midnight calls, and stolen weekends at antique bookshops, distance only deepened the quiet certainty between us.',
        image: '/images/gallery-details.jpg',
        imageAlt: 'Antique gold heirlooms, emerald silk, and hand-calligraphed correspondence',
      },
      {
        id: 'the-promise',
        yearOrSeason: 'Autumn · 2025',
        title: 'Sunset on Lake Pichola',
        location: 'Marble Terrace, Udaipur',
        narrative:
          'As golden dusk settled over the Aravalli hills and bells drifted from the shore, Aarav asked a single question—and Meera answered before the sun touched the water.',
        image: '/images/story-engagement.jpg',
        imageAlt: 'Couple holding hands on a white marble lakeside palace terrace at sunset',
        pullQuote: 'Every road we travelled had always led back to these waters.',
      },
    ],
  },
  countdown: {
    eyebrow: 'Anticipation',
    heading: 'Until the Royal Procession Begins',
    completedHeading: 'The Celebrations Have Begun',
    completedMessage: 'We are delighted to welcome you to Udaipur as we celebrate the union of Aarav & Meera.',
  },
  events: {
    eyebrow: 'The Festivities',
    heading: 'Three Days of Celebration',
    subtitle: 'Each gathering is thoughtfully curated across Udaipur’s historic courtyards and lakefront pavilions.',
    items: [
      {
        id: 'mehendi',
        name: 'Sundowner Mehendi',
        subtitle: 'Saffron, Marigolds & Folk Melodies',
        date: 'Friday, 12 February 2027',
        time: '1:00 PM – 5:30 PM',
        venue: 'Zenana Mahal Courtyard',
        venueAddress: 'City Palace Complex, Udaipur',
        dressCode: 'Heritage Botanicals & Sunlit Silks',
        dressCodeNote: 'Sage, marigold, ivory & breathable organza',
        description:
          'An afternoon garden soirée filled with traditional Rajasthani folk musicians, artisanal henna artistry, hand-pressed citrus elixirs, and sunlit courtyard lounging.',
        image: '/images/event-mehendi.jpg',
        imageAlt: 'Sunlit palace courtyard garden decorated with marigold and jasmine garlands',
        mapsUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan',
      },
      {
        id: 'sangeet',
        name: 'The Royal Sangeet',
        subtitle: 'Lanterns, Velvet & Symphony',
        date: 'Friday, 12 February 2027',
        time: '7:30 PM Onwards',
        venue: 'Durbar Hall & Terrace',
        venueAddress: 'Fateh Prakash Palace, Udaipur',
        dressCode: 'Regal Jewel Tones & Black Tie Indian',
        dressCodeNote: 'Emerald, obsidian, antique gold & shimmer',
        description:
          'Beneath hundreds of suspended brass lanterns, families and close friends take the stage for choreographed tributes, Sufi strings, and late-night courtyard revelry.',
        image: '/images/event-sangeet.jpg',
        imageAlt: 'Nighttime palace courtyard glowing with brass lanterns and emerald velvet',
        mapsUrl: 'https://maps.google.com/?q=Fateh+Prakash+Palace+Udaipur',
      },
      {
        id: 'ceremony',
        name: 'Baraat & Sacred Pheras',
        subtitle: 'The Waterfront Mandap',
        date: 'Saturday, 13 February 2027',
        time: '3:30 PM – 6:45 PM',
        venue: 'Jagmandir Island Palace',
        venueAddress: 'Lake Pichola, Udaipur',
        dressCode: 'Traditional Royal Indian Couture',
        dressCodeNote: 'Pastel silks, heritage sarees & bandhgalas',
        description:
          'Boats depart Bansi Ghat at 3:00 PM for the island palace. As dusk settles over the reflecting pool, Vedic chants and jasmine garlands frame the seven sacred vows.',
        image: '/images/event-ceremony.jpg',
        imageAlt: 'Royal wedding mandap set beside a palace reflecting pool with ivory jasmine',
        mapsUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur',
      },
      {
        id: 'reception',
        name: 'The Candlelit Imperial Banquet',
        subtitle: 'A Black-Tie Gala Finale',
        date: 'Sunday, 14 February 2027',
        time: '8:00 PM – Midnight',
        venue: 'Darikhana Palace Pavilion',
        venueAddress: 'Jagmandir Island, Udaipur',
        dressCode: 'Black Tie / Timeless Couture',
        dressCodeNote: 'Floor-length silhouettes, tuxedos & heirloom jewels',
        description:
          'An intimate multi-course royal Rajasthani and continental tasting dinner illuminated solely by tall antique brass candelabras, followed by champagne toasts under the stars.',
        image: '/images/event-reception.jpg',
        imageAlt: 'Candlelit banquet table with antique brass candelabras and crystal glassware',
        mapsUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur',
      },
    ],
  },
  gallery: {
    eyebrow: 'Editorial Portfolio',
    heading: 'Frames of Heritage & Grace',
    subtitle: 'Portraits, heirlooms, and architectural studies leading up to the celebration.',
    items: [
      {
        id: 'gal-1',
        src: '/images/hero-couple.jpg',
        alt: 'Aarav and Meera beneath sandstone palace arches at twilight',
        caption: 'Twilight Portrait · Sandstone Colonnade',
        category: 'Portraits',
        aspect: 'wide',
      },
      {
        id: 'gal-2',
        src: '/images/story-engagement.jpg',
        alt: 'Couple on marble lakeside terrace at sunset',
        caption: 'Golden Hour · Lake Pichola',
        category: 'Portraits',
        aspect: 'portrait',
      },
      {
        id: 'gal-3',
        src: '/images/gallery-details.jpg',
        alt: 'Antique kundan jewelry, emerald silk, and wax-sealed stationery',
        caption: 'Heirlooms & Bespoke Stationery',
        category: 'Details',
        aspect: 'portrait',
      },
      {
        id: 'gal-4',
        src: '/images/event-ceremony.jpg',
        alt: 'Reflecting pool mandap decorated in ivory florals',
        caption: 'The Island Mandap Study',
        category: 'Palace',
        aspect: 'landscape',
      },
      {
        id: 'gal-5',
        src: '/images/story-proposal.jpg',
        alt: 'Silhouette under carved stone colonnades in evening mist',
        caption: 'Evening Walk · Jaipur',
        category: 'Portraits',
        aspect: 'tall',
      },
      {
        id: 'gal-6',
        src: '/images/venue-palace.jpg',
        alt: 'Palace reflection on calm lake at dusk',
        caption: 'Jagmandir Reflections at Dusk',
        category: 'Palace',
        aspect: 'wide',
      },
    ],
    videos: [
      {
        id: 'film-1',
        title: 'Udaipur Prelude — The Invitation Film',
        subtitle: 'Shot on 35mm across Lake Pichola & City Palace',
        duration: '01:48',
        poster: '/images/venue-palace.jpg',
      },
    ],
  },
  venue: {
    eyebrow: 'Destination',
    heading: 'The Sanctuary on Lake Pichola',
    name: 'Jagmandir Island Palace',
    tagline: 'A 17th-Century Marble Sanctuary Floating on Lake Pichola',
    addressLines: ['Jagmandir Island, Lake Pichola', 'Bansi Ghat Jetty Boarding Point'],
    cityCountry: 'Udaipur, Rajasthan 313001, India',
    description:
      'Built in 1620 by Maharana Karan Singh, the sandstone and marble island palace sits serene at the southern end of Lake Pichola. Private heritage boats will ferry guests continuously from Bansi Ghat Jetty.',
    heroImage: '/images/venue-palace.jpg',
    secondaryImage: '/images/event-ceremony.jpg',
    coordinates: { lat: 24.5675, lng: 73.6778 },
    mapsUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur',
    directionsLabel: 'Open in Google Maps',
    hospitalityNotes: [
      {
        label: 'Nearest Airport',
        detail: 'Maharana Pratap Airport (UDR) — 40 minutes by private chauffeur.',
      },
      {
        label: 'Boat Transfers',
        detail: 'Dedicated palace launches depart Bansi Ghat every 15 minutes.',
      },
      {
        label: 'Concierge Desk',
        detail: 'Hospitality hosts will greet guests upon arrival at Udaipur hotels.',
      },
    ],
  },
  closing: {
    eyebrow: 'With Gratitude',
    heading: 'Until We Gather Beneath the Stars',
    message:
      'Your love, prayers, and presence are the greatest gift we could ask for as we step into a new chapter together.',
    familySignOff: 'The Rathore & Singhania Families',
    coupleSignOff: 'Aarav & Meera',
    dateDisplay: '12 – 14 February 2027 · Udaipur',
    backgroundImage: '/images/venue-palace.jpg',
  },
  media: {
    audio: {
      title: 'Midnight Sitar & Tanpura Prelude',
      subtitle: 'Ambient Palace Score',
      src: '/audio/royal-ambient.wav',
    },
    whatsappShareText:
      'You are cordially invited to the royal wedding celebration of Aarav & Meera in Udaipur (12–14 February 2027). View the luxury digital invitation:',
  },
  seo: {
    title: 'Aarav & Meera — Royal Wedding Invitation · Udaipur',
    description:
      'Join the Singhania & Rathore families at Jagmandir Island Palace, Udaipur on 12–14 February 2027.',
    ogImage: '/images/hero-couple.jpg',
  },
  theme: {
    presetId: 'emerald-gold',
  },
};

export const minimalIntimateWedding: WeddingConfig = {
  id: 'intimate-palace-minimal',
  couple: {
    partner1First: 'Kabir',
    partner2First: 'Naina',
    monogram: 'K & N',
    weddingDateISO: '2027-04-10T17:00:00+05:30',
    weddingDateDisplay: '10 April 2027',
    locationDisplay: 'Jaipur, India',
  },
  opening: {
    enabled: false,
    greeting: 'Request the pleasure of your company',
  },
  hero: {
    eyebrow: 'An Intimate Gathering',
    backgroundImage: '/images/story-engagement.jpg',
    scrollLabel: 'Continue',
  },
  family: {
    eyebrow: 'Invitation',
    heading: 'Together With Our Families',
    brideFamily: {
      relationLabel: 'Bride’s Parents',
      names: 'Anjali & Rajeshwar Mehta',
    },
    groomFamily: {
      relationLabel: 'Groom’s Parents',
      names: 'Kavita & Siddharth Kapoor',
    },
    invitationMessage:
      'We warmly invite our closest family and friends to celebrate an intimate afternoon of vows and candlelit dining in Jaipur.',
  },
  countdown: {
    eyebrow: 'Countdown',
    heading: 'Counting the Days',
    completedHeading: 'Today Is the Day',
    completedMessage: 'We cannot wait to celebrate with you this evening.',
  },
  events: {
    eyebrow: 'Schedule',
    heading: 'The Celebration',
    items: [
      {
        id: 'ceremony-minimal',
        name: 'Sunset Vows',
        date: 'Saturday, 10 April 2027',
        time: '5:00 PM',
        venue: 'Samode Garden Pavilion',
        description: 'An intimate sunset ceremony surrounded by white roses and classical strings.',
        image: '/images/event-ceremony.jpg',
      },
      {
        id: 'dinner-minimal',
        name: 'Courtyard Dinner',
        date: 'Saturday, 10 April 2027',
        time: '7:30 PM',
        venue: 'The Marble Terrace',
        description: 'Candlelit dinner under the stars with acoustic music and champagne toasts.',
        image: '/images/event-reception.jpg',
      },
    ],
  },
  venue: {
    eyebrow: 'Venue',
    heading: 'Heritage Garden Sanctuary',
    name: 'Samode Palace Gardens',
    addressLines: ['Village Samode, Tehsil Chomu'],
    cityCountry: 'Jaipur, Rajasthan 303806',
    description: 'Nestled among rugged Aravalli hills just outside Jaipur.',
    heroImage: '/images/venue-palace.jpg',
    mapsUrl: 'https://maps.google.com/?q=Samode+Palace+Jaipur',
  },
  closing: {
    heading: 'With Love & Gratitude',
    message: 'Thank you for being part of our cherished circle.',
    familySignOff: 'Mehta & Kapoor Families',
    coupleSignOff: 'Kabir & Naina',
    dateDisplay: '10 April 2027 · Jaipur',
  },
  seo: {
    title: 'Kabir & Naina — Intimate Wedding Invitation',
    description: 'Join Kabir & Naina in Jaipur on 10 April 2027.',
    ogImage: '/images/story-engagement.jpg',
  },
  theme: {
    presetId: 'ivory-rose-gold',
  },
};

export const SAMPLE_WEDDINGS: Record<string, WeddingConfig> = {
  royal: royalHeritageWedding,
  minimal: minimalIntimateWedding,
};
