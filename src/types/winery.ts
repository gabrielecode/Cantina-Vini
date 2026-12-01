export type Language = 'it' | 'de' | 'en';

export type ExperienceId = 'vineyard-walk' | 'riserva-vertical' | 'harvest-table';

export interface ExperienceItem {
  id: ExperienceId;
  title: string;
  subtitle: string;
  duration: string;
  pricePerGuest: number;
  groupSize: string;
  highlights: string[];
  includes: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export type WineCategory = 'all' | 'red' | 'white-rose';

export interface WineItem {
  id: string;
  name: string;
  vintage: string;
  appellation: string;
  category: 'red' | 'white-rose';
  categoryLabel: string;
  priceChf: number;
  aging: string;
  alcohol: string;
  servingTemp: string;
  tastingNote: string;
  pairing: string;
  soilNote: string;
  image?: string;
  labelTone: 'burgundy' | 'olive' | 'terracotta' | 'rose';
}

export interface ParcelItem {
  id: string;
  name: string;
  altitude: string;
  slope: string;
  soil: string;
  yield: string;
  harvestWindow: string;
  aging: string;
  story: string;
  grapeFocus: string;
  elevationRatio: number;
}

export interface PressQuote {
  id: string;
  quote: string;
  publication: string;
  detail: string;
}

export interface WineryCopy {
  banner: string;
  nav: {
    experiences: string;
    wines: string;
    estate: string;
    reserve: string;
    bookCta: string;
  };
  hero: {
    regionLabel: string;
    headline: string;
    subheadline: string;
    quote: string;
    quoteAttribution: string;
    cta: string;
    secondaryLink: string;
  };
  terroir: {
    kicker: string;
    title: string;
    subtitle: string;
    metrics: {
      altitude: string;
      soil: string;
      yield: string;
      aging: string;
    };
  };
  press: {
    prevLabel: string;
    nextLabel: string;
  };
  process: {
    title: string;
    subtitle: string;
    steps: {
      title: string;
      caption: string;
    }[];
  };
  experiencesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    perGuest: string;
    selectCta: string;
    selectedCta: string;
  };
  winesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      red: string;
      whiteRose: string;
    };
    agingLabel: string;
    tempLabel: string;
    pairingLabel: string;
    soilLabel: string;
    addPickup: string;
    addedPickup: string;
  };
  booking: {
    kicker: string;
    title: string;
    subtitle: string;
    hospitalityTitle: string;
    hospitalityNotes: {
      label: string;
      value: string;
    }[];
    fields: {
      experience: string;
      date: string;
      time: string;
      guests: string;
      language: string;
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      trainPickup: string;
      notes: string;
      notesPlaceholder: string;
      cellarPreorder: string;
      removeBottle: string;
    };
    summary: {
      totalEstimate: string;
      payableAtEstate: string;
      cta: string;
    };
    errors: {
      name: string;
      email: string;
      date: string;
      pastDate: string;
      guests: string;
    };
    confirmation: {
      badge: string;
      title: string;
      subtitle: string;
      referenceLabel: string;
      experienceLabel: string;
      dateTimeLabel: string;
      guestsLabel: string;
      languageLabel: string;
      pickupBottlesLabel: string;
      totalLabel: string;
      sendEmailButton: string;
      modifyButton: string;
    };
  };
  footer: {
    tagline: string;
    address: string;
    hours: string;
    contact: string;
    copyright: string;
  };
}
