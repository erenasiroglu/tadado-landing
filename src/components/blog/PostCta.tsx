import Image from "next/image";

import { HomeStoreButtons } from "@/components/home/HomeSections";
import type { BlogCopy } from "@/lib/blog-copy";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface PostCtaProps {
  locale: Locale;
  dict: Dictionary;
  copy: BlogCopy;
  className?: string;
  compact?: boolean;
}

/** Download card with Tado: end of article (full) and sticky sidebar (compact). */
export function PostCta({ locale, dict, copy, className, compact = false }: PostCtaProps) {
  return (
    <aside className={cn("bp-cta", compact && "bp-cta--compact", className)} aria-label={copy.ctaTitle}>
      <Image src="/images/home/tado.webp" alt="" width={400} height={415} loading="lazy" className="bp-cta__tado" />
      <div className="bp-cta__text">
        <p className="bp-cta__title home-display">{copy.ctaTitle}</p>
        <p className="bp-cta__body">{copy.ctaBody}</p>
        <HomeStoreButtons locale={locale} dict={dict} source="blog_post" className="bp-cta__stores" />
      </div>
    </aside>
  );
}
