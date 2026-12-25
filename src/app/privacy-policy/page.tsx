import { AnalyticsChoice } from "@/components/layout/Analytics";
import { site } from "@/data/site";
import { gaId } from "@/lib/analytics";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage, type LegalSection } from "@/sections/LegalPage";

// A deliberate noindex: visitors reach this page from the footer and the form, not from search.
export const metadata = pageMetadata("privacy", { noindex: true });

const sections: LegalSection[] = [
  {
    title: "Who is responsible",
    text: [`This website is run by ${site.owner} under the name ${site.name}. For any privacy question, write to ${site.email}.`],
  },
  {
    id: "contact-form",
    title: "When you use the contact form",
    text: [
      "The form collects your name, email address, the services you choose and your project details. Your contact number, company name and budget are included only if you add them. The address of the page you used and any service link you followed are sent too.",
      "These details are used to read your enquiry, reply to you and prepare a quotation if you ask for one. They are not sold or used for a mailing list.",
      `The message is sent through FormSubmit, a separate form service, to ${site.email}. FormSubmit says it keeps submissions for 30 days. It may also receive technical details, such as your IP address, when your browser connects to it. This website does not keep its own copy.`,
    ],
    after: (
      <p className="mt-3 text-lg">
        <a
          href="https://formsubmit.co/privacy.pdf"
          rel="noopener"
          className="font-bold underline decoration-lime underline-offset-4 transition-colors hover:text-lime"
        >
          Read FormSubmit&apos;s privacy policy (PDF)
        </a>
      </p>
    ),
  },
  {
    title: "When you send an email",
    text: ["Your message and address are kept in the inbox for as long as they are needed to deal with your enquiry or project."],
  },
  {
    title: "When you visit the website",
    text: [
      "The company that hosts the website may record technical details, such as your IP address, browser and the pages requested. This is normal for websites and helps to keep them secure and working.",
      "Fonts and pictures are loaded from this website, not from advertising or font networks. Links to other websites, including the share buttons on articles, send nothing until you choose to use them.",
    ],
  },
  {
    id: "analytics",
    title: "Analytics and cookies",
    text: gaId
      ? [
          "If you accept, Google Analytics sets cookies and records which pages are visited, roughly where visitors are and whether an enquiry was sent. It does not receive what you write in the form. If you decline, it is not loaded.",
          "Your choice is saved in your browser so that you are not asked again. You can change it at any time.",
        ]
      : ["This website does not use analytics, advertising or tracking cookies at the moment."],
    after: <AnalyticsChoice />,
  },
  {
    title: "Your choices",
    text: [
      `You can write to ${site.email} instead of using the form. You can also use that address to ask what details are held about you, or to have them corrected or deleted. Depending on where you live, the law may give you further rights.`,
    ],
  },
  {
    title: "Changes",
    text: ["This page will be updated when the website starts to handle information in a different way. The date at the top shows the latest version."],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="What happens to your details when you visit this website or send an enquiry."
      path="/privacy-policy"
      updated="25 December 2026"
      sections={sections}
    />
  );
}
