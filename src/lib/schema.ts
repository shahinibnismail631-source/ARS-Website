import type { Faq } from "@/data/faqs";
import type { PageSeo } from "@/data/seo";
import { servicePages } from "@/data/services";
import { site } from "@/data/site";
import { socials } from "@/data/socials";
import { publicImage } from "@/lib/public-image";

/** Full address of a path on this website. */
export const absolute = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

const ids = {
  person: `${site.url}/#person`,
  organization: `${site.url}/#organization`,
  website: `${site.url}/#website`,
};

/** Short references. The full descriptions are in siteGraph, which is on every page. */
export const personRef = { "@type": "Person", "@id": ids.person, name: site.owner, url: absolute("/about") };
export const organizationRef = { "@type": "Organization", "@id": ids.organization, name: site.name, url: site.url };

const portrait = publicImage(site.portrait);
// Verified profiles only: anything without an address in socials.ts is left out.
const sameAs = socials.flatMap(({ href }) => href ?? []);
const profiles = sameAs.length > 0 && { sameAs };

/** Who is behind the website. Stated once, in the layout, so pages can never disagree. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...personRef,
      jobTitle: site.jobTitle,
      description: site.personDescription,
      email: site.email,
      ...(portrait && { image: absolute(portrait) }),
      knowsAbout: servicePages.map(({ title }) => title),
      worksFor: { "@id": ids.organization },
      ...profiles,
    },
    {
      ...organizationRef,
      description: site.description,
      email: site.email,
      logo: { "@type": "ImageObject", url: absolute("/social/logo.png"), width: 512, height: 512 },
      founder: { "@id": ids.person },
      ...profiles,
    },
    {
      "@type": "WebSite",
      "@id": ids.website,
      name: site.name,
      alternateName: site.owner,
      url: site.url,
      description: site.description,
      inLanguage: "en-GB",
      publisher: { "@id": ids.organization },
    },
  ],
};

type WebPageOptions = { type?: string | string[]; breadcrumb?: boolean } & Record<string, unknown>;

/** The page itself. Extra properties are added as they are. */
export function webPage(page: Pick<PageSeo, "path" | "title" | "description">, options: WebPageOptions = {}) {
  const { type = "WebPage", breadcrumb = true, ...extra } = options;
  const url = absolute(page.path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-GB",
    isPartOf: { "@id": ids.website },
    ...(breadcrumb && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    ...extra,
  };
}

/** Questions that are visible on the page. Google no longer shows FAQ results, so this only describes the content. */
export const faqPage = (path: string, faqs: Faq[]) => ({
  "@type": "FAQPage",
  "@id": `${absolute(path)}#faq`,
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
