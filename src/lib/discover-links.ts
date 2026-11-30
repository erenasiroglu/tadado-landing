import { COMICS_COPY } from "@/lib/campaign-pages/comics";
import { EVENTS_COPY } from "@/lib/campaign-pages/events";
import { TRENDING_COPY } from "@/lib/campaign-pages/trending";
import { localeHref, type Dictionary, type Locale } from "@/lib/i18n";

export interface DiscoverLink {
  href: string;
  label: string;
}

/**
 * Campaign pages promoted in the header, mobile menu and footer, in priority order:
 * Trending now, Superhero season, Compare, Events. Labels come from each page's own copy,
 * so they stay in sync with the page eyebrow in every locale.
 * Server-only (imports the full campaign copy): pass the result to client components.
 */
export function getDiscoverLinks(locale: Locale, dict: Dictionary): DiscoverLink[] {
  return [
    { href: localeHref(locale, "trending"), label: TRENDING_COPY[locale].eyebrow },
    { href: localeHref(locale, "comics"), label: COMICS_COPY[locale].eyebrow },
    { href: localeHref(locale, "compare"), label: dict.nav.compare },
    { href: localeHref(locale, "events"), label: EVENTS_COPY[locale].eyebrow },
  ];
}
