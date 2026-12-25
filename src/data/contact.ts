import { serviceCategories } from "./services";
import { site } from "./site";

/**
 * Where enquiries go. After activation FormSubmit emails you a private random string:
 * put it in NEXT_PUBLIC_FORMSUBMIT_ID (see .env.example) and the whole form uses it.
 */
const formSubmitId = process.env.NEXT_PUBLIC_FORMSUBMIT_ID || site.email;

export const contactForm = {
  /** Used by the form on the page. Visitors stay on the website. */
  ajaxUrl: `https://formsubmit.co/ajax/${formSubmitId}`,
  /** Used only when JavaScript is unavailable. */
  fallbackUrl: `https://formsubmit.co/${formSubmitId}`,
  subject: "New Project Enquiry — ARS Digital",
  template: "table",
  success:
    "Thank you for reaching out! Your enquiry has been submitted successfully. I'll get back to you as soon as possible.",
  error: "Something went wrong while submitting your enquiry. Please try again or contact me directly by email.",
};

/** The number is in site.ts. */
export const whatsappHref = (number: string | null = site.whatsapp) =>
  number && `https://wa.me/${number.replace(/\D/g, "")}`;

const services = serviceCategories.flatMap((category) => category.services);

export const serviceTitle = (id: string) => services.find((service) => service.id === id)?.title;

/** Service options in the form. The ids match services.ts, so links such as /contact?service=seo tick the right one. */
export const enquiryOptions = [
  ...["seo", "geo", "meta-ads", "google-ads", "social-media-marketing", "poster-design", "logo-design", "brand-identity"].map(
    (id) => ({ id, label: serviceTitle(id) ?? id }),
  ),
  { id: "other", label: "Other" },
];

export const startSteps = [
  {
    number: "01",
    title: "Send Your Enquiry",
    text: "Use the form to tell me who you are, what you need and what a good result looks like.",
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    text: "I reply by email with any questions, so we both understand the goal before talking about work.",
  },
  {
    number: "03",
    title: "Plan the Project",
    text: "You receive a clear scope, timeline and quotation. Nothing begins until you agree to them.",
  },
  {
    number: "04",
    title: "Start Building",
    text: "The work begins, with agreed points where you can review it and share feedback.",
  },
];
