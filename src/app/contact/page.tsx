import { Suspense } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { startSteps } from "@/data/contact";
import { contactFaqs } from "@/data/faqs";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";
import { faqPage, graph, organizationRef, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { ContactDetails } from "@/sections/contact/ContactDetails";
import { ContactHero } from "@/sections/contact/ContactHero";
import { EnquiryForm, EnquiryFormFromUrl } from "@/sections/contact/EnquiryForm";
import { Process } from "@/sections/home/Process";

export const metadata = pageMetadata("contact");

const structuredData = graph(
  webPage(pages.contact, { type: "ContactPage", mainEntity: organizationRef }),
  faqPage(pages.contact.path, contactFaqs),
);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <ContactHero />
      <div className="section-space container-site grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <ContactDetails />
        <section id="enquiry" aria-labelledby="enquiry-title">
          <h2 id="enquiry-title" className="mb-8 text-heading">
            Tell Me About Your Project
          </h2>
          <Suspense fallback={<EnquiryForm />}>
            <EnquiryFormFromUrl />
          </Suspense>
        </section>
      </div>
      <Process id="how-we-start" title="How We Can Start." steps={startSteps} />
      <section id="faq" className="container-site grid gap-10 pt-(--section) lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <h2 className="text-title">Before You Write.</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-white/80">
            Quick answers about quotations, timing and working together.
          </p>
          <div className="mt-4 flex flex-col items-start">
            <ArrowLink href="/services">See all services</ArrowLink>
            <ArrowLink href="/portfolio/riseberg">See a brand identity example</ArrowLink>
            <ArrowLink href="/portfolio/auto-accessories-seo">See a search report example</ArrowLink>
            <ArrowLink href="/portfolio">Browse the full portfolio</ArrowLink>
          </div>
        </Reveal>
        <FaqAccordion items={contactFaqs} />
      </section>
      <ContactCTA
        title="Let's Build Something Worth Remembering."
        text="It starts with a few lines about what you have in mind."
        primaryLabel="Send Your Enquiry"
        href="#enquiry"
      />
    </>
  );
}
