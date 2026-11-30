import Link from "@/components/ui/app-link";

import { getDecksHubHref, SEO_DECK_KEYS } from "@/lib/deck-catalog";
import { deckSlugFor } from "@/lib/deck-slugs";
import type { Dictionary, Locale } from "@/lib/i18n";
import { modePageHref } from "@/lib/mode-pages";

/** Crawlable deck links for search engines (visually hidden). */
export function DecksNavCrawlLinks({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <nav className="sr-only" aria-label={dict.nav.decks}>
      <ul>
        <li>
          <Link href={modePageHref(locale, "ai-decks")}>{dict.nav.aiDecks}</Link>
        </li>
        <li>
          <Link href={getDecksHubHref(locale)}>
            {dict.ui.allDecks}
          </Link>
        </li>
        {SEO_DECK_KEYS.map((key) => (
          <li key={key}>
            <Link href={`/${locale}/decks/${deckSlugFor(locale, key)}`}>
              {dict.decks.items[key].name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
