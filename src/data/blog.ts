import { site } from "./site";

/** Filters on /blog, in this order. Articles use the id. */
export const blogCategories = [
  { id: "seo", label: "SEO" },
  { id: "geo", label: "GEO" },
  { id: "ai-search", label: "AI Search" },
  { id: "digital-marketing", label: "Digital Marketing" },
  { id: "meta-ads", label: "Meta Ads" },
  { id: "google-ads", label: "Google Ads" },
  { id: "social-media-marketing", label: "Social Media Marketing" },
  { id: "graphic-design", label: "Graphic Design" },
  { id: "branding", label: "Branding" },
  { id: "industry-insights", label: "Industry Insights" },
] as const;

export type BlogCategoryId = (typeof blogCategories)[number]["id"];

export const author = {
  name: site.owner,
  bio: "Abdul Rahman Shahin is a strategic digital marketer and graphic designer focused on SEO, GEO, AI search visibility, performance marketing and visual communication.",
  href: "/about",
} as const;

/**
 * The newsletter section stays hidden until a real service is connected.
 * Paste the form address your provider gives you (Mailchimp, Brevo and others) into `action`,
 * and the name it uses for the email box into `field`.
 */
export const newsletter: { action: string | null; field: string } = { action: null, field: "email" };
