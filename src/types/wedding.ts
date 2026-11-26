export type LuxuryThemeId =
  | 'emerald-gold'
  | 'black-champagne'
  | 'burgundy-gold'
  | 'royal-blue-silver'
  | 'ivory-rose-gold'
  | 'maroon-cream';

export type OrnamentStyle =
  | 'mughal-arch'
  | 'art-deco-filigree'
  | 'royal-jaali'
  | 'celestial-crest'
  | 'botanical-crest'
  | 'heritage-mandala';

export interface LuxuryThemeTokens {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  accent: string;
}

export interface LuxuryEditorialLightTokens {
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
}

export interface LuxuryThemePreset {
  id: LuxuryThemeId;
  name: string;
  subtitle: string;
  ornamentStyle: OrnamentStyle;
  tokens: LuxuryThemeTokens;
  editorialLight: LuxuryEditorialLightTokens;
}

export interface StoryMilestone {
  id: string;
  yearOrSeason: string;
  title: string;
  location?: string;
  narrative: string;
  image: string;
  imageAlt: string;
  pullQuote?: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  subtitle?: string;
  date: string;
  time: string;
  venue: string;
  venueAddress?: string;
  dressCode?: string;
  dressCodeNote?: string;
  description: string;
  image: string;
  imageAlt?: string;
  mapsUrl?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  category?: string;
  aspect?: 'portrait' | 'landscape' | 'tall' | 'wide';
}

export interface GalleryVideo {
  id: string;
  title: string;
  subtitle?: string;
  duration?: string;
  poster: string;
  src?: string;
  embedUrl?: string;
}

export interface HospitalityNote {
  label: string;
  detail: string;
}

export interface WeddingConfig {
  id: string;
  couple: {
    partner1First: string;
    partner1Last?: string;
    partner2First: string;
    partner2Last?: string;
    monogram: string;
    hashtag?: string;
    weddingDateISO: string;
    weddingDateDisplay: string;
    locationDisplay: string;
  };
  opening?: {
    enabled: boolean;
    eyebrow?: string;
    greeting: string;
    personalizedPrefix?: string;
    enterLabel?: string;
  };
  hero: {
    eyebrow?: string;
    tagline?: string;
    backgroundImage: string;
    posterImage?: string;
    videoUrl?: string;
    scrollLabel?: string;
  };
  family: {
    eyebrow?: string;
    heading: string;
    brideFamily: {
      relationLabel: string;
      names: string;
      lineage?: string;
    };
    groomFamily: {
      relationLabel: string;
      names: string;
      lineage?: string;
    };
    invitationMessage: string;
    blessingsQuote?: string;
  };
  story?: {
    eyebrow?: string;
    heading: string;
    subtitle?: string;
    milestones: StoryMilestone[];
  };
  countdown: {
    eyebrow?: string;
    heading: string;
    completedHeading: string;
    completedMessage: string;
  };
  events: {
    eyebrow?: string;
    heading: string;
    subtitle?: string;
    items: WeddingEvent[];
  };
  gallery?: {
    eyebrow?: string;
    heading: string;
    subtitle?: string;
    items: GalleryItem[];
    videos?: GalleryVideo[];
  };
  venue: {
    eyebrow?: string;
    heading: string;
    name: string;
    tagline?: string;
    addressLines: string[];
    cityCountry: string;
    description: string;
    heroImage: string;
    secondaryImage?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
    mapsUrl: string;
    directionsLabel?: string;
    hospitalityNotes?: HospitalityNote[];
  };
  closing: {
    eyebrow?: string;
    heading: string;
    message: string;
    familySignOff: string;
    coupleSignOff: string;
    dateDisplay: string;
    backgroundImage?: string;
  };
  media?: {
    audio?: {
      title: string;
      subtitle?: string;
      src: string;
    };
    whatsappShareText?: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  theme: {
    presetId: LuxuryThemeId;
    overrides?: Partial<LuxuryThemeTokens>;
  };
}
