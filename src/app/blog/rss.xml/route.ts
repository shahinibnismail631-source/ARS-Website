import { postCategories, publishedPosts } from "@/data/posts";
import { site } from "@/data/site";

export const dynamic = "force-static";

const escape = (text: string) =>
  text.replace(/[<>&"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** The RSS feed at /blog/rss.xml. Published articles only. */
export function GET() {
  const posts = publishedPosts();
  const items = posts.map((post) => {
    const url = `${site.url}/blog/${post.slug}`;
    return `
    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.excerpt)}</description>
      <dc:creator>${escape(site.owner)}</dc:creator>
      <pubDate>${new Date(post.publishedAt!).toUTCString()}</pubDate>${postCategories(post)
        .map(({ label }) => `\n      <category>${escape(label)}</category>`)
        .join("")}
    </item>`;
  });

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escape(site.name)} Blog</title>
    <link>${site.url}/blog</link>
    <description>Insights on SEO, AI search visibility, digital marketing, advertising and creative design.</description>
    <language>en-gb</language>
    <atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml"/>${items.join("")}
  </channel>
</rss>
`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
