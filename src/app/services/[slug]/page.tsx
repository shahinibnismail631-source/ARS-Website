import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { projects } from "@/data/projects";
import { pages, type PageKey } from "@/data/seo";
import { serviceDetails } from "@/data/service-details";
import { serviceHref } from "@/data/services";
import { site } from "@/data/site";
import { enquiryHref } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";
import { absolute, faqPage, graph, organizationRef, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { BrandIdentitySection, LogoSection, PosterSection } from "@/sections/services/DesignServices";
import {
  GeoSection,
  GoogleAdsSection,
  MetaAdsSection,
  SeoSection,
  SocialMediaSection,
} from "@/sections/services/MarketingServices";

type Props = { params: Promise<{ slug: string }> };

/** Each service keeps its own layout. */
const sections: Partial<Record<PageKey, ComponentType>> = {
  seo: SeoSection,
  geo: GeoSection,
  "meta-ads": MetaAdsSection,
  "google-ads": GoogleAdsSection,
  "social-media-marketing": SocialMediaSection,
  "poster-design": PosterSection,
  "logo-design": LogoSection,
  "brand-identity": BrandIdentitySection,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata((await params).slug as PageKey);
}

export default async function ServicePage({ params }: Props) {
  const slug = (await params).slug as PageKey;
  const detail = serviceDetails.find(({ id }) => id === slug);
  const Section = sections[slug];
  if (!detail || !Section) notFound();

  const page = pages[slug];
  const examples = projects
    .filter((project) => !project.isSample && project.services.some((id) => detail.enquiry.includes(id)))
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={graph(
          webPage(page, { mainEntity: { "@id": `${absolute(page.path)}#service` } }),
          {
            "@type": "Service",
            "@id": `${absolute(page.path)}#service`,
            name: detail.title,
            serviceType: detail.title,
            description: detail.whatItIs,
            url: absolute(page.path),
            image: absolute(`/social/${slug}.png`),
            provider: organizationRef,
          },
          faqPage(page.path, detail.faqs),
        )}
      />
      <Section />
      {examples.length > 0 && (
        <section className="container-site pt-(--section)">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
            <h2 className="text-heading">Related work</h2>
            <ArrowLink href="/portfolio">View the full portfolio</ArrowLink>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {examples.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel="h3" />
            ))}
          </div>
        </section>
      )}
      <nav aria-labelledby="other-services" className="container-site pt-(--section)">
        <h2 id="other-services" className="text-heading">
          Other services
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-8">
          {serviceDetails
            .filter(({ id }) => id !== slug)
            .map(({ id, short }) => (
              <li key={id}>
                <ArrowLink href={serviceHref(id)}>{short}</ArrowLink>
              </li>
            ))}
          <li>
            <ArrowLink href="/services">Compare all services</ArrowLink>
          </li>
        </ul>
      </nav>
      <ContactCTA
        title="Ready to Talk It Through?"
        text="Describe your goal in a sentence or two. I will tell you honestly whether this is the right place to start."
        primaryLabel={detail.cta}
        href={enquiryHref(detail.enquiry)}
        secondary={{ label: `Meet ${site.owner}`, href: "/about" }}
      />
    </>
  );
}
