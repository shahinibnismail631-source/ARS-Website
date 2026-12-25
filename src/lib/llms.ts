import type { Faq } from "@/data/faqs";
import { contactFaqs, homeFaqs, servicesFaqs } from "@/data/faqs";
import { publishedPosts } from "@/data/posts";
import { projectCategories, projects } from "@/data/projects";
import { pages } from "@/data/seo";
import { serviceDetails } from "@/data/service-details";
import { site } from "@/data/site";
import { socials } from "@/data/socials";
import { absolute } from "@/lib/schema";

/** Text versions of the website, built from the same data as the pages, so they cannot fall out of date. */
const link = (title: string, path: string, note: string) => `- [${title}](${absolute(path)}): ${note}`;
const bullets = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
const questions = (faqs: Faq[], level = "###") =>
  faqs.map(({ question, answer }) => `${level} ${question}\n\n${answer}`).join("\n\n");

const visibleProjects = projects.filter((project) => !project.isSample);

const introduction = () =>
  [
    `# ${site.name}`,
    `> ${site.description}`,
    bullets([
      `Person: ${site.owner}`,
      `Role: ${site.jobTitle}`,
      `Brand: ${site.name}`,
      `Website: ${site.url}`,
      `Email: ${site.email}`,
      ...socials.flatMap(({ label, href }) => (href ? [`${label}: ${href}`] : [])),
    ]),
    `${site.name} is the name ${site.owner} works under. It is one person's independent practice, not a large agency. Results such as rankings or AI recommendations are never guaranteed.`,
  ].join("\n\n");

export function llmsText() {
  const main = [pages.about, pages.services, pages.portfolio, pages.blog, pages.contact];
  return [
    introduction(),
    `## Main pages\n\n${main.map((page) => link(page.title, page.path, page.description)).join("\n")}`,
    `## Services\n\n${serviceDetails.map(({ id, title, intro }) => link(title, `/services/${id}`, intro)).join("\n")}`,
    `## Portfolio\n\n${visibleProjects.map(({ slug, title, summary }) => link(title, `/portfolio/${slug}`, summary)).join("\n")}`,
    `## Articles\n\n${publishedPosts()
      .map(({ slug, title, description }) => link(title, `/blog/${slug}`, description))
      .join("\n")}`,
    `## Optional\n\n${[
      link("Full text version", "/llms-full.txt", "Services, projects, questions and articles in one file."),
      link("RSS feed", "/blog/rss.xml", "New articles."),
      link("Sitemap", "/sitemap.xml", "Every public page."),
    ].join("\n")}\n`,
  ].join("\n\n");
}

export function llmsFullText() {
  const services = serviceDetails.map((detail) =>
    [
      `### ${detail.title}`,
      `Page: ${absolute(`/services/${detail.id}`)}`,
      detail.whatItIs,
      detail.whyItMatters,
      `What is offered:\n\n${bullets(detail.offers.map(({ title, text }) => `${title}: ${text}`))}`,
      `What clients receive:\n\n${bullets(detail.deliverables)}`,
      questions(detail.faqs, "####"),
    ].join("\n\n"),
  );
  const work = visibleProjects.map((project) =>
    [
      `### ${project.title}`,
      `Page: ${absolute(`/portfolio/${project.slug}`)}`,
      `Type of work: ${projectCategories(project)
        .map(({ label }) => label)
        .join(", ")}`,
      project.overview,
    ].join("\n\n"),
  );
  const articles = publishedPosts().map((post) =>
    [
      `### ${post.title}`,
      `Page: ${absolute(`/blog/${post.slug}`)}\nAuthor: ${site.owner}\nPublished: ${post.publishedAt}${post.updatedAt ? `\nUpdated: ${post.updatedAt}` : ""}`,
      // Headings move down two levels to sit under the article's own heading. Links get their full address.
      post.body
        .trim()
        .replace(/^(#{2,3}) /gm, "##$1 ")
        .replace(/\]\(\//g, `](${site.url}/`),
      questions(post.faqs, "####"),
    ].join("\n\n"),
  );
  return [
    introduction(),
    `## Services\n\n${services.join("\n\n")}`,
    `## Portfolio\n\n${work.join("\n\n")}`,
    `## Questions about working together\n\n${questions([...homeFaqs, ...servicesFaqs, ...contactFaqs])}`,
    `## Articles\n\n${articles.join("\n\n")}\n`,
  ].join("\n\n");
}

/** These repeat the pages for machines, so search engines are asked to list the pages instead. */
export const textResponse = (text: string) =>
  new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
