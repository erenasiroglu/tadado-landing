import Link from "@/components/ui/app-link";

import { BrandLockup } from "@/components/brand/brand-lockup";
import { blogHref, localeHref, type Dictionary, type Locale } from "@/lib/i18n";
import { modePageHref } from "@/lib/mode-pages";
import { getDiscoverLinks } from "@/lib/discover-links";
import { getHomeCopy } from "@/lib/home-copy";
import { isNightLandingTheme } from "@/lib/landing-theme";
import { cn } from "@/lib/utils";

import { DecksNavCrawlLinks } from "./DecksNavCrawlLinks";
import { DecksNavMenu } from "./DecksNavMenu";
import { LanguageMenu } from "./LanguageMenu";
import { MobileNavSheet } from "./MobileNavSheet";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
  /** Midnight header that blends into the Halloween hero (home page only). */
  dark?: boolean;
}

const navLinkClass =
  "cursor-pointer text-sm font-medium text-muted-foreground transition-colors hover:text-ink";

function homeHref(locale: Locale, hash: string) {
  return `${localeHref(locale)}${hash}`;
}

export function Header({ locale, dict, dark = false }: HeaderProps) {
  const night = dark && isNightLandingTheme();
  // Campaign pages first (Trending, Superhero season, Compare, Events), then the evergreen pages.
  // Home anchors (Play, FAQ, How it works) and Team stay in the mobile menu and the footer.
  const discoverLinks = getDiscoverLinks(locale, dict);
  const pageLinks = [
    { href: modePageHref(locale, "ai-decks"), label: dict.nav.aiDecks },
    { href: blogHref(locale), label: dict.nav.blog },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/60 bg-paper/72 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md",
        night && "site-header--halloween backdrop-blur-none",
      )}
    >
      <div className="section-shell flex h-14 min-h-14 items-center justify-between gap-4 md:h-16 md:min-h-16">
        <BrandLockup locale={locale} />

        <DecksNavCrawlLinks locale={locale} dict={dict} />
        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label={dict.a11y.mainNav}>
          <a
            href={homeHref(locale, "#christmas")}
            className={cn(navLinkClass, "inline-flex items-center gap-1.5 whitespace-nowrap font-bold", night && "header-season-link")}
          >
            <span aria-hidden>✦</span>
            {getHomeCopy(locale).xmas.deck}
          </a>
          {discoverLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn(navLinkClass, "whitespace-nowrap")}>
              {link.label}
            </Link>
          ))}
          {pageLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn(navLinkClass, "hidden whitespace-nowrap xl:inline")}>
              {link.label}
            </Link>
          ))}
          <DecksNavMenu locale={locale} dict={dict} linkClassName={navLinkClass} />
          <LanguageMenu
            currentLocale={locale}
            label={dict.language.label}
            closeLabel={dict.a11y.closeLanguageMenu}
          />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageMenu
            currentLocale={locale}
            label={dict.language.label}
            closeLabel={dict.a11y.closeLanguageMenu}
          />
          <MobileNavSheet locale={locale} dict={dict} discoverLinks={discoverLinks} />
        </div>
      </div>
    </header>
  );
}
