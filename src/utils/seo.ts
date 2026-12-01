import type { Language } from '../types/winery';

const SEO_BY_LANGUAGE: Record<
  Language,
  {
    title: string;
    description: string;
    locale: string;
  }
> = {
  en: {
    title: 'Tenuta Valmara – Winery & Tastings in Mendrisiotto',
    description:
      'Walk dry-stone Merlot terraces in Castel San Pietro, Ticino, and book private cellar tastings or pergola lunches with the Bernasconi family.',
    locale: 'en_CH',
  },
  de: {
    title: 'Tenuta Valmara – Weingut & Degustation Mendrisiotto',
    description:
      'Spazieren Sie durch Tessiner Merlot-Terrassen in Castel San Pietro und reservieren Sie private Keller-Degustationen bei Familie Bernasconi.',
    locale: 'de_CH',
  },
  it: {
    title: 'Tenuta Valmara – Cantina e Degustazioni Mendrisiotto',
    description:
      'Passeggiate tra i filari di Merlot a Castel San Pietro, Ticino, e prenotate degustazioni in cantina o pranzi sotto la pergola.',
    locale: 'it_CH',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function syncSeoMetadata(language: Language) {
  if (typeof window === 'undefined') return;

  const entry = SEO_BY_LANGUAGE[language];
  const baseUrl = window.location.origin + window.location.pathname;
  const currentUrl =
    language === 'en' ? baseUrl : `${baseUrl}?lang=${language}`;
  const ogImageUrl = `${window.location.origin}/src/assets/images/hero_mendrisiotto_vineyard_1796121114455.jpg`;

  document.documentElement.lang = language;
  document.title = entry.title;

  upsertMeta('name', 'description', entry.description);
  upsertMeta('property', 'og:title', entry.title);
  upsertMeta('property', 'og:description', entry.description);
  upsertMeta('property', 'og:url', currentUrl);
  upsertMeta('property', 'og:image', ogImageUrl);
  upsertMeta('property', 'og:locale', entry.locale);

  upsertMeta('name', 'twitter:title', entry.title);
  upsertMeta('name', 'twitter:description', entry.description);
  upsertMeta('name', 'twitter:image', ogImageUrl);

  upsertLink('canonical', currentUrl);
  upsertLink('alternate', `${baseUrl}?lang=it`, 'it-CH');
  upsertLink('alternate', `${baseUrl}?lang=de`, 'de-CH');
  upsertLink('alternate', `${baseUrl}?lang=en`, 'en-CH');
  upsertLink('alternate', baseUrl, 'x-default');
}
