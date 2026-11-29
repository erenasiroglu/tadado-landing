import { notFound } from "next/navigation";

import { CampaignPage, type CampaignSectionVisual } from "@/components/campaign/CampaignPage";
import { TrendingCardsGrid } from "@/components/landing/TrendingCardsGrid";
import { campaignMetadata } from "@/lib/campaign-pages/metadata";
import { TRENDING_COPY, type TrendingSectionId } from "@/lib/campaign-pages/trending";
import { getDeckHref } from "@/lib/deck-catalog";
import { hasLocale, LOCALES, type Locale } from "@/lib/i18n-config";
import { getDictionary } from "@/lib/i18n-server";
import { modePageHref } from "@/lib/mode-pages";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/trending">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return campaignMetadata(lang, "trending", TRENDING_COPY[lang]);
}

/** "Whatever is trending → a party game tonight": Tadado Mix, game/movie hype and AI Studio. */
export default async function TrendingPage({ params }: PageProps<"/[lang]/trending">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  const visuals: CampaignSectionVisual<TrendingSectionId>[] = [
    { id: "mix", href: getDeckHref(locale, "mix"), skin: "crimson", image: "/images/deck-cards/classic-mix-deck-illustration.webp" },
    { id: "games", href: modePageHref(locale, "ai-decks"), skin: "neon", image: "/images/deck-cards/cars-deck-illustration.webp" },
    { id: "movies", href: `/${locale}/comics`, skin: "doom", image: "/images/deck-cards/heroes-deck-illustration.webp" },
    { id: "ai", href: modePageHref(locale, "ai-decks"), skin: "neon", image: "/images/home/ai-celebrities.webp" },
  ];

  return (
    <CampaignPage locale={locale} dict={dict} path="trending" theme="trending" copy={TRENDING_COPY[locale]} visuals={visuals}>
      <section className="home-section cp-trending-cards">
        <div className="section-shell">
          <h2 className="home-h2 home-display text-center">{dict.trending.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[var(--h-lav)]">{dict.trending.subtitle}</p>
          <div className="mt-10">
            <TrendingCardsGrid locale={locale} dict={dict} />
          </div>
        </div>
      </section>
    </CampaignPage>
  );
}
