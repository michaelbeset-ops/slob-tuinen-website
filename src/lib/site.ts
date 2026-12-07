// src/lib/site.ts  (sitefront-seo, aangepast voor build.format 'file' en trailingSlash 'never')
// Eén bron voor bedrijfsgegevens (NAP): seo.config.json in de root van het project.
// Lege velden betekenen "onbekend": schema en llms.txt laten ze weg.
import config from '../../seo.config.json';

type Hours = { days: string[]; opens: string; closes: string };

export const seo = config as typeof config & { mode?: string };
export const business = seo.business as typeof seo.business & {
  openingHours: Hours[];
  areaServed: string[];
  sameAs: string[];
  extra?: Record<string, unknown>;
};

/** Site-URL zonder slash aan het eind: https://slobtuinen.nl */
export const siteUrl = seo.site.replace(/\/$/, '');

/** Pad naar absolute URL, ZONDER slash aan het eind (live URL's van slobtuinen.nl).
 *  De homepage is https://slobtuinen.nl (zo staat hij als canonical live). */
export function absUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  const m = path.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  let p = m[1] || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return (p === '/' ? siteUrl : siteUrl + p) + m[2];
}

/** Staat dit pad in ignorePaths (= noindex en niet in de sitemap)? */
export function isIgnored(pathname: string): boolean {
  const p = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  return (seo.ignorePaths as string[]).some((i) => (i.replace(/\/+$/, '') || '/') === p);
}
