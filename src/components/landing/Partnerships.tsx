import Link from "@/components/ui/app-link";

import { BRAND } from "@/lib/brand";
import { localeHref, type Dictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { LandingSection } from "./LandingSection";
import { SectionHeading } from "./SectionHeading";

interface PartnershipsProps {
  dict: Dictionary;
  locale: Locale;
  variant?: "section" | "page";
}

function ContactCard({
  title,
  body,
  cta,
  mailSubject,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  cta: string;
  mailSubject: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  const href = `mailto:${BRAND.supportEmail}?subject=${encodeURIComponent(mailSubject)}`;

  return (
    <article className="surface-card p-5">
      <h3 className="font-bold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
      <div className="mt-4 flex flex-col items-start gap-2">
        <a href={href} className="text-sm font-semibold text-ink hover:text-muted-foreground">
          {cta} →
        </a>
        {secondaryHref && secondaryLabel ? (
          <Link href={secondaryHref} className="text-sm font-semibold text-ink hover:text-muted-foreground">
            {secondaryLabel} →
          </Link>
        ) : null}
      </div>
    </article>
  );
}

export function Partnerships({
  dict,
  locale,
  variant = "section",
}: PartnershipsProps) {
  const content = dict.partnerships;
  const isPage = variant === "page";

  const body = (
    <>
      <SectionHeading
        title={content.title}
        subtitle={content.subtitle}
        align={isPage ? "left" : "center"}
      />

      {isPage && content.pageNote ? (
        <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">{content.pageNote}</p>
      ) : null}

      <div className={cn("grid gap-4 md:grid-cols-3", isPage ? "mt-10" : "mt-10")}>
        <ContactCard
          title={content.deckRequest.title}
          body={content.deckRequest.body}
          cta={content.deckRequest.cta}
          mailSubject={content.deckRequest.subject}
        />
        <ContactCard
          title={content.collaboration.title}
          body={content.collaboration.body}
          cta={content.collaboration.cta}
          mailSubject={content.collaboration.subject}
        />
        <ContactCard
          title={content.investors.title}
          body={content.investors.body}
          cta={content.investors.cta}
          mailSubject={content.investors.subject}
          secondaryHref={localeHref(locale, "open")}
          secondaryLabel={content.investors.openMetrics}
        />
      </div>

      {isPage ? (
        <p className="mt-8 text-sm text-muted-foreground">
          <a href={`mailto:${BRAND.supportEmail}`} className="hover:text-ink">
            {BRAND.supportEmail}
          </a>
        </p>
      ) : null}

      {!isPage ? (
        <p className="mt-8 text-center">
          <Link
            href={localeHref(locale, "partnerships")}
            className="text-sm font-semibold text-ink hover:text-muted-foreground"
          >
            {content.learnMore} →
          </Link>
        </p>
      ) : null}
    </>
  );

  if (isPage) {
    return <div>{body}</div>;
  }

  return (
    <LandingSection id="partnerships">
      {body}
    </LandingSection>
  );
}
