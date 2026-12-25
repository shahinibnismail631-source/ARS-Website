/**
 * Search and sharing text for every fixed page. Articles and projects bring their own.
 * `title` is the search result title, `card` is the headline shown when a link is shared.
 */
export type PageSeo = { path: string; title: string; description: string; card: string };

export const pages = {
  home: {
    path: "/",
    title: "Abdul Rahman Shahin | SEO, GEO & Digital Marketing",
    description:
      "Discover ARS Digital by Abdul Rahman Shahin. Explore SEO, GEO, Meta Ads, Google Ads, social media marketing and creative design services.",
    card: "Rise above the digital noise.",
  },
  about: {
    path: "/about",
    title: "About Abdul Rahman Shahin",
    description:
      "Meet Abdul Rahman Shahin, the strategic digital marketer, SEO and GEO specialist and graphic designer behind ARS Digital.",
    card: "Meet Abdul Rahman Shahin",
  },
  services: {
    path: "/services",
    title: "Digital Marketing and Graphic Design Services",
    description:
      "Compare every ARS Digital service, from SEO, GEO, paid advertising and social media to posters, logos and brand identity, and find where to start.",
    card: "Digital strategies. Creative solutions.",
  },
  seo: {
    path: "/services/seo",
    title: "SEO Services: Audit, Strategy and Content",
    description:
      "SEO services that help customers find you on Google: technical audits, keyword research, on-page improvements, internal links and clear reports.",
    card: "Be found when customers search",
  },
  geo: {
    path: "/services/geo",
    title: "GEO Services for AI Search Visibility",
    description:
      "Generative engine optimisation services that help ChatGPT, Gemini, Perplexity and Google AI features understand and describe your brand correctly.",
    card: "Help AI understand your brand",
  },
  "meta-ads": {
    path: "/services/meta-ads",
    title: "Meta Ads Management: Facebook and Instagram",
    description:
      "Plan, launch and improve Facebook and Instagram campaigns with audience research, ad copy, creative testing and tracking in your own ad account.",
    card: "Meta Ads made for your audience",
  },
  "google-ads": {
    path: "/services/google-ads",
    title: "Google Ads Management for Search Campaigns",
    description:
      "Google Ads management with focused keywords, tidy campaigns, conversion tracking and regular reviews, so you know what each enquiry costs.",
    card: "Google Ads with a clear purpose",
  },
  "social-media-marketing": {
    path: "/services/social-media-marketing",
    title: "Social Media Marketing and Content Planning",
    description:
      "Social media marketing with a strategy, content calendar, captions and creative direction that keep your brand active, consistent and recognisable.",
    card: "A social presence people remember",
  },
  "poster-design": {
    path: "/services/poster-design",
    title: "Poster Design for Events, Offers and Brands",
    description:
      "Custom poster design for events, promotions and social media. One clear message, a strong layout and finished files for print or screen.",
    card: "Posters that stop people",
  },
  "logo-design": {
    path: "/services/logo-design",
    title: "Custom Logo Design",
    description:
      "Custom logo design built around your business and audience, delivered in vector, colour, black, white and icon versions with a short usage guide.",
    card: "A logo that belongs to you",
  },
  "brand-identity": {
    path: "/services/brand-identity",
    title: "Brand Identity Design and Social Templates",
    description:
      "Brand identity design covering colour, typography, visual guidelines and editable social media templates, so everything you publish looks like you.",
    card: "One identity, everywhere you appear",
  },
  portfolio: {
    path: "/portfolio",
    title: "Portfolio: Branding, Posters and Search Projects",
    description:
      "See brand identities, logos, posters, social media designs and a real search report by Abdul Rahman Shahin of ARS Digital.",
    card: "Ideas into execution",
  },
  blog: {
    path: "/blog",
    title: "Blog: SEO, GEO, Marketing and Design Insights",
    description:
      "Practical articles on SEO, AI search visibility, digital marketing, advertising and creative design, written by Abdul Rahman Shahin.",
    card: "Knowledge that moves brands forward",
  },
  contact: {
    path: "/contact",
    title: "Contact and Project Enquiries",
    description:
      "Tell Abdul Rahman Shahin about your SEO, GEO, advertising, social media or design project and request a quotation.",
    card: "Have an idea? Let's make it rise.",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description: "How ARS Digital handles the details you send through the contact form and your visit to this website.",
    card: "Privacy Policy",
  },
  terms: {
    path: "/terms-and-conditions",
    title: "Terms & Conditions",
    description: "The terms for using the ARS Digital website, its articles and its portfolio content.",
    card: "Terms & Conditions",
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pages;
