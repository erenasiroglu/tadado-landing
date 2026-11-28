"use client";

import { Ban, Fingerprint, Smartphone, Sparkles } from "lucide-react";
import Link from "@/components/ui/app-link";

import { SectionViewTracker } from "@/components/analytics/SectionViewTracker";
import { ForbiddenWordsScreen } from "@/components/landing/device/ForbiddenWordsScreen";
import { ImposterScreen } from "@/components/landing/device/ImposterScreen";
import { MobileStoreDownloadCta } from "@/components/landing/primitives/MobileStoreDownloadCta";
import { StoreButtons } from "@/components/landing/primitives/StoreButton";
import { ANALYTICS_EVENTS } from "@/lib/analytics-events";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localeHref } from "@/lib/i18n";
import { modePageHref } from "@/lib/mode-pages";
import { trackEvent } from "@/lib/tracking";

import { HalloweenDeckCard } from "./HalloweenDeckCard";

interface HalloweenHeroProps {
  locale: Locale;
  dict: Dictionary;
  /** Seasonal Halloween event copy; otherwise evergreen home hero on the same midnight layout. */
  seasonal?: boolean;
}

/**
 * Season hero: the app's Halloween skin on a midnight stage, with the three game modes
 * on real-looking phones (same components the rest of the page uses).
 */
export function HalloweenHero({ locale, dict, seasonal = false }: HalloweenHeroProps) {
  const copy = dict.halloween;
  const hero = dict.hero;

  const chips = [
    { icon: Ban, label: dict.modes.tabooTitle, href: modePageHref(locale, "forbidden-words") },
    { icon: Smartphone, label: dict.modes.headsUpTitle, href: modePageHref(locale, "heads-up") },
    { icon: Fingerprint, label: dict.modes.imposterTitle, href: modePageHref(locale, "imposter") },
    { icon: Sparkles, label: dict.nav.aiDecks, href: modePageHref(locale, "ai-decks") },
  ];

  function track(cta: "primary" | "secondary") {
    trackEvent({ event: ANALYTICS_EVENTS.HERO_CTA_CLICK, properties: { locale, cta } });
  }

  return (
    <section className="halloween-hero relative isolate overflow-hidden">
      <SectionViewTracker sectionId="hero">
        <div className="section-shell relative z-[2] grid items-center gap-12 pb-12 pt-10 sm:pb-14 sm:pt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 lg:pb-16 lg:pt-16">
          <div className="flex min-w-0 flex-col items-center gap-6 text-center lg:items-start lg:text-start">
            <div className="hero-rise" style={{ "--i": 0 } as React.CSSProperties}>
              <p className={seasonal ? "halloween-hero__eyebrow" : "halloween-hero__eyebrow normal-case tracking-[-0.02em]"}>
                {seasonal ? copy.eyebrow : hero.brandLine}
              </p>
            </div>
            <div className="hero-rise" style={{ "--i": 1 } as React.CSSProperties}>
              <h1 className="halloween-hero__title">
                {seasonal ? (
                  <>
                    <span className="block text-cream sm:whitespace-nowrap">{copy.heroTitle}</span>
                    <span className="block text-[#CAB6FE] sm:whitespace-nowrap">{copy.heroTitleAccent}</span>
                  </>
                ) : (
                  <span className="block text-cream">{hero.title}</span>
                )}
              </h1>
            </div>
            <div className="hero-rise" style={{ "--i": 2 } as React.CSSProperties}>
              <ul className="grid w-fit grid-cols-2 gap-2.5 sm:gap-3" aria-label={dict.modes.title}>
                {chips.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <Link href={href} className="halloween-chip">
                      <Icon aria-hidden />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hero-rise" style={{ "--i": 3 } as React.CSSProperties}>
              <p className="max-w-md text-base leading-relaxed text-[#CAB6FE]/90 sm:text-lg">
                {seasonal ? copy.heroSubtitle : hero.subtitle}
              </p>
            </div>
            <div className="hero-rise w-full max-w-md" style={{ "--i": 4 } as React.CSSProperties}>
              <div className="flex flex-col gap-3 sm:hidden">
                <MobileStoreDownloadCta
                  locale={locale}
                  source="hero_primary"
                  label={hero.ctaPrimary}
                  className="halloween-store-cta min-h-12"
                  onClick={() => track("primary")}
                />
              </div>
              <div className="hidden flex-col gap-4 sm:flex lg:items-start">
                <StoreButtons
                  locale={locale}
                  source="hero_primary"
                  a11y={dict.a11y}
                  labelMode="short"
                  className="w-full flex-row items-center justify-center lg:justify-start"
                />
              </div>
              {seasonal ? (
                <a
                  href="#halloween"
                  onClick={() => track("secondary")}
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-cream/80 underline-offset-4 transition-colors hover:text-cream hover:underline"
                >
                  {copy.heroSecondary}
                </a>
              ) : (
                <Link
                  href={localeHref(locale, "halloween")}
                  onClick={() => track("secondary")}
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-cream/80 underline-offset-4 transition-colors hover:text-cream hover:underline"
                >
                  {copy.guideCta}
                </Link>
              )}
            </div>
          </div>

          <div className="relative min-w-0">
            <HalloweenStage dict={dict} />
          </div>
        </div>
      </SectionViewTracker>
    </section>
  );
}

/** Two phones and the free deck card, laid out on a fixed 640×500 canvas that scales down on small screens. */
function HalloweenStage({ dict }: { dict: Dictionary }) {
  const card = dict.halloween.card;

  return (
    <div className="halloween-stage" aria-hidden>
      <div className="halloween-stage__canvas">
        <div className="halloween-stage__imposter">
          <ImposterScreen labels={dict.gamePreview} width={214} showGlow={false} />
        </div>
        <div className="halloween-stage__deck">
          <HalloweenDeckCard copy={card} />
        </div>
        <div className="halloween-stage__taboo">
          <ForbiddenWordsScreen
            width={224}
            labels={{ ...dict.gamePreview, roundLabel: card.round }}
            word={card.word}
            forbidden={card.forbidden}
            showGlow={false}
          />
        </div>
      </div>
    </div>
  );
}
