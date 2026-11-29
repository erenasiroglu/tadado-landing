import Image from "next/image";
import Link from "@/components/ui/app-link";

import { StoreButtons } from "@/components/landing/primitives/StoreButton";
import { BRAND } from "@/lib/brand";
import { COMICS_COPY } from "@/lib/campaign-pages/comics";
import { EVENTS_COPY } from "@/lib/campaign-pages/events";
import { TRENDING_COPY } from "@/lib/campaign-pages/trending";
import { getDecksHubHref } from "@/lib/deck-catalog";
import { blogHref, localeHref, type Dictionary, type Locale } from "@/lib/i18n";
import { modePageHref, modesHubHref } from "@/lib/mode-pages";
import { SOCIAL_LINKS } from "@/lib/social";

import { SocialIconLink } from "./SocialIconLink";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

interface FooterColumnProps {
  title: string;
  children: React.ReactNode;
}

function FooterColumn({ title, children }: FooterColumnProps) {
  return (
    <div className="min-w-0">
      <p className="eyebrow text-[0.6875rem]">{title}</p>
      <ul className="mt-3 space-y-2 text-sm hyphens-auto break-words">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-muted-foreground transition-colors hover:text-ink">
        {children}
      </Link>
    </li>
  );
}

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-mist py-12">
      <div className="section-shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <Image
                src="/images/tadado-icon-160.png"
                alt=""
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="text-xl font-black tracking-[-0.055em] text-ink lowercase">
                tadado
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{dict.footer.tagline}</p>
            <p className="mt-1 text-xs text-muted-foreground">{dict.footer.developer}</p>
            <StoreButtons locale={locale} source="hero_badges" a11y={dict.a11y} className="mt-6" />
          </div>

          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 xl:grid-cols-5">
            <FooterColumn title={dict.footer.playTitle}>
              <FooterLink href={modesHubHref(locale)}>{dict.modePages.breadcrumb}</FooterLink>
              <FooterLink href={modePageHref(locale, "forbidden-words")}>
                {dict.modes.tabooTitle}
              </FooterLink>
              <FooterLink href={modePageHref(locale, "heads-up")}>{dict.modes.headsUpTitle}</FooterLink>
              <FooterLink href={modePageHref(locale, "imposter")}>{dict.modes.imposterTitle}</FooterLink>
              <FooterLink href={modePageHref(locale, "ai-decks")}>{dict.nav.aiDecks}</FooterLink>
              <FooterLink href={getDecksHubHref(locale)}>{dict.nav.decks}</FooterLink>
              <FooterLink href={`${localeHref(locale)}#how-it-works`}>{dict.nav.howItWorks}</FooterLink>
            </FooterColumn>

            <FooterColumn title={dict.footer.discoverTitle}>
              <FooterLink href={blogHref(locale)}>{dict.nav.blog}</FooterLink>
              <FooterLink href={localeHref(locale, "guides")}>{dict.nav.guides}</FooterLink>
              <FooterLink href={localeHref(locale, "team")}>{dict.nav.team}</FooterLink>
              <FooterLink href={localeHref(locale, "compare")}>{dict.nav.compare}</FooterLink>
              <FooterLink href={localeHref(locale, "events")}>{EVENTS_COPY[locale].eyebrow}</FooterLink>
              <FooterLink href={localeHref(locale, "comics")}>{COMICS_COPY[locale].eyebrow}</FooterLink>
              <FooterLink href={localeHref(locale, "trending")}>{TRENDING_COPY[locale].eyebrow}</FooterLink>
            </FooterColumn>

            <FooterColumn title={dict.footer.growTitle}>
              <FooterLink href={localeHref(locale, "affiliate")}>{dict.nav.affiliate}</FooterLink>
              <FooterLink href={localeHref(locale, "marketing")}>{dict.footer.marketing}</FooterLink>
              <FooterLink href={localeHref(locale, "partnerships")}>
                {dict.footer.partnerships}
              </FooterLink>
              <FooterLink href={localeHref(locale, "open")}>{dict.footer.openMetrics}</FooterLink>
            </FooterColumn>

            <FooterColumn title={dict.footer.supportTitle}>
              <FooterLink href={localeHref(locale, "support")}>{dict.footer.supportPage}</FooterLink>
              <FooterLink href={`${localeHref(locale)}#faq`}>{dict.nav.faq}</FooterLink>
              <li>
                <a
                  href={`mailto:${BRAND.supportEmail}`}
                  className="text-muted-foreground transition-colors hover:text-ink"
                >
                  {dict.footer.help}
                </a>
              </li>
              <FooterLink href={localeHref(locale, "privacy-policy")}>{dict.footer.privacy}</FooterLink>
              <FooterLink href={localeHref(locale, "terms-of-use")}>{dict.footer.terms}</FooterLink>
            </FooterColumn>

            <FooterColumn title={dict.footer.socialTitle}>
              <li>
                <SocialIconLink
                  href={SOCIAL_LINKS.instagram.href}
                  label={dict.community.instagramCta}
                  network="instagram"
                  showLabel
                  className="h-auto justify-start px-0 hover:bg-transparent"
                />
              </li>
              <li>
                <SocialIconLink
                  href={SOCIAL_LINKS.tiktok.href}
                  label={dict.community.tiktokCta}
                  network="tiktok"
                  showLabel
                  className="h-auto justify-start px-0 hover:bg-transparent"
                />
              </li>
              <li>
                <SocialIconLink
                  href={SOCIAL_LINKS.linkedin.href}
                  label={dict.community.linkedinCta}
                  network="linkedin"
                  showLabel
                  className="h-auto justify-start px-0 hover:bg-transparent"
                />
              </li>
              <li>
                <SocialIconLink
                  href={SOCIAL_LINKS.productHunt.href}
                  label={dict.community.productHuntCta}
                  network="productHunt"
                  showLabel
                  className="h-auto justify-start px-0 hover:bg-transparent"
                />
              </li>
            </FooterColumn>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          {dict.footer.copyright.replace("{{year}}", String(year))}
        </p>
      </div>
    </footer>
  );
}
