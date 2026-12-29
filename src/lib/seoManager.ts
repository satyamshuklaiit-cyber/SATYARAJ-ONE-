export const SITE_ORIGIN = 'https://satyarajone.in';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/icon-512.png`;

export interface SeoMetaConfig {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  image?: string;
  robots?: string;
  jsonLd?: Array<Record<string, unknown>>;
}

const DYNAMIC_JSONLD_ATTR = 'data-sr1-seo-jsonld';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Updates document <title>, meta description, canonical URL, OpenGraph, Twitter Card,
 * robots directive, and route-scoped JSON-LD structured data cleanly on SPA navigation.
 */
export function applyRouteSeo(config: SeoMetaConfig): void {
  if (typeof document === 'undefined') return;
  const cleanPath = config.path.startsWith('/') ? config.path : `/${config.path}`;
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`;
  const imageUrl = config.image || DEFAULT_OG_IMAGE;

  document.title = config.title;
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'robots', config.robots || 'index, follow');
  upsertCanonical(canonicalUrl);

  upsertMeta('property', 'og:type', config.ogType || 'website');
  upsertMeta('property', 'og:site_name', 'SatyaRaj ONE');
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', imageUrl);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertMeta('name', 'twitter:image', imageUrl);

  // Replace only route-scoped JSON-LD scripts (preserve core static index.html @graph)
  document.head.querySelectorAll(`script[${DYNAMIC_JSONLD_ATTR}]`).forEach((n) => n.remove());
  if (config.jsonLd && config.jsonLd.length > 0) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute(DYNAMIC_JSONLD_ATTR, 'true');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': config.jsonLd,
    });
    document.head.appendChild(script);
  }
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path.startsWith('/') ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildCourseJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  educationalLevel?: string;
}): Record<string, unknown> {
  return {
    '@type': 'Course',
    name: opts.name,
    description: opts.description,
    url: `${SITE_ORIGIN}${opts.path}`,
    inLanguage: ['en-IN', 'hi-IN'],
    educationalLevel: opts.educationalLevel || 'Competitive Exam Preparation',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'SatyaRaj ONE',
      sameAs: SITE_ORIGIN,
    },
    offers: {
      '@type': 'Offer',
      category: 'Free',
      price: '0',
      priceCurrency: 'INR',
    },
  };
}

export function buildArticleJsonLd(opts: {
  headline: string;
  description: string;
  path: string;
  authorName: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}): Record<string, unknown> {
  return {
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    url: `${SITE_ORIGIN}${opts.path}`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified || opts.datePublished,
    inLanguage: 'en-IN',
    image: opts.image || DEFAULT_OG_IMAGE,
    author: {
      '@type': 'Organization',
      name: opts.authorName || 'SatyaRaj ONE Editorial',
      url: SITE_ORIGIN,
    },
    publisher: {
      '@type': 'Organization',
      name: 'SatyaRaj ONE',
      logo: {
        '@type': 'ImageObject',
        url: DEFAULT_OG_IMAGE,
      },
    },
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}
