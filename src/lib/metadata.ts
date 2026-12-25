import type { Metadata } from "next";
import { pages, type PageKey } from "@/data/seo";
import { site } from "@/data/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Headline for shared links. Uses the title when left out. */
  card?: string;
  noindex?: boolean;
  /** Path of the picture shown when the page is shared. */
  image: string;
  imageAlt?: string;
  /** Lets readers and apps find the blog's RSS feed from this page. */
  feed?: boolean;
  /** Set for blog articles only. */
  article?: { publishedTime?: string; modifiedTime?: string; authors: string[]; section: string };
};

/** Consistent title, canonical and social metadata for every page. */
export function createMetadata(meta: PageMeta): Metadata {
  const { title, description, path, card = title, noindex, image, imageAlt = card, feed, article } = meta;
  // Pictures made by src/app/social always have this size. Article covers are measured by the networks.
  const size = image.startsWith("/social/") ? { width: 1200, height: 630 } : {};
  const images = [{ url: image, alt: imageAlt, ...size }];
  const shared = { title: card, description, url: path, siteName: site.name, locale: "en_GB", images };
  return {
    title,
    description,
    alternates: { canonical: path, ...(feed && { types: { "application/rss+xml": "/blog/rss.xml" } }) },
    openGraph: article ? { ...shared, type: "article", ...article } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title: card, description, images },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

/** Metadata for a fixed page. Its text is in src/data/seo.ts. */
export const pageMetadata = (key: PageKey, options: { noindex?: boolean; feed?: boolean } = {}) =>
  createMetadata({ ...pages[key], image: `/social/${key}.png`, ...options });
