import { ArrowRight, ArrowUpRight, BadgeCheck, Ban, Gamepad2, Languages, MonitorSmartphone, ChevronDown, Fingerprint, Gift, Mail, Smartphone, Snowflake, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import Link from "@/components/ui/app-link";
import type { ReactNode } from "react";

import { ProductHuntIcon } from "@/components/icons/SocialBrandIcons";
import { StoreButton } from "@/components/landing/primitives/StoreButton";
import { MobileStoreDownloadCta } from "@/components/landing/primitives/MobileStoreDownloadCta";
import type { DownloadSource } from "@/lib/analytics-events";
import { getArticleSlug } from "@/lib/article-registry";
import { getHalloweenSamples } from "@/lib/halloween-samples";
import type { HomeCopy } from "@/lib/home-copy";
import { headlineScript } from "@/lib/home-copy";
import { CONTACT_EMAIL, PRODUCT_HUNT_URL, getHomeCommunityCopy } from "@/lib/home-community-copy";
import { getHomeFaq, homeFaqPlain } from "@/lib/home-faq";
import { blogHref, localeHref, type Dictionary, type Locale } from "@/lib/i18n";
import { modePageHref } from "@/lib/mode-pages";
import { cn } from "@/lib/utils";

import { AiStudioDemo, type AiDemoCard, type AiDemoTopic } from "./AiStudioDemo";
import { HomePhones } from "./HomePhones";

interface SectionProps {
  locale: Locale;
  dict: Dictionary;
  copy: HomeCopy;
}

/** Both store badges, always visible (phones included): the prerender can't know the platform. */
export function HomeStoreButtons({
  locale,
  dict,
  source,
  className,
}: {
  locale: Locale;
  dict: Dictionary;
  source: DownloadSource;
  className?: string;
}) {
  return (
    <div className={cn("home-stores", className)}>
      <StoreButton locale={locale} platform="ios" source={source} a11y={dict.a11y} className="home-store" />
      <StoreButton locale={locale} platform="android" source={source} a11y={dict.a11y} className="home-store" />
    </div>
  );
}

function Headline({ lines, as: Tag = "h1" }: { lines: readonly string[]; as?: "h1" | "h2" }) {
  return (
    <Tag className="home-headline home-display">
      {lines.map((line) => {
        const m = line.match(/^(.*?)\s*\{([^}]*)\}\s*(.*)$/);
        if (!m) {
          return (
            <span key={line} className="block">
              {line}
            </span>
          );
        }
        return (
          <span key={line} className="block">
            {m[1] ? `${m[1]} ` : null}
            <span className="home-ai-pill">{m[2]}</span>
            {m[3] ? ` ${m[3]}` : null}
          </span>
        );
      })}
    </Tag>
  );
}

export function HomeHero({ locale, dict, copy }: SectionProps) {
  return (
    <section className="home-hero relative isolate overflow-hidden" data-script={headlineScript(locale)}>
      <div className="section-shell relative z-[2] grid items-center gap-8 pt-8 pb-14 sm:pt-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-6 lg:pt-14 lg:pb-20">
        <div className="flex min-w-0 flex-col items-start gap-5">
          <a href="#christmas" className="home-season-pill">
            <Snowflake aria-hidden className="size-4" />
            <span>{copy.pill}</span>
            <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
          </a>
          <Headline lines={copy.head} />
          <p className="home-sub home-display">
            {copy.subLead} <b>{copy.subBold}</b>
          </p>
          <p className="max-w-xl text-base leading-relaxed text-[var(--h-lav)] sm:text-lg">{copy.intro}</p>
          <HomeStoreButtons locale={locale} dict={dict} source="hero_primary" className="mt-1" />
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-[var(--h-lav-muted)]">
            <span className="inline-flex items-center gap-1 text-[var(--h-gold)]">
              <Star aria-hidden className="size-4 fill-current" />
              <Star aria-hidden className="size-4 fill-current" />
              <Star aria-hidden className="size-4 fill-current" />
              <Star aria-hidden className="size-4 fill-current" />
              <Star aria-hidden className="size-4 fill-current" />
              <span className="ms-1 text-[var(--h-cream)]">{copy.rating}</span>
            </span>
            <span aria-hidden>·</span>
            <span>{copy.storeNote}</span>
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <HomePhones copy={copy} modeNames={{ forbidden: dict.modes.tabooTitle, imposter: dict.modes.imposterTitle }} />
        </div>
      </div>
    </section>
  );
}

const AI_COVERS = ["christmas", "horror", "celebrities", "formula", "movies"] as const;

/**
 * Cards for the non-seasonal example topics. Word and forbidden words are proper names, so they
 * read the same in every language.
 */
