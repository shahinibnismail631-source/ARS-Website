/** Brand facts. Change them here and the whole site updates. */
export const site = {
  name: "ARS Digital",
  owner: "Abdul Rahman Shahin",
  concept: "RISE",
  domain: "shahinismail.com",
  url: "https://shahinismail.com",
  email: "shahinibnismail631@gmail.com",
  /** With the country code. Use null to turn the WhatsApp button off. */
  whatsapp: "91 84314 67086" as string | null,
  /** In the public folder. Used on the About page, in articles, share pictures and structured data. */
  portrait: "/images/abdul-rahman-shahin.webp",
  positioning: "Strategic Digital Marketer | SEO & GEO Specialist | Graphic Designer",
  jobTitle: "Strategic Digital Marketer, SEO & GEO Specialist and Graphic Designer",
  description:
    "ARS Digital is the practice of Abdul Rahman Shahin, a strategic digital marketer, SEO & GEO specialist and graphic designer.",
  personDescription:
    "Abdul Rahman Shahin is a strategic digital marketer, SEO & GEO specialist and graphic designer who works under the name ARS Digital.",
} as const;

/** For pictures drawn during the build. The website itself takes its colours from src/styles/tokens.css. */
export const brandColors = { black: "#000000", purple: "#7E3BED", white: "#FFFFFF", lime: "#C6FF34" } as const;
