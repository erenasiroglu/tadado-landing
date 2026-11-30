import { BadgeCheck, Ban, Check, Gift, Globe, Heart, Infinity as InfinityIcon, Languages, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";

import { MobileStoreDownloadCta } from "@/components/landing/primitives/MobileStoreDownloadCta";
import { getHomeCopy, type HomeCopy } from "@/lib/home-copy";
import { getHomePricingCopy } from "@/lib/home-pricing-copy";
import { LOCALES } from "@/lib/i18n-config";
import type { Locale } from "@/lib/i18n";
import { LANGUAGE_DISPLAY } from "@/lib/languages";
import { PRICING_PLAN } from "@/lib/pricing-plan";
import { cn } from "@/lib/utils";

import "./home-pricing.css";

interface Props {
  locale: Locale;
  copy: HomeCopy;
}

function formatUsd(locale: Locale, value: number) {
  return new Intl.NumberFormat(locale === "ar" ? "en-US" : `${locale}-u-nu-latn`, { style: "currency", currency: "USD" }).format(value);
}

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/** "Snowman" in every app language: the same card, everywhere. Words come from each locale's home copy. */
const WORLD_WORDS = LOCALES.map((l) => ({
  locale: l,
  word: getHomeCopy(l).phones.tabooWord,
  label: LANGUAGE_DISPLAY[l].label,
}));
const WORLD_ROWS = [WORLD_WORDS.slice(0, 9), WORLD_WORDS.slice(9)];

const WORLD_ICONS = [Languages, InfinityIcon, Heart] as const;

/** "Buy once, play anywhere, in any language, with anyone": the global + Christmas warmth pitch. */
export function HomeWorldwide({ locale }: Props) {
  const w = getHomePricingCopy(locale).world;
  return (
    <section id="worldwide" className="home-section home-world relative overflow-hidden" aria-labelledby="home-world-title">
      <div className="home-lights" aria-hidden>
        {Array.from({ length: 22 }, (_, i) => (
          <span key={i} style={{ animationDelay: `${(i % 5) * 0.6}s` }} />
        ))}
      </div>
      <div className="section-shell relative z-[2]">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="home-eyebrow home-eyebrow--gold">
            <Globe aria-hidden className="size-4" />
            {w.eyebrow}
          </p>
          <h2 id="home-world-title" className="home-h2 home-display mt-3">
            {w.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--h-lav)] sm:text-lg">{w.body}</p>
        </div>

        <div className="home-world__marquee" role="list" aria-label={w.wordsLabel}>
          {WORLD_ROWS.map((row, r) => (
            <div key={r} className={cn("home-world__row", r === 1 && "home-world__row--rev")}>
              {[0, 1].map((copyIdx) => (
                <div key={copyIdx} className="home-world__track" aria-hidden={copyIdx === 1 || undefined}>
                  {row.map((item) => (
                    <span
                      key={item.locale}
                      role={copyIdx === 0 ? "listitem" : undefined}
                      lang={item.locale}
                      dir={item.locale === "ar" ? "rtl" : undefined}
                      className={cn("home-world__card", item.locale === locale && "is-current")}
                    >
                      <span className="home-world__word">{item.word}</span>
                      <span className="home-world__lang">{item.label}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {w.points.map((p, i) => {
            const Icon = WORLD_ICONS[i];
            return (
              <li key={p.title} className="home-tile">
                <span className="home-tile__icon" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-[var(--h-cream)]">{p.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-[var(--h-lav)]">{p.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const TRUST_ICONS = [ShieldCheck, Ban, RotateCcw] as const;

/** Pricing: 3-day free trial first (the gift), then weekly or lifetime, plus one-time AI deck packs. */
export function HomePricing({ locale, copy }: Props) {
  const p = getHomePricingCopy(locale).pricing;
  const plan = PRICING_PLAN;
  const basePerDeck = plan.aiCreditPacks[0].priceUsd / plan.aiCreditPacks[0].credits;

  return (
    <section id="pricing" className="home-section home-price relative overflow-hidden" aria-labelledby="home-price-title">
      <div className="section-shell relative z-[2]">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="home-gift-pill">
            <Gift aria-hidden className="size-4" />
            {p.eyebrow}
          </p>
          <h2 id="home-price-title" className="home-h2 home-display mt-4">
            {p.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--h-lav)] sm:text-lg">{p.body}</p>
        </div>

        <div className="home-plans">
          {/* Weekly + trial: the main conversion path. */}
          <article className="home-plan home-plan--trial">
            <span className="home-plan__ribbon">
              <Gift aria-hidden className="size-3.5" />
              {p.popular} · {p.trialBadge}
            </span>
            <h3 className="home-plan__name">{p.weekly.name}</h3>
            <p className="home-plan__trial home-display">{p.trialBadge}</p>
            <p className="home-plan__price">
              <span className="home-plan__amount">{formatUsd(locale, plan.premiumWeekly.priceUsd)}</span>
              <span className="home-plan__period">{p.weekly.period}</span>
            </p>
            <p className="home-plan__note">{p.weekly.note}</p>
            <PlanFeatures items={[...p.features, p.weekly.extra]} />
            <MobileStoreDownloadCta
              locale={locale}
              source="pricing"
              label={p.weekly.cta}
              tone="dark"
              className="home-btn home-btn--gold home-plan__cta"
            />
          </article>

          <article className="home-plan home-plan--life">
            <span className="home-plan__ribbon home-plan__ribbon--gold">
              <BadgeCheck aria-hidden className="size-3.5" />
              {p.best}
            </span>
            <h3 className="home-plan__name">{p.lifetime.name}</h3>
            <p className="home-plan__price home-plan__price--big">
              <span className="home-plan__amount home-display">{formatUsd(locale, plan.lifetime.priceUsd)}</span>
              <span className="home-plan__period">{p.lifetime.period}</span>
            </p>
            <p className="home-plan__note">{p.lifetime.note}</p>
            <p className="home-plan__save">{p.lifetime.save}</p>
            <PlanFeatures items={[...p.features, p.lifetime.extra]} />
            <MobileStoreDownloadCta
              locale={locale}
              source="pricing"
              label={p.lifetime.cta}
              tone="dark"
              className="home-btn home-btn--cream home-plan__cta"
            />
          </article>
        </div>

        <ul className="home-trust" aria-label={p.title}>
          {p.trust.map((t, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li key={t}>
                <Icon aria-hidden className="size-4" />
                {t}
              </li>
            );
          })}
        </ul>

        <div className="home-packs">
          <div className="home-packs__copy">
            <p className="home-eyebrow">
              <Sparkles aria-hidden className="size-4" />
              <span lang="en">{copy.ai.eyebrow}</span>
            </p>
            <h3 className="home-packs__title home-display">{p.ai.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--h-lav)] sm:text-base">{p.ai.body}</p>
          </div>
          <ul className="home-packs__grid">
            {plan.aiCreditPacks.map((pack, i) => {
              const perDeck = pack.priceUsd / pack.credits;
              const pct = Math.round((1 - perDeck / basePerDeck) * 100);
              const badge = i === 1 ? p.popular : i === 2 ? p.best : null;
              return (
                <li key={pack.credits} className={cn("home-pack", i === 2 && "home-pack--best")}>
                  {badge ? <span className="home-pack__badge">{badge}</span> : null}
                  <span className="home-pack__n home-display">{pack.credits}</span>
                  <span className="home-pack__label">{p.ai.decks.replace("{n}", "").trim()}</span>
                  <span className="home-pack__price">{formatUsd(locale, pack.priceUsd)}</span>
                  <span className="home-pack__per">{fill(p.ai.per, { price: formatUsd(locale, perDeck) })}</span>
                  {pct > 0 ? <span className="home-pack__save">{fill(p.ai.save, { pct })}</span> : null}
                </li>
              );
            })}
          </ul>
          <MobileStoreDownloadCta
            locale={locale}
            source="pricing"
            label={p.ai.cta}
            tone="dark"
            className="home-btn home-btn--outline home-packs__cta"
          />
        </div>

        <p className="home-price__fine">{fill(p.fine, { xmas: copy.xmas.deck })}</p>
      </div>
    </section>
  );
}

function PlanFeatures({ items }: { items: string[] }) {
  return (
    <ul className="home-plan__features">
      {items.map((f) => (
        <li key={f}>
          <Check aria-hidden className="size-4" />
          {f}
        </li>
      ))}
    </ul>
  );
}
