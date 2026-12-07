// src/lib/schema.ts  (sitefront-seo)
// JSON-LD-bouwstenen. Alles verwijst naar één entiteit via @id. De @id's (#bedrijf, #website)
// zijn gelijk aan die van de oude Next.js-site, zodat Google dezelfde entiteit blijft zien.
// Regel: alleen markeren wat ook zichtbaar op de pagina staat, en alleen echte gegevens.
import { seo, business, siteUrl, absUrl } from './site';
import { SERVICES } from '../data/slob';

const LANG = seo.language || 'nl-NL';
type Node = Record<string, unknown>;
const clean = (o: Node): Node =>
  Object.fromEntries(
    Object.entries(o).filter(([, v]) => v !== '' && v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0)),
  );

/** Basis-URL met slash, zoals de oude site die in schema gebruikte. */
export const SITE_ROOT = `${siteUrl}/`;
export const BUSINESS_ID = `${SITE_ROOT}#bedrijf`;
export const WEBSITE_ID = `${SITE_ROOT}#website`;

/** Het bedrijf. Bewust geen aggregateRating: Google toont geen sterren voor reviews op het eigen bedrijf. */
export function businessNode(): Node {
  const b = business;
  return clean({
    '@type': b.schemaType || 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: b.name,
    alternateName: b.alternateName,
    legalName: b.legalName,
    description: b.description,
    url: SITE_ROOT,
    image: b.image ? `${siteUrl}${b.image}` : undefined,
    logo: b.logo ? `${siteUrl}${b.logo}` : undefined,
    telephone: b.phone,
    email: b.email,
    address: clean({
      '@type': 'PostalAddress',
      streetAddress: b.showAddress ? b.street : undefined,
      postalCode: b.showAddress ? b.postalCode : undefined,
      addressLocality: b.city,
      addressRegion: b.region,
      addressCountry: b.country || 'NL',
    }),
    openingHoursSpecification: (b.openingHours || []).map((o) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: o.days, opens: o.opens, closes: o.closes,
    })),
    areaServed: b.areaServed,
    priceRange: b.priceRange,
    foundingDate: b.foundingYear,
    founder: b.founder ? { '@type': 'Person', name: b.founder } : undefined,
    vatID: b.vatID,
    identifier: b.kvk ? [{ '@type': 'PropertyValue', propertyID: 'KvK', value: b.kvk }] : undefined,
    knowsAbout: SERVICES.map((s) => s.title),
    sameAs: [...(b.sameAs || []), b.gbpUrl].filter(Boolean),
    ...(b.extra || {}),
  });
}

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: business.name,
    alternateName: business.alternateName?.[0],
    url: SITE_ROOT,
    inLanguage: LANG,
    publisher: { '@id': BUSINESS_ID },
  };
}

/** Per pagina: koppelt de pagina aan site en bedrijf. */
export function webPageNode(p: { url: string; title: string; description?: string; type?: string; image?: string }): Node {
  return clean({
    '@type': p.type || 'WebPage',
    '@id': `${p.url === siteUrl ? SITE_ROOT : p.url}#webpage`,
    url: p.url,
    name: p.title,
    description: p.description,
    inLanguage: LANG,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    primaryImageOfPage: p.image ? { '@type': 'ImageObject', url: absUrl(p.image) } : undefined,
  });
}
