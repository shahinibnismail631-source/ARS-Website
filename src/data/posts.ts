import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import { slugify } from "@/lib/slugify";
import { blogCategories, type BlogCategoryId } from "./blog";
import type { Faq } from "./faqs";
import { serviceCategories } from "./services";

/** Articles are the text files in content/blog. See the README there. Server components only. */
export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  /** Main category first. */
  categories: BlogCategoryId[];
  /** ISO date. Null only for drafts. */
  publishedAt: string | null;
  updatedAt: string | null;
  cover: string;
  coverAlt: string;
  featured: boolean;
  editorsPick: boolean;
  services: string[];
  projects: string[];
  related: string[];
  faqs: Faq[];
  references: { title: string; publisher: string; url: string }[];
  cta: { title: string; text: string; label: string } | null;
  /** Drafts appear with `npm run dev` only. They are left out of the published site. */
  draft: boolean;
  body: string;
  headings: { level: 2 | 3; text: string; id: string }[];
  readingMinutes: number;
};

const folder = join(process.cwd(), "content", "blog");
const serviceIds = serviceCategories.flatMap(({ services }) => services.map(({ id }) => id));
const isDate = (value: unknown) => /^\d{4}-\d{2}-\d{2}$/.test(String(value)) && !Number.isNaN(Date.parse(String(value)));

function readPost(file: string): Post {
  const fail = (problem: string): never => {
    throw new Error(`content/blog/${file}: ${problem}`);
  };
  const source = readFileSync(join(folder, file), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!match) return fail("the settings must sit between two --- lines at the top");
  const data = parse(match[1]);
  const body = match[2].trim();

  for (const key of ["title", "description", "excerpt", "cover", "coverAlt"]) if (!data[key]) fail(`"${key}" is missing`);
  if (!data.categories?.length) fail('"categories" is missing');
  for (const id of data.categories) if (!blogCategories.some((item) => item.id === id)) fail(`unknown category "${id}"`);
  for (const id of data.services ?? []) if (!serviceIds.includes(id)) fail(`unknown service "${id}"`);
  if (!data.draft && !isDate(data.publishedAt)) fail('"publishedAt" needs a date such as 2027-01-15');
  if (data.updatedAt && !isDate(data.updatedAt)) fail('"updatedAt" needs a date such as 2027-01-15');
  if (!existsSync(join(process.cwd(), "public", data.cover))) fail(`the picture public${data.cover} does not exist`);

  const headings = [...body.replace(/```[\s\S]*?```/g, "").matchAll(/^(##|###) (.+)$/gm)].map(([, marks, raw]) => {
    const text = raw.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").trim();
    return { level: marks.length as 2 | 3, text, id: slugify(text) };
  });
  const repeated = headings.find(({ id }, index) => headings.findIndex((item) => item.id === id) !== index);
  if (repeated) fail(`the heading "${repeated.text}" is used twice`);

  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    seoTitle: data.seoTitle ?? data.title,
    description: data.description,
    excerpt: data.excerpt,
    categories: data.categories,
    publishedAt: data.publishedAt ?? null,
    updatedAt: data.updatedAt ?? null,
    cover: data.cover,
    coverAlt: data.coverAlt,
    featured: Boolean(data.featured),
    editorsPick: Boolean(data.editorsPick),
    services: data.services ?? [],
    projects: data.projects ?? [],
    related: data.related ?? [],
    faqs: data.faqs ?? [],
    references: data.references ?? [],
    cta: data.cta ?? null,
    draft: Boolean(data.draft),
    body,
    headings,
    readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
  };
}

/** Newest first, drafts last. Drafts are included in development only. */
export const getPosts = cache((): Post[] => {
  const all = readdirSync(folder)
    .filter((file) => file.endsWith(".md") && file !== "README.md")
    .map(readPost);
  for (const post of all) {
    const missing = post.related.find((slug) => !all.some((item) => item.slug === slug));
    if (missing) throw new Error(`content/blog/${post.slug}.md: related article "${missing}" does not exist`);
  }
  return all
    .filter((post) => !post.draft || process.env.NODE_ENV === "development")
    .sort(
      (a, b) =>
        Number(a.draft) - Number(b.draft) ||
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
        Number(b.featured) - Number(a.featured) ||
        a.title.localeCompare(b.title),
    );
});

/** Finished articles only: use this for links from other pages, the sitemap and the feed. */
export const publishedPosts = () => getPosts().filter((post) => !post.draft);

export const getPost = (slug: string) => getPosts().find((post) => post.slug === slug);

/** Published articles written for any of these services. */
export const postsForServices = (ids: string[]) =>
  publishedPosts().filter((post) => post.services.some((id) => ids.includes(id)));

export const postCategories = (post: Post) =>
  post.categories.map((id) => blogCategories.find((category) => category.id === id)!);

/** Chosen articles first, then the ones sharing the most categories. */
export function relatedPosts(post: Post, count = 3) {
  const others = publishedPosts().filter(({ slug }) => slug !== post.slug);
  const score = (item: Post) =>
    (post.related.includes(item.slug) ? 100 : 0) + item.categories.filter((id) => post.categories.includes(id)).length;
  return others.sort((a, b) => score(b) - score(a)).slice(0, count);
}
