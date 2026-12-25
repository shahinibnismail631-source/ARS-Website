import { JsonLd } from "@/components/ui/JsonLd";
import { aboutFaqs } from "@/data/faqs";
import { pages } from "@/data/seo";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { publicImage } from "@/lib/public-image";
import { faqPage, graph, personRef, webPage } from "@/lib/schema";
import { AboutFaq } from "@/sections/about/AboutFaq";
import { AboutHero } from "@/sections/about/AboutHero";
import { Approach } from "@/sections/about/Approach";
import { ProfessionalExpertise } from "@/sections/about/ProfessionalExpertise";
import { RiseStatement } from "@/sections/about/RiseStatement";
import { Story } from "@/sections/about/Story";
import { Tools } from "@/sections/about/Tools";
import { Values } from "@/sections/about/Values";
import { ContactCTA } from "@/sections/ContactCTA";

// Appears by itself once the file is in public/images.
const portrait = publicImage(site.portrait);

export const metadata = pageMetadata("about");

const structuredData = graph(
  webPage(pages.about, { type: ["AboutPage", "ProfilePage"], mainEntity: personRef }),
  faqPage(pages.about.path, aboutFaqs),
);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <AboutHero portrait={portrait} />
      <Story />
      <Approach />
      <ProfessionalExpertise />
      <Tools />
      <Values />
      <RiseStatement />
      <AboutFaq />
      <ContactCTA
        title="Let's Turn Your Next Idea Into Something Bigger."
        text="Tell me what you have in mind, or take a look at how I can help first."
        primaryLabel="Contact Me"
        secondary={{ label: "Explore My Services", href: "/services" }}
      />
    </>
  );
}
