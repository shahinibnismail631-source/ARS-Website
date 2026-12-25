import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage, type LegalSection } from "@/sections/LegalPage";

// A deliberate noindex: visitors reach this page from the footer, not from search.
export const metadata = pageMetadata("terms", { noindex: true });

const sections: LegalSection[] = [
  {
    title: "About these terms",
    text: [`This website is run by ${site.owner} under the name ${site.name}. These terms cover your use of the website. By using it, you agree to them.`],
  },
  {
    title: "Enquiries and projects",
    text: [
      "Sending an enquiry does not create a contract or commit you to anything. The scope, price, timeline, payment, revisions and ownership of finished work are agreed separately in writing before a project begins.",
    ],
  },
  {
    title: "Information on this website",
    text: [
      "Articles and service descriptions are general information. Search engines, AI tools and advertising platforms change often, so check the current position before you make an important decision.",
      "No ranking, AI mention, traffic, sales or advertising result is guaranteed. Figures shown in the portfolio describe one case and do not predict yours.",
    ],
  },
  {
    title: "Content and portfolio work",
    text: [
      `The writing and design of this website belong to ${site.owner} unless stated otherwise. Names, logos and brands shown in the portfolio belong to their owners.`,
      `You may share links and quote a short passage from an article if you name ${site.name} and link to the original page. Please ask before copying whole articles or designs.`,
    ],
  },
  {
    title: "Other websites and services",
    text: ["This website links to other websites and uses FormSubmit to deliver enquiries. They have their own terms, and their content and availability are outside my control."],
  },
  {
    title: "Availability",
    text: ["The website may be changed, interrupted or taken offline. Please do not misuse it, try to break its security or send automated messages through the form."],
  },
  {
    title: "Questions",
    text: [`Write to ${site.email} if anything on this page is unclear.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      lead="The simple rules for using this website and its content."
      path="/terms-and-conditions"
      updated="25 December 2026"
      sections={sections}
    />
  );
}
