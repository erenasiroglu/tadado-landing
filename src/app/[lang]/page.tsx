import { notFound } from "next/navigation";

import {
  HomeAiStudio,
  HomeCommunity,
  HomeChristmas,
  HomeFaq,
  HomeFinalCta,
  HomeHero,
  HomeModes,
  homeFaqItems,
} from "@/components/home/HomeSections";
import { HomePricing, HomeWorldwide } from "@/components/home/HomePricing";
import { SmoothScroll } from "@/components/home/SmoothScroll";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { getHomeCopy } from "@/lib/home-copy";
import { hasLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-server";
import { applyLandingVariant } from "@/lib/landing-variants";
import { buildLandingJsonLd, buildPageMetadata } from "@/lib/seo";

import "@/components/home/home.css";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return buildPageMetadata(lang, { ...dict, meta: getHomeCopy(lang).meta });
}

export default async function LandingPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const locale = lang as Locale;
  const dict = applyLandingVariant(locale, await getDictionary(locale));
  const copy = getHomeCopy(locale);
  const seoDict = { ...dict, meta: copy.meta, faq: { ...dict.faq, items: homeFaqItems(locale) } };
  const jsonLd = buildLandingJsonLd(locale, seoDict, { christmas: copy.xmas });

  return (
    <div className="home-page flex min-h-dvh flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <link rel="preload" href="/fonts/allo-900.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <Header locale={locale} dict={dict} dark />
      <main className="landing-home flex-1">
        <HomeHero locale={locale} dict={dict} copy={copy} />
        <HomeAiStudio locale={locale} dict={dict} copy={copy} />
        <HomeChristmas locale={locale} dict={dict} copy={copy} />
        <HomeModes locale={locale} dict={dict} copy={copy} />
        <HomeWorldwide locale={locale} copy={copy} />
        <HomePricing locale={locale} copy={copy} />
        <HomeFaq locale={locale} dict={dict} copy={copy} />
        <HomeFinalCta locale={locale} dict={dict} copy={copy} />
        <HomeCommunity locale={locale} />
      </main>
      <Footer locale={locale} dict={dict} />
      <SmoothScroll />
    </div>
  );
}
