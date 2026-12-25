import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeFaqs } from "@/data/faqs";
import { pages } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";
import { faqPage, graph, organizationRef, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { Expertise } from "@/sections/home/Expertise";
import { FeaturedProjects } from "@/sections/home/FeaturedProjects";
import { HomeFaq } from "@/sections/home/HomeFaq";
import { HomeHero } from "@/sections/home/HomeHero";
import { Introduction } from "@/sections/home/Introduction";
import { Process } from "@/sections/home/Process";
import { ServicesOverview } from "@/sections/home/ServicesOverview";
import { WhyWorkWithMe } from "@/sections/home/WhyWorkWithMe";
import { Testimonials } from "@/sections/Testimonials";

export const metadata: Metadata = {
  ...pageMetadata("home"),
  title: { absolute: pages.home.title },
};

const structuredData = graph(
  webPage(pages.home, { breadcrumb: false, about: { "@id": organizationRef["@id"] } }),
  faqPage(pages.home.path, homeFaqs),
);

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HomeHero />
      <Introduction />
      <ServicesOverview />
      <FeaturedProjects />
      <Expertise />
      <Process />
      <WhyWorkWithMe />
      <Testimonials />
      <HomeFaq />
      <ContactCTA
        title="Ready to Make Your Brand Rise?"
        text="Let's create something that gets noticed, gets discovered and makes an impact."
        primaryLabel="Start a Project"
        secondary={{ label: "Explore Services", href: "/services" }}
      />
    </>
  );
}
