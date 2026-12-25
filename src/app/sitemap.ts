import type { MetadataRoute } from "next";
import { mainNav } from "@/data/navigation";
import { publishedPosts } from "@/data/posts";
import { projects } from "@/data/projects";
import { serviceHref, servicePages } from "@/data/services";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).href;
  return [
    ...mainNav.map(({ href }) => ({ url: url(href) })),
    ...servicePages.map(({ id }) => ({ url: url(serviceHref(id)) })),
    ...projects
      .filter((project) => !project.isSample)
      .map(({ slug, cover }) => ({ url: url(`/portfolio/${slug}`), ...(cover && { images: [url(cover)] }) })),
    ...publishedPosts().map(({ slug, publishedAt, updatedAt, cover }) => ({
      url: url(`/blog/${slug}`),
      lastModified: updatedAt ?? publishedAt!,
      images: [url(cover)],
    })),
  ];
}
