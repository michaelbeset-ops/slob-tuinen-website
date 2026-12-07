// /sitemap.xml: gegenereerd uit dezelfde data als de pagina's, zodat een nieuw
// project of een nieuwe plaats vanzelf meekomt. URL's zonder slash aan het eind.
import type { APIRoute } from 'astro';
import { LOCATIONS, PROJECTS, SERVICES } from '../data/slob';

const SITE_URL = 'https://slobtuinen.nl';

type Entry = { url: string; lastModified?: string; changeFrequency: string; priority: number };

export const GET: APIRoute = () => {
  const projects = PROJECTS.filter((p) => p.slug);
  // Nieuwste projectdatum, als lastmod voor de pagina's die projecten tonen.
  const newestProject = projects
    .map((p) => p.date)
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1);

  const entries: Entry[] = [
    { url: `${SITE_URL}/`, lastModified: newestProject, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/offerte`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/over-ons`, changeFrequency: 'monthly', priority: 0.8 },
    ...LOCATIONS.map((l) => ({ url: `${SITE_URL}/hovenier/${l.slug}`, lastModified: newestProject, changeFrequency: 'monthly', priority: 0.9 })),
    ...SERVICES.map((s) => ({ url: `${SITE_URL}/diensten/${s.id}`, changeFrequency: 'monthly', priority: 0.8 })),
    ...projects.map((p) => ({ url: `${SITE_URL}/projecten/${p.slug}`, lastModified: p.date, changeFrequency: 'yearly', priority: 0.7 })),
    { url: `${SITE_URL}/algemene-voorwaarden`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/privacybeleid`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/cookiebeleid`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((e) =>
      [
        '<url>',
        `<loc>${e.url}</loc>`,
        e.lastModified ? `<lastmod>${e.lastModified}</lastmod>` : '',
        `<changefreq>${e.changeFrequency}</changefreq>`,
        `<priority>${e.priority}</priority>`,
        '</url>',
      ].filter(Boolean).join('\n'),
    ),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
