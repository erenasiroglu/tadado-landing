import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { HomeStoreButtons } from "@/components/home/HomeSections";
import { SmoothScroll } from "@/components/home/SmoothScroll";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import Link from "@/components/ui/app-link";
import { BRAND } from "@/lib/brand";
import type { CampaignCard, CampaignCopy } from "@/lib/campaign-pages/types";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import "@/components/home/home.css";
import "./campaign.css";

/** Card skins: the app's own (crimson, holiday, halloween, amber) plus two page skins. */
export type CampaignSkin = "crimson" | "holiday" | "halloween" | "amber" | "doom" | "neon";

export interface CampaignSectionVisual<S extends string> {
  id: S;
  href: string;
  skin: CampaignSkin;
  /** Deck illustration behind the card. */
  image: string;
}

function TCard({ card, skin, index = 0 }: { card: CampaignCard; skin: CampaignSkin; index?: number }) {
  return (
    <div className={cn("tcard cp-card", `tcard--${skin}`)} style={{ "--i": index } as React.CSSProperties}>
      <span className="tcard__no" aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="tcard__word">{card.word}</span>
      <span className="tcard__rows">
        {card.forbidden.map((f) => (
          <span key={f} className="tcard__row">
            {f}
          </span>
        ))}
      </span>
    </div>
  );
}

function campaignJsonLd<S extends string>(locale: Locale, path: string, copy: CampaignCopy<S>, visuals: readonly CampaignSectionVisual<S>[]) {
  const url = `${BRAND.domain}/${locale}/${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: BRAND.name, item: `${BRAND.domain}/${locale}` },
        { "@type": "ListItem", position: 2, name: copy.eyebrow, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: copy.metaTitle,
      description: copy.metaDescription,
      url,
      inLanguage: locale,
      keywords: copy.keywords.join(", "),
      isPartOf: { "@type": "WebSite", name: BRAND.name, url: BRAND.domain },
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".cp-hero h1", ".cp-hero__intro"] },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: visuals.map((v, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: copy.sections[v.id].title,
          description: copy.sections[v.id].body,
          url: v.href.startsWith("http") ? v.href : `${BRAND.domain}${v.href}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];
}

/**
 * Dark marketing page in the app's design language: hero with two fanned in-app cards, one
 * indexable section per topic (badge, h2, body, link, card over the deck art), optional extra
 * content, FAQ, disclaimer and store CTA. Fully static: no client JS beyond the shared header.
 */
export function CampaignPage<S extends string>({
  locale,
  dict,
  path,
  theme,
  copy,
  visuals,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  /** Path after the locale, e.g. "events". */
  path: string;
  theme: "events" | "comics" | "trending";
  copy: CampaignCopy<S>;
  visuals: readonly CampaignSectionVisual<S>[];
  children?: ReactNode;
}) {
  const withCards = visuals.filter((v) => copy.sections[v.id].card);
  const heroCards = withCards.slice(0, 2);

  return (
    <div className={cn("home-page cp flex min-h-dvh flex-col", `cp--${theme}`)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(campaignJsonLd(locale, path, copy, visuals)) }}
      />
      <link rel="preload" href="/fonts/allo-900.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <Header locale={locale} dict={dict} dark />
      <main className="landing-home flex-1">
        <section className="cp-hero">
          <div className="section-shell cp-hero__grid">
            <div className="cp-hero__copy">
              <p className="cp-pill">
                <Sparkles aria-hidden className="size-3.5" />
                {copy.eyebrow}
              </p>
              <h1 className="cp-h1 home-display">{copy.h1}</h1>
              <p className="cp-hero__intro">{copy.intro}</p>
              <HomeStoreButtons locale={locale} dict={dict} source="campaign_page" className="mt-7" />
            </div>
            <div className="cp-hero__cards" aria-hidden>
              {heroCards.map((v, i) => (
                <TCard key={v.id} card={copy.sections[v.id].card!} skin={v.skin} index={i} />
              ))}
            </div>
          </div>
        </section>

        <div className="section-shell cp-sections">
          {visuals.map((v, i) => {
            const s = copy.sections[v.id];
            return (
              <section key={v.id} id={v.id} className={cn("cp-section", i % 2 === 1 && "cp-section--flip")}>
                <div className="cp-section__text">
                  {s.badge ? <p className="cp-badge">{s.badge}</p> : null}
                  <h2 className="cp-h2 home-display">{s.title}</h2>
                  <p className="cp-section__body">{s.body}</p>
                  <Link href={v.href} className="home-btn home-btn--outline mt-6 w-fit">
                    {copy.more}
                    <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
                  </Link>
                </div>
                <div className={cn("cp-visual", `cp-visual--${v.skin}`)}>
                  <Image src={v.image} alt={s.title} width={480} height={360} sizes="(min-width: 768px) 30vw, 80vw" className="cp-visual__img" />
                  {s.card ? <TCard card={s.card} skin={v.skin} /> : null}
                </div>
              </section>
            );
          })}
        </div>

        {children}

        <section className="home-section">
          <div className="section-shell max-w-3xl">
            <h2 className="home-h2 home-display text-center">{copy.faqTitle}</h2>
            <div className="mt-8 flex flex-col gap-3">
              {copy.faq.map((item, i) => (
                <details key={item.q} className="home-faq" open={i === 0}>
                  <summary>
                    <span>{item.q}</span>
                    <ChevronDown aria-hidden className="home-faq__chev size-5" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
            {copy.disclaimer ? <p className="cp-disclaimer">{copy.disclaimer}</p> : null}
          </div>
        </section>

        <section className="home-section home-final cp-final relative overflow-hidden">
          <div className="section-shell relative z-[2] flex flex-col items-center text-center">
            <Image src="/images/home/tado.webp" alt="" width={400} height={415} className="home-final__tado" />
            <h2 className="home-h2 home-display mt-4">{copy.ctaTitle}</h2>
            <p className="mt-3 max-w-xl text-base text-[var(--h-lav)] sm:text-lg">{copy.ctaBody}</p>
            <HomeStoreButtons locale={locale} dict={dict} source="campaign_page" className="mt-7 justify-center" />
          </div>
        </section>
      </main>
      <Footer locale={locale} dict={dict} />
      <SmoothScroll />
    </div>
  );
}
