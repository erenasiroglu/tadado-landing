import Link from "@/components/ui/app-link";

import { BrandLockup } from "@/components/brand/brand-lockup";
import { blogHref, type Dictionary, type Locale } from "@/lib/i18n";
import { getDiscoverLinks } from "@/lib/discover-links";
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

export function Header({ locale, dict, dark = false }: HeaderProps) {
  const night = dark && isNightLandingTheme();
  // Kept short on purpose: the four campaign pages (Trending, Superhero season, Events, Compare),
  // the Decks menu and Blog. Modes, AI Decks, seasons, FAQ and Team live in the Decks menu,
  // the mobile menu and the footer; every deck page stays crawlable through DecksNavCrawlLinks.
  const discoverLinks = getDiscoverLinks(locale, dict);
  const blogLink = { href: blogHref(locale), label: dict.nav.blog };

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
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label={dict.a11y.mainNav}>
          <ul className="flex items-center gap-6 xl:gap-7">
            {discoverLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={cn(navLinkClass, "whitespace-nowrap")}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <DecksNavMenu locale={locale} dict={dict} linkClassName={navLinkClass} />
            </li>
            <li className="hidden xl:list-item">
              <Link href={blogLink.href} className={cn(navLinkClass, "whitespace-nowrap")}>
                {blogLink.label}
              </Link>
            </li>
          </ul>
          <span aria-hidden className={cn("h-5 w-px bg-border", night && "bg-white/15")} />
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
