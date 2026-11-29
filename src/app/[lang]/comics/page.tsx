import { notFound } from "next/navigation";

import { CampaignPage, type CampaignSectionVisual } from "@/components/campaign/CampaignPage";
import { COMICS_COPY, type ComicsSectionId } from "@/lib/campaign-pages/comics";
import { campaignMetadata } from "@/lib/campaign-pages/metadata";
import { getDeckHref } from "@/lib/deck-catalog";
import { hasLocale, LOCALES, type Locale } from "@/lib/i18n-config";
import { getDictionary } from "@/lib/i18n-server";
import { modePageHref } from "@/lib/mode-pages";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/comics">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return campaignMetadata(lang, "comics", COMICS_COPY[lang]);
}

/** Superhero movie season page for the Comics ("heroes") deck. No studio names in URL, title or hero. */
export default async function ComicsPage({ params }: PageProps<"/[lang]/comics">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  const visuals: CampaignSectionVisual<ComicsSectionId>[] = [
    { id: "deck", href: getDeckHref(locale, "heroes"), skin: "doom", image: "/images/deck-cards/heroes-deck-illustration.webp" },
    { id: "villains", href: modePageHref(locale, "imposter"), skin: "doom", image: "/images/deck-cards/midnight-deck-illustration.webp" },
    { id: "ai", href: modePageHref(locale, "ai-decks"), skin: "doom", image: "/images/home/ai-movies.webp" },
  ];

  return <CampaignPage locale={locale} dict={dict} path="comics" theme="comics" copy={COMICS_COPY[locale]} visuals={visuals} />;
}
