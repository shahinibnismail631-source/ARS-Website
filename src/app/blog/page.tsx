import Link from "next/link";
import { Rss } from "lucide-react";
import { BlogCard } from "@/components/cards/BlogCard";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostMeta } from "@/components/ui/PostMeta";
import { blogCategories } from "@/data/blog";
import { blogFaqs } from "@/data/faqs";
import { getPosts, postCategories, publishedPosts } from "@/data/posts";
import { pages } from "@/data/seo";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { absolute, faqPage, graph, organizationRef, personRef, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { PageIntro } from "@/sections/PageIntro";
import { BlogExplorer } from "@/sections/blog/BlogExplorer";
import { Newsletter } from "@/sections/blog/Newsletter";

export const metadata = pageMetadata("blog", { feed: true });

export default function BlogPage() {
  const posts = getPosts();
  const published = publishedPosts();
  const featured = published.find((post) => post.featured) ?? published[0];
  const picks = published.filter((post) => post.editorsPick && post !== featured).slice(0, 3);

  const structuredData = graph(
    webPage(pages.blog, { mainEntity: { "@id": `${absolute("/blog")}#blog` } }),
    {
      "@type": "Blog",
      "@id": `${absolute("/blog")}#blog`,
      url: absolute("/blog"),
      name: `${site.name} Blog`,
      inLanguage: "en-GB",
      author: personRef,
      publisher: organizationRef,
      blogPost: published.map(({ slug, title, publishedAt }) => ({
        "@type": "BlogPosting",
        "@id": `${absolute(`/blog/${slug}`)}#article`,
        url: absolute(`/blog/${slug}`),
        headline: title,
        datePublished: publishedAt,
        author: personRef,
      })),
    },
    faqPage(pages.blog.path, blogFaqs),
  );

  return (
    <>
      <JsonLd data={structuredData} />
      <PageIntro
        eyebrow="INSIGHTS, IDEAS & PERSPECTIVES"
        title="Knowledge That Moves Brands Forward."
        lead="Explore insights on SEO, AI search visibility, digital marketing, advertising and creative design."
        breadcrumbs={[{ label: "Blog", href: "/blog" }]}
      />
      {featured && (
        <section aria-label="Featured article" className="container-site pt-(--section)">
          <BlogCard post={featured} headingLevel="h2" wide />
        </section>
      )}
      <BlogExplorer
        filters={blogCategories.map(({ id, label }) => ({
          id,
          label,
          count: posts.filter((post) => post.categories.includes(id)).length,
        }))}
        items={posts.map((post) => ({
          slug: post.slug,
          categories: post.categories,
          featured: post === featured,
          text: [
            post.title,
            post.excerpt,
            ...postCategories(post).map(({ label }) => label),
            ...post.headings.map(({ text }) => text),
          ]
            .join(" ")
            .toLowerCase(),
          card: <BlogCard post={post} />,
        }))}
      />
      {picks.length > 1 && (
        <section className="container-site grid gap-8 pt-(--section) lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal className="self-start">
            <h2 className="text-title">Good Places to Start.</h2>
            <p className="mt-5 max-w-[38ch] text-lead text-white/80">Chosen because you can use them today.</p>
          </Reveal>
          <ol className="border-b border-white/20">
            {picks.map((post) => (
              <li key={post.slug} className="border-t border-white/20">
                <Link href={`/blog/${post.slug}`} className="group block py-7">
                  <h3 className="text-heading transition-colors group-hover:text-lime">{post.title}</h3>
                  <PostMeta post={post} className="mt-3" />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
      <Newsletter />
      <section id="faq" className="container-site grid gap-10 pt-(--section) lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <h2 className="text-title">About the Blog.</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-white/80">What you will find here and how to follow along.</p>
          <div className="mt-4 flex flex-col items-start">
            <ArrowLink href="/about">Meet the author</ArrowLink>
            <ArrowLink href="/services">See all services</ArrowLink>
            <ArrowLink href="/portfolio">Browse the portfolio</ArrowLink>
            <a
              href="/blog/rss.xml"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-lime underline decoration-lime/40 underline-offset-8 transition-colors hover:decoration-lime"
            >
              Follow by RSS
              <Rss aria-hidden className="size-5" />
            </a>
          </div>
        </Reveal>
        <FaqAccordion items={blogFaqs} />
      </section>
      <ContactCTA
        title="Have a Question Worth Answering?"
        text="Suggest a topic, or tell me about a challenge your brand is facing."
        primaryLabel="Send Me a Message"
      />
    </>
  );
}
