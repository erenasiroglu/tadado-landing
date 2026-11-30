import { FileText, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { CATEGORY_ICON, PostCard } from "@/components/blog/PostCard";
import { HomeStoreButtons } from "@/components/home/HomeSections";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import Link from "@/components/ui/app-link";
import { getBlogPosts, type BlogPost } from "@/lib/blog";
import { BLOG_CATEGORIES, getBlogCopy } from "@/lib/blog-copy";
import { BRAND } from "@/lib/brand";
import { BLOG_LOCALES, hasLocale, LOCALES, localeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-server";
import { buildLanguageAlternates } from "@/lib/seo";

import "@/components/home/home.css";
import "@/components/blog/blog.css";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang) || !BLOG_LOCALES.includes(lang as Locale)) return {};
  const copy = getBlogCopy(lang as Locale);
  const url = `${BRAND.domain}/${lang}/blog`;
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: buildLanguageAlternates("blog"),
      types: { "text/markdown": `${url}.md` },
    },
    openGraph: { title: copy.metaTitle, description: copy.metaDescription, type: "website", url, locale: lang },
  };
}

function blogIndexJsonLd(locale: Locale, posts: BlogPost[], copy: ReturnType<typeof getBlogCopy>) {
  const url = `${BRAND.domain}/${locale}/blog`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${url}#blog`,
      name: copy.metaTitle,
      description: copy.metaDescription,
      url,
      inLanguage: locale,
      publisher: { "@type": "Organization", "@id": `${BRAND.domain}/#organization`, name: BRAND.developer, url: BRAND.domain },
      about: {
        "@type": "MobileApplication",
        "@id": `${BRAND.domain}/#app`,
        name: BRAND.name,
        description: copy.about,
        applicationCategory: "GameApplication",
        operatingSystem: "iOS, Android",
      },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        description: p.description,
        url: `${url}/${p.slug}`,
        datePublished: p.date,
        dateModified: p.updated,
        articleSection: copy.categories[p.category],
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: BRAND.name, item: `${BRAND.domain}/${locale}` },
        { "@type": "ListItem", position: 2, name: "Blog", item: url },
      ],
    },
  ];
}

export default async function BlogIndexPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang) || !BLOG_LOCALES.includes(lang as Locale)) notFound();

  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const copy = getBlogCopy(locale);
  const posts = await getBlogPosts(locale);

  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  const sections = BLOG_CATEGORIES.map((cat) => ({ cat, items: rest.filter((p) => p.category === cat) })).filter(
    (s) => s.items.length > 0,
  );

  return (
    <div className="home-page bp flex min-h-dvh flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogIndexJsonLd(locale, posts, copy)) }}
      />
      <link rel="preload" href="/fonts/allo-900.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <Header locale={locale} dict={dict} dark />
      <main className="landing-home flex-1">
        <section className="bp-hero">
          <div className="section-shell">
            <nav aria-label="Breadcrumb" className="bp-crumbs">
              <Link href={localeHref(locale)}>Tadado</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">Blog</span>
            </nav>
            <p className="cp-pill bp-pill">
              <Sparkles aria-hidden className="size-3.5" />
              Tadado Blog · {copy.postsCount(posts.length)}
            </p>
            <h1 className="bp-index-h1 home-display">{copy.h1}</h1>
            <p className="bp-index-intro">{copy.intro}</p>

            {sections.length > 1 ? (
              <nav className="bp-cats" aria-label={copy.all}>
                {sections.map(({ cat, items }) => {
                  const Icon = CATEGORY_ICON[cat];
                  return (
                    <a key={cat} href={`#${cat}`} className={`bp-cat-chip bp-cat--${cat}`}>
                      <Icon aria-hidden className="size-4" />
                      {copy.categories[cat]}
                      <span className="bp-cat-chip__n">{items.length}</span>
                    </a>
                  );
                })}
              </nav>
            ) : null}
          </div>
        </section>

        <div className="section-shell bp-index">
          {featured ? <PostCard locale={locale} post={featured} copy={copy} variant="featured" headingLevel="h2" /> : null}

          {sections.map(({ cat, items }) => (
            <section key={cat} id={cat} className="bp-group" aria-labelledby={`${cat}-title`}>
              <h2 id={`${cat}-title`} className="bp-group__title home-display">
                {copy.categories[cat]}
              </h2>
              <div className="bp-grid">
                {items.map((post) => (
                  <PostCard key={post.slug} locale={locale} post={post} copy={copy} />
                ))}
              </div>
            </section>
          ))}

          <section className="bp-about" aria-labelledby="about-tadado">
            <div>
              <h2 id="about-tadado" className="bp-about__title home-display">
                {copy.aboutTitle}
              </h2>
              <p className="bp-about__text">{copy.about}</p>
              <p className="bp-about__links">
                <FileText aria-hidden className="size-4" />
                <a href={`/${locale}/blog.md`}>{copy.agents}</a>
                <span aria-hidden>·</span>
                <a href="/llms.txt">llms.txt</a>
              </p>
            </div>
            <HomeStoreButtons locale={locale} dict={dict} source="blog_index" />
          </section>
        </div>
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  );
}
