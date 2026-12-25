import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { portfolioFaqs } from "@/data/faqs";
import { portfolioCategories, projects, projectsIn } from "@/data/projects";
import { pages } from "@/data/seo";
import { enquiryHref } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";
import { absolute, faqPage, graph, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { PageIntro } from "@/sections/PageIntro";
import { ProjectGallery } from "@/sections/portfolio/ProjectGallery";

export const metadata = pageMetadata("portfolio");

const structuredData = graph(
  webPage(pages.portfolio, {
    type: "CollectionPage",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects
        .filter((project) => !project.isSample)
        .map(({ slug, title }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: title,
          url: absolute(`/portfolio/${slug}`),
        })),
    },
  }),
  faqPage(pages.portfolio.path, portfolioFaqs),
);

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <PageIntro
        eyebrow="SELECTED WORK"
        title="Ideas Into Execution. Creativity Into Impact."
        lead="Explore selected digital marketing and design projects showcasing strategy, visual communication and creative execution."
        breadcrumbs={[{ label: "Portfolio", href: "/portfolio" }]}
      />
      <ProjectGallery
        filters={portfolioCategories.map(({ id, label }) => ({ id, label, count: projectsIn(id).length }))}
        items={projects.map((project) => ({
          slug: project.slug,
          categories: project.categories,
          card: <ProjectCard project={project} />,
        }))}
      />
      <section id="faq" className="container-site grid gap-10 pt-(--section) lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <h2 className="text-title">Questions About the Work.</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-white/80">
            What you can see here, and how to ask for something of your own.
          </p>
          <div className="mt-4 flex flex-col items-start">
            <ArrowLink href="/services">Compare all services</ArrowLink>
            <ArrowLink href="/about">Meet the person behind the work</ArrowLink>
            <ArrowLink href="/blog">Read marketing and design articles</ArrowLink>
          </div>
        </Reveal>
        <FaqAccordion items={portfolioFaqs} />
      </section>
      <ContactCTA
        title="Your Project Could Be Next."
        text="Tell me what you want to build, promote or improve, and what a good result would look like."
        primaryLabel="Start Your Project"
        href={enquiryHref()}
        secondary={{ label: "Explore My Services", href: "/services" }}
      />
    </>
  );
}
