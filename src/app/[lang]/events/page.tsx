import { notFound } from "next/navigation";

import { CampaignPage, type CampaignSectionVisual } from "@/components/campaign/CampaignPage";
import { EVENTS_COPY, type EventSectionId } from "@/lib/campaign-pages/events";
import { campaignMetadata } from "@/lib/campaign-pages/metadata";
import { getDeckHref } from "@/lib/deck-catalog";
import { hasLocale, localeHref, LOCALES, type Locale } from "@/lib/i18n-config";
import { getDictionary } from "@/lib/i18n-server";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/events">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return campaignMetadata(lang, "events", EVENTS_COPY[lang]);
}

/** Every in-app event deck on one indexable page (mirrors tadado-v2 constants/events.ts). */
export default async function EventsPage({ params }: PageProps<"/[lang]/events">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  const visuals: CampaignSectionVisual<EventSectionId>[] = [
    { id: "christmas", href: `${localeHref(locale)}#christmas`, skin: "holiday", image: "/images/home/christmas-soul-deck.webp" },
    { id: "genius", href: getDeckHref(locale, "genius"), skin: "crimson", image: "/images/deck-cards/genius-only-deck-illustration.webp" },
    { id: "friendsgiving", href: getDeckHref(locale, "friendsgiving"), skin: "amber", image: "/images/deck-cards/friendsgiving-deck-illustration.webp" },
    { id: "halloween", href: `/${locale}/halloween`, skin: "halloween", image: "/images/deck-cards/halloween-deck-illustration.webp" },
  ];

  return <CampaignPage locale={locale} dict={dict} path="events" theme="events" copy={EVENTS_COPY[locale]} visuals={visuals} />;
}
