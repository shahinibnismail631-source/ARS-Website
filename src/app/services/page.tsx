import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { servicesFaqs } from "@/data/faqs";
import { pages } from "@/data/seo";
import { serviceDetails } from "@/data/service-details";
import { serviceCategories } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { absolute, faqPage, graph, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { DesignIntro, MarketingIntro } from "@/sections/services/CategoryIntros";
import { ServicesHero } from "@/sections/services/ServicesHero";
import { ServiceSummary } from "@/sections/services/ServiceSummary";
import { WorkingProcess } from "@/sections/services/WorkingProcess";

export const metadata = pageMetadata("services");

const structuredData = graph(
  webPage(pages.services, {
    type: "CollectionPage",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: serviceDetails.map(({ id, title }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: title,
        url: absolute(`/services/${id}`),
      })),
    },
  }),
  faqPage(pages.services.path, servicesFaqs),
);

function Summaries({ category }: { category: (typeof serviceCategories)[number] }) {
  return serviceDetails
    .filter(({ id }) => category.services.some((service) => service.id === id))
    .map((detail, index) => <ServiceSummary key={detail.id} detail={detail} flip={index % 2 === 0} />);
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <ServicesHero />
      <MarketingIntro />
      <Summaries category={serviceCategories[0]} />
      <DesignIntro />
      <Summaries category={serviceCategories[1]} />
      <WorkingProcess />
      <section id="faq" className="container-site grid gap-10 pt-(--section) lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <h2 className="text-title">Before You Get in Touch.</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-white/80">
            Clear answers about SEO, GEO, advertising, design and how to begin.
          </p>
          <ArrowLink href="/about" className="mt-4">
            Meet the person behind ARS Digital
          </ArrowLink>
        </Reveal>
        <FaqAccordion items={servicesFaqs} />
      </section>
      <ContactCTA
        title="Not Sure Which Service You Need?"
        text="Describe your goal in a sentence or two. I will suggest where to start, even if it is smaller than you expected."
        primaryLabel="Discuss Your Project"
        secondary={{ label: "View the Portfolio", href: "/portfolio" }}
      />
    </>
  );
}
