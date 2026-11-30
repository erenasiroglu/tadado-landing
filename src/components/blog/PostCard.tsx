import Image from "next/image";
import { ArrowRight, BookOpen, ListChecks, PartyPopper, Snowflake, Sparkles } from "lucide-react";

import Link from "@/components/ui/app-link";
import type { BlogPost } from "@/lib/blog";
import { formatBlogDate, type BlogCategory, type BlogCopy } from "@/lib/blog-copy";
import { localeHref, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const CATEGORY_ICON: Record<BlogCategory, typeof BookOpen> = {
  "how-to": BookOpen,
  "word-lists": ListChecks,
  "game-night": PartyPopper,
  seasonal: Snowflake,
  ai: Sparkles,
};

interface PostCardProps {
  locale: Locale;
  post: BlogPost;
  copy: BlogCopy;
  variant?: "default" | "featured" | "compact";
  /** h2 on /blog, h3 inside sections that already have an h2. */
  headingLevel?: "h2" | "h3";
}

export function PostCard({ locale, post, copy, variant = "default", headingLevel = "h3" }: PostCardProps) {
  const Icon = CATEGORY_ICON[post.category];
  const Heading = headingLevel;
  const href = localeHref(locale, `blog/${post.slug}`);

  return (
    <article className={cn("bp-card", `bp-card--${variant}`, `bp-cat--${post.category}`)}>
      {variant !== "compact" ? (
        <div className="bp-card__cover" aria-hidden>
          <Icon className="bp-card__icon" strokeWidth={1.6} />
          {variant === "featured" ? (
            <Image src="/images/home/tado.webp" alt="" width={400} height={415} loading="lazy" className="bp-card__tado" />
          ) : null}
        </div>
      ) : null}
      <div className="bp-card__body">
        <p className="bp-card__meta">
          <span className="bp-chip">{variant === "featured" ? copy.featured : copy.categories[post.category]}</span>
          <span>{copy.minRead(post.readingMinutes)}</span>
        </p>
        <Heading className="bp-card__title home-display">
          <Link href={href} className="bp-card__link">
            {post.title}
          </Link>
        </Heading>
        <p className="bp-card__desc">{post.description}</p>
        <p className="bp-card__foot">
          <time dateTime={post.updated}>{formatBlogDate(locale, post.updated)}</time>
          <ArrowRight aria-hidden className="bp-card__arrow size-4 rtl:rotate-180" />
        </p>
      </div>
    </article>
  );
}
