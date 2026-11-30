import { ChevronDown, Clock, FileText, Zap } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { CATEGORY_ICON, PostCard } from "@/components/blog/PostCard";
import { PostCta } from "@/components/blog/PostCta";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import Link from "@/components/ui/app-link";
import { getAllBlogSlugs, getBlogPost, getBlogPosts, type BlogPost } from "@/lib/blog";
import { formatBlogDate, getBlogCopy } from "@/lib/blog-copy";
import { BRAND } from "@/lib/brand";
import { BLOG_LOCALES, hasLocale, localeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-server";
import { getKeywordsString } from "@/lib/seo-keywords";
import { buildBlogPostJsonLd } from "@/lib/seo";

import "@/components/home/home.css";
import "@/components/blog/blog.css";

export async function generateStaticParams() {
  return getAllBlogSlugs().map(({ locale, slug }) => ({ lang: locale, slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !BLOG_LOCALES.includes(lang as Locale)) return {};
  const post = await getBlogPost(lang as Locale, slug);
  if (!post) return {};

  const url = `${BRAND.domain}/${lang}/blog/${slug}`;
  const languages: Record<string, string> = {};
  for (const alt of post.alternates) {
    languages[alt.locale] = `${BRAND.domain}/${alt.locale}/blog/${alt.slug}`;
  }
  if (!languages[lang]) languages[lang] = url;
  const enAlt = post.alternates.find((a) => a.locale === "en");
  languages["x-default"] = enAlt ? `${BRAND.domain}/en/blog/${enAlt.slug}` : url;

  return {
    title: `${post.title} | Tadado`,
    description: post.description,
    keywords: post.keywords.length > 0 ? post.keywords.join(", ") : getKeywordsString(lang as Locale),
    authors: post.author ? [{ name: post.author }] : [{ name: BRAND.developer }],
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    alternates: {
      canonical: url,
      languages,
      types: { "text/markdown": `${url}.md` },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      publishedTime: post.date,
      modifiedTime: post.updated,
      section: post.category,
      tags: post.keywords,
      locale: lang,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

/** Same category first, then the newest others; never the post itself. */
function pickRelated(post: BlogPost, all: BlogPost[], n = 3): BlogPost[] {
  const others = all.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...same, ...rest].slice(0, n);
}

export default async function BlogPostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !BLOG_LOCALES.includes(lang as Locale)) notFound();

  const locale = lang as Locale;
  const post = await getBlogPost(locale, slug);
  if (!post) notFound();

  const [dict, all] = await Promise.all([getDictionary(locale), getBlogPosts(locale)]);
  const copy = getBlogCopy(locale);
  const related = pickRelated(post, all);
  const jsonLd = buildBlogPostJsonLd(locale, { ...post, category: copy.categories[post.category] }, {
    home: BRAND.name,
    blog: "Blog",
  });
  const Icon = CATEGORY_ICON[post.category];
  const summary = post.summary ?? post.description;
  const showToc = post.toc.length >= 3;

  return (
    <div className="home-page bp flex min-h-dvh flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <link rel="preload" href="/fonts/allo-900.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <Header locale={locale} dict={dict} dark />
      <main className="landing-home flex-1">
        <header className="bp-post-hero">
          <div className="section-shell bp-post-hero__inner">
            <nav aria-label="Breadcrumb" className="bp-crumbs">
              <Link href={localeHref(locale)}>Tadado</Link>
              <span aria-hidden>/</span>
              <Link href={localeHref(locale, "blog")}>Blog</Link>
              <span aria-hidden>/</span>
              <Link href={`${localeHref(locale, "blog")}#${post.category}`}>{copy.categories[post.category]}</Link>
            </nav>
            <p className={`bp-chip bp-chip--lg bp-cat--${post.category}`}>
              <Icon aria-hidden className="size-4" />
              {copy.categories[post.category]}
            </p>
            <h1 className="bp-h1 home-display">{post.title}</h1>
            <p className="bp-lead">{post.description}</p>
            <p className="bp-meta">
              {post.author ? (
                <span>
                  {copy.by} <strong>{post.author}</strong>
                </span>
              ) : (
                <span>
                  {copy.by} <strong>Tadado</strong>
                </span>
              )}
              <span aria-hidden>·</span>
              <span>
                {copy.updated} <time dateTime={post.updated}>{formatBlogDate(locale, post.updated)}</time>
              </span>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock aria-hidden className="size-3.5" />
                {copy.minRead(post.readingMinutes)}
              </span>
            </p>
          </div>
        </header>

        <div className="section-shell bp-layout">
          <div className="bp-main">
            <section className="bp-tldr" aria-label={copy.tldr}>
              <p className="bp-tldr__label">
                <Zap aria-hidden className="size-4" />
                {copy.tldr}
              </p>
              <p className="bp-tldr__text">{summary}</p>
            </section>

            {showToc ? (
              <details className="bp-toc bp-toc--mobile">
                <summary>
                  {copy.toc}
                  <ChevronDown aria-hidden className="home-faq__chev size-5" />
                </summary>
                <ol>
                  {post.toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </details>
            ) : null}

            <article className="bp-prose" lang={post.isFallback ? "en" : undefined}>
              <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
            </article>

            {post.disclaimer ? <p className="bp-disclaimer">{post.disclaimer}</p> : null}

            <PostCta locale={locale} dict={dict} copy={copy} className="mt-12" />

            <p className="bp-agents">
              <FileText aria-hidden className="size-4" />
              <a href={`/${locale}/blog/${post.slug}.md`}>{copy.agents}</a>
            </p>
          </div>

          <aside className="bp-side" aria-label={copy.toc}>
            <div className="bp-side__sticky">
              {showToc ? (
                <nav className="bp-toc">
                  <p className="bp-toc__title">{copy.toc}</p>
                  <ol>
                    {post.toc.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`}>{h.text}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <PostCta locale={locale} dict={dict} copy={copy} compact />
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="section-shell bp-related" aria-labelledby="related-title">
            <h2 id="related-title" className="bp-group__title home-display">
              {copy.related}
            </h2>
            <div className="bp-grid">
              {related.map((p) => (
                <PostCard key={p.slug} locale={locale} post={p} copy={copy} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  );
}
