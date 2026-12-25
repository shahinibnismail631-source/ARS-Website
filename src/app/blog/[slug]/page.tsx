import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/cards/BlogCard";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { Media } from "@/components/ui/Media";
import { PostMeta } from "@/components/ui/PostMeta";
import { author } from "@/data/blog";
import { getPost, getPosts, postCategories, relatedPosts } from "@/data/posts";
import { getProject } from "@/data/projects";
import { serviceCategories, serviceHref } from "@/data/services";
import { site } from "@/data/site";
import { enquiryHref } from "@/lib/enquiry";
import { createMetadata } from "@/lib/metadata";
import { publicImage } from "@/lib/public-image";
import { absolute, faqPage, graph, organizationRef, personRef, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { ArticleBody } from "@/sections/blog/ArticleBody";
import { ShareButtons } from "@/sections/blog/ShareButtons";
import { TableOfContents } from "@/sections/blog/TableOfContents";

type Props = { params: Promise<{ slug: string }> };

const portrait = publicImage(site.portrait);

// Unknown slugs, and drafts on the published site, return a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return createMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.cover,
    imageAlt: post.coverAlt,
    noindex: post.draft,
    feed: true,
    article: {
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? post.publishedAt ?? undefined,
      authors: [`${site.url}${author.href}`],
    },
  });
}

export default async function ArticlePage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const url = absolute(path);
  const services = serviceCategories.flatMap((group) => group.services).filter(({ id }) => post.services.includes(id));
  const projects = post.projects.map((slug) => {
    const project = getProject(slug);
    if (!project) throw new Error(`content/blog/${post.slug}.md: unknown project "${slug}"`);
    return project;
  });

  const structuredData = graph(
    webPage({ path, title: post.title, description: post.description }, { mainEntity: { "@id": `${url}#article` } }),
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      url,
      headline: post.title,
      description: post.description,
      image: absolute(post.cover),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      inLanguage: "en-GB",
      articleSection: postCategories(post).map(({ label }) => label),
      author: personRef,
      publisher: organizationRef,
      isPartOf: { "@id": `${absolute("/blog")}#blog` },
      ...(post.references.length > 0 && { citation: post.references.map((item) => item.url) }),
    },
    ...(post.faqs.length ? [faqPage(path, post.faqs)] : []),
  );

  return (
    <>
      {/* Written here because the Cloudflare build leaves it out of the metadata. */}
      <meta property="article:section" content={postCategories(post)[0].label} />
      {!post.draft && <JsonLd data={structuredData} />}
      <article>
        <header className="border-b border-white/15">
          <div className="container-site pt-8 pb-12 lg:pb-16">
            <Breadcrumbs
              items={[
                { label: "Blog", href: "/blog" },
                { label: post.title, href: `/blog/${post.slug}` },
              ]}
            />
            {post.draft && (
              <p className="mt-8 w-fit rounded-card bg-white px-5 py-3 font-bold text-black">
                Draft outline. Only you can see this page, and it is left out of the published website.
              </p>
            )}
            <ul className="mt-8 flex flex-wrap gap-x-5 lg:mt-12">
              {postCategories(post).map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/blog#${id}`}
                    className="inline-flex min-h-11 items-center font-bold underline decoration-lime underline-offset-4 transition-colors hover:text-lime"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <h1 className="mt-2 max-w-[22ch] text-title">{post.title}</h1>
            <p className="mt-6 max-w-[56ch] text-lead text-white/80">{post.excerpt}</p>
            <PostMeta post={post} linked className="mt-6" />
          </div>
        </header>
        <div className="container-site pt-10 lg:pt-14">
          <Media src={post.cover} alt={post.coverAlt} aspect="aspect-video lg:aspect-[21/9]" priority />
        </div>
        <div className="container-site grid gap-10 pt-12 lg:grid-cols-[17rem_minmax(0,48rem)] lg:gap-20 lg:pt-20">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+2.5rem)] lg:max-h-[calc(100dvh-var(--header-height)-4rem)] lg:self-start lg:overflow-y-auto">
            <TableOfContents headings={post.headings} />
          </div>
          <div className="min-w-0">
            <ArticleBody body={post.body} />

            {post.faqs.length > 0 && (
              <section aria-labelledby="questions-title" className="pt-16">
                <h2 id="questions-title" className="mb-8 text-heading">
                  Common questions
                </h2>
                <FaqAccordion items={post.faqs} />
              </section>
            )}

            {post.references.length > 0 && (
              <section aria-labelledby="sources-title" className="pt-16">
                <h2 id="sources-title" className="text-subheading">
                  Sources and further reading
                </h2>
                <ul className="mt-4 space-y-3">
                  {post.references.map(({ title, publisher, url: href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        rel="noopener"
                        className="font-bold underline decoration-lime underline-offset-4 transition-colors hover:text-lime"
                      >
                        {title}
                      </a>
                      <span className="text-white/70">, {publisher}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {!post.draft && (
              <div className="pt-14">
                <ShareButtons url={url} title={post.title} />
              </div>
            )}

            <section
              aria-labelledby="author-title"
              className="mt-14 flex flex-col gap-6 border-t border-white/25 pt-10 sm:flex-row"
            >
              {portrait && (
                <Image
                  src={portrait}
                  alt=""
                  width={200}
                  height={250}
                  className="h-32 w-28 shrink-0 rounded-card object-cover object-top"
                />
              )}
              <div>
                <h2 id="author-title" className="text-subheading">
                  Written by {author.name}
                </h2>
                <p className="mt-2 text-white/80">{author.bio}</p>
                <ArrowLink href={author.href} className="mt-2">
                  More about the author
                </ArrowLink>
              </div>
            </section>
          </div>
        </div>
      </article>

      {(projects.length > 0 || services.length > 0) && (
        <section className="container-site pt-(--section)">
          <h2 className="text-heading">{projects.length > 0 ? "See it in practice" : "Related services"}</h2>
          <div className="mt-3 flex flex-wrap gap-x-8">
            {services.map(({ id, title }) => (
              <ArrowLink key={id} href={serviceHref(id)}>
                {title} service
              </ArrowLink>
            ))}
          </div>
          {projects.length > 0 && (
            <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} headingLevel="h3" />
              ))}
            </div>
          )}
        </section>
      )}

      <section className="container-site pt-(--section)">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <h2 className="text-heading">Related articles</h2>
          <ArrowLink href="/blog">View all articles</ArrowLink>
        </div>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {relatedPosts(post).map((item) => (
            <BlogCard key={item.slug} post={item} />
          ))}
        </div>
      </section>

      <ContactCTA
        title={post.cta?.title ?? "Need a Hand With This?"}
        text={post.cta?.text ?? "Tell me what you are working on and I will suggest a sensible next step."}
        primaryLabel={post.cta?.label ?? "Get in Touch"}
        href={enquiryHref(post.services)}
      />
    </>
  );
}