const AI_TOPIC_CARDS: readonly (readonly [AiDemoCard, AiDemoCard])[] = [
  [
    { word: "It", forbidden: ["Pennywise", "Derry", "Stephen King", "Georgie"] },
    { word: "Scream", forbidden: ["Ghostface", "Wes Craven", "Sidney", "Woodsboro"] },
  ],
  [
    { word: "Taylor Swift", forbidden: ["Eras Tour", "Swifties", "Travis Kelce", "Grammy"] },
    { word: "Messi", forbidden: ["Argentina", "Barcelona", "Inter Miami", "Ballon d'Or"] },
  ],
  [
    { word: "Ferrari", forbidden: ["Maranello", "Leclerc", "Hamilton", "Scuderia"] },
    { word: "Verstappen", forbidden: ["Red Bull", "Max", "Zandvoort", "Jos"] },
  ],
  [
    { word: "Wicked", forbidden: ["Elphaba", "Glinda", "Oz", "Ariana Grande"] },
    { word: "Dune", forbidden: ["Arrakis", "Paul Atreides", "Zendaya", "Chalamet"] },
  ],
];

export function HomeAiStudio({ locale, dict, copy }: SectionProps) {
  const ai = copy.ai;
  const topics: AiDemoTopic[] = ai.topics.map((topic, i) => ({
    topic,
    cover: `/images/home/ai-${AI_COVERS[i]}.webp`,
    skin: i === 0 ? "holiday" : "crimson",
    wordLang: i === 0 ? undefined : "en",
    cards:
      i === 0
        ? [
            { word: copy.phones.tabooWord, forbidden: copy.phones.tabooRows },
            { word: copy.phones.foreheadWord, forbidden: copy.phones.santaRows },
          ]
        : AI_TOPIC_CARDS[i - 1],
  }));
  // The Halloween skin stays pickable after the season: real cards from the app's free deck.
  const [ghoul, witch] = [getHalloweenSamples(locale)[0], getHalloweenSamples(locale)[2]];
  topics.splice(1, 0, {
    topic: dict.halloween.card.deck,
    cover: "/images/deck-cards/halloween-deck-illustration.webp",
    skin: "halloween",
    cards: [ghoul, witch],
  });

  return (
    <section id="how-it-works" className="home-section">
      <span id="ai-studio" className="sr-only" />
      <div className="section-shell home-ai-grid">
        <div className="home-ai-grid__copy min-w-0">
          <p className="home-eyebrow">
            <Sparkles aria-hidden className="size-4" />
            <span lang="en">{ai.eyebrow}</span>
          </p>
          <h2 className="home-h2 home-display mt-3">{ai.title}</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--h-lav)] sm:text-lg">{ai.body}</p>
        </div>
        <AiStudioDemo topics={topics} examplesLabel={ai.examplesLabel} ready={ai.ready} hint={ai.hint} locale={locale} />
        <div className="home-ai-grid__cta">
          <Link href={modePageHref(locale, "ai-decks")} className="home-btn home-btn--cream">
            <Sparkles aria-hidden className="size-4" />
            {ai.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

function partyGuideHref(locale: Locale) {
  const slug = getArticleSlug("christmas-party-games", locale);
  if (slug) return `${blogHref(locale)}/${slug}`;
  const fallback = getArticleSlug("best-party-games", locale);
  return fallback ? `${blogHref(locale)}/${fallback}` : `${blogHref("en")}/christmas-party-games`;
}

export function HomeChristmas({ locale, dict, copy }: SectionProps) {
  const x = copy.xmas;
  return (
    <section id="christmas" className="home-section home-xmas relative overflow-hidden">
      <div className="section-shell relative z-[2]">
        <div className="home-xmas__card">
          <div className="home-deck">
            <Image
              src="/images/home/christmas-soul-deck.webp"
              alt={x.deck}
              width={480}
              height={640}
              sizes="(min-width: 1024px) 300px, 70vw"
              className="home-deck__img"
            />
            <div className="home-deck__shade" />
            <span className="home-deck__badge">{x.free}</span>
            <div className="home-deck__meta">
              <span className="home-deck__title home-display">{x.deck}</span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="home-eyebrow home-eyebrow--gold">
              <Snowflake aria-hidden className="size-4" />
              {x.eyebrow}
            </p>
            <h2 className="home-h2 home-display mt-3">{x.deck}</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--h-lav)] sm:text-lg">{x.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={x.deck}>
              {x.words.map((w) => (
                <li key={w} className="home-word-chip">
                  {w}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MobileStoreDownloadCta
                locale={locale}
                source="deck_catalog"
                label={x.cta}
                tone="dark"
                className="home-btn home-btn--gold w-full sm:w-auto"
              />
              <Link href={partyGuideHref(locale)} className="home-btn home-btn--outline">
                {x.guide}
                <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <FeatureTile icon={<Snowflake className="size-5" />} title={x.themeTitle} body={x.themeBody} />
          <FeatureTile icon={<Gift className="size-5" />} title={x.giftTitle} body={x.giftBody} />
        </div>
        <span className="sr-only">{dict.decks.free}</span>
      </div>
    </section>
  );
}

function FeatureTile({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="home-tile">
      <span className="home-tile__icon" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-extrabold text-[var(--h-cream)]">{title}</h3>
        <p className="mt-1 text-sm leading-snug text-[var(--h-lav)]">{body}</p>
      </div>
    </div>
  );
}

const PERK_ICONS = [BadgeCheck, MonitorSmartphone, Languages, Gamepad2] as const;

export function HomeModes({ locale, dict, copy }: SectionProps) {
  const modes = [
    { slug: "forbidden-words", icon: Ban, title: dict.modes.tabooTitle, body: dict.modes.tabooBody, tone: "crimson" },
    { slug: "heads-up", icon: Smartphone, title: dict.modes.headsUpTitle, body: dict.modes.headsUpBody, tone: "violet" },
    { slug: "imposter", icon: Fingerprint, title: dict.modes.imposterTitle, body: dict.modes.imposterBody, tone: "rose" },
  ] as const;

  return (
    <section id="modes" className="home-section">
      <div className="section-shell">
        <div className="home-pitch">
          <h2 className="home-h2 home-display">{copy.pitch.title}</h2>
          <p className="home-pitch__body">{copy.pitch.body}</p>
          <ul className="home-perks">
            {copy.pitch.perks.map((perk, i) => {
              const PerkIcon = PERK_ICONS[i];
              return (
                <li key={perk} className="home-perk">
                  <PerkIcon aria-hidden className="size-5" />
                  {perk}
                </li>
              );
            })}
          </ul>
          <HomeStoreButtons locale={locale} dict={dict} source="pricing" className="mx-auto mt-8" />
        </div>
        <h3 className="home-modes-title home-display">{copy.modesTitle}</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {modes.map(({ slug, icon: Icon, title, body, tone }) => (
            <li key={slug}>
              <Link href={modePageHref(locale, slug)} className={cn("home-mode", `home-mode--${tone}`)}>
                <span className="home-mode__icon" aria-hidden>
                  <Icon className="size-6" />
                </span>
                <h4 className="home-mode__title home-display">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--h-lav)]">{body}</p>
                <span className="home-mode__more">
                  {copy.modesMore}
                  <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** FAQ items for JSON-LD / the .md twin (same list the section renders). */
export function homeFaqItems(locale: Locale) {
  return homeFaqPlain(locale);
}

/** SEO/GEO FAQ: question = real search query, bold first sentence = quotable direct answer. */
export function HomeFaq({ locale }: SectionProps) {
  const faq = getHomeFaq(locale);
  return (
    <section id="faq" className="home-section" aria-labelledby="home-faq-title">
      <div className="section-shell max-w-3xl">
        <p className="text-center text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--h-lav)]">{faq.kicker}</p>
        <h2 id="home-faq-title" className="home-h2 home-display mt-2 text-center">
          {faq.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-[var(--h-lav)]">{faq.subtitle}</p>
        <div className="mt-8 flex flex-col gap-3">
          {faq.entries.map((item, i) => (
            <details key={item.q} className="home-faq" open={i === 0}>
              <summary>
                <h3 className="text-base font-extrabold leading-snug">{item.q}</h3>
                <ChevronDown aria-hidden className="home-faq__chev size-5" />
              </summary>
              <p>
                <strong className="font-bold text-white">{item.a}</strong> {item.more}
                {item.href ? (
                  <>
                    {" "}
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 font-bold text-[var(--h-cream)] underline-offset-4 hover:underline"
                    >
                      {faq.more}
                      <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
                    </Link>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFinalCta({ locale, dict, copy }: SectionProps) {
  return (
    <section className="home-section home-final relative overflow-hidden">
      <div className="section-shell relative z-[2] flex flex-col items-center text-center">
        <Image src="/images/home/tado.webp" alt="" width={400} height={415} className="home-final__tado" />
        <h2 className="home-h2 home-display mt-4">{copy.final.title}</h2>
        <p className="mt-3 text-base text-[var(--h-lav)] sm:text-lg">{copy.final.body}</p>
        <HomeStoreButtons locale={locale} dict={dict} source="final_cta" className="mt-7 justify-center" />
        <a href={localeHref(locale, "decks")} className="mt-5 text-sm font-bold text-[var(--h-lav)] underline-offset-4 hover:text-[var(--h-cream)] hover:underline">
          {dict.finalCta.secondary}
        </a>
      </div>
    </section>
  );
}

/** Product Hunt + contact: the last word on the page, after the final CTA. */
export function HomeCommunity({ locale }: { locale: Locale }) {
  const c = getHomeCommunityCopy(locale);
  return (
    <section className="home-community" aria-labelledby="home-community-title">
      <div className="section-shell">
        <div className="home-ph">
          <ProductHuntIcon className="home-ph__logo" />
          <div className="home-ph__copy">
            <p className="home-ph__eyebrow">{c.eyebrow}</p>
            <h2 id="home-community-title" className="home-ph__title home-display">
              {c.title}
            </h2>
            <p className="home-ph__body">{c.body}</p>
            <p className="home-ph__contact">
              <Mail aria-hidden className="size-4 shrink-0" />
              <span>
                {c.contact}{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="home-ph__mail">
                  {CONTACT_EMAIL}
                </a>
              </span>
            </p>
          </div>
          <a href={PRODUCT_HUNT_URL} target="_blank" rel="noopener" className="home-ph__cta">
            <ProductHuntIcon className="size-5" />
            {c.cta}
            <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </section>
  );
}
