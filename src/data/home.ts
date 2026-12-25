/** Homepage copy. Services, projects, FAQs and testimonials have their own files. */

export const hero = {
  eyebrow: "INDEPENDENT DIGITAL STRATEGIST & CREATIVE DESIGNER",
  /** The first word is set in lime. Each entry is a line on wide screens. */
  headline: ["RISE ABOVE", "THE DIGITAL", "NOISE."],
  supporting: "Building Digital Visibility. Creating Visual Impact.",
  description:
    "I'm Abdul Rahman Shahin, a strategic digital marketer and creative designer helping brands strengthen their online presence through SEO, AI search visibility, performance marketing and impactful visual communication.",
};

export const outcomes = [
  { title: "Discoverable", text: "Search, AI visibility and advertising put you where people are looking." },
  { title: "Recognisable", text: "A consistent identity tells them it is you, every time." },
  { title: "Memorable", text: "A clear message in a strong design gives them a reason to come back." },
];

export type ExpertiseKind = "seo" | "geo" | "ads" | "social" | "visual" | "brand";

export const expertise: { kind: ExpertiseKind; title: string; text: string }[] = [
  {
    kind: "seo",
    title: "Search Engine Optimization",
    text: "Matching what your site says and how it is built to what people search for, so the right pages can rank.",
  },
  {
    kind: "geo",
    title: "Generative Engine Optimization",
    text: "Structuring facts and content so tools such as ChatGPT, Gemini and Google's AI results can read, trust and cite them.",
  },
  {
    kind: "ads",
    title: "Paid Advertising",
    text: "Meta and Google campaigns built around one goal, with the audience, message and landing page working together.",
  },
  {
    kind: "social",
    title: "Social Media Marketing",
    text: "Choosing the right platforms, planning what to say and keeping a rhythm your audience can rely on.",
  },
  {
    kind: "visual",
    title: "Visual Communication",
    text: "Using hierarchy, colour and type to make a message understood at a glance.",
  },
  {
    kind: "brand",
    title: "Brand Identity",
    text: "Building the logo, palette and typography into a system that anyone on your team can apply.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    text: "Understand the business, audience and objectives. We agree what success looks like before anything is made.",
  },
  {
    number: "02",
    title: "Strategise",
    text: "Develop a suitable marketing or creative strategy, with clear priorities and a reason behind each one.",
  },
  {
    number: "03",
    title: "Execute",
    text: "Implement the strategy through marketing and design, keeping the message and the visuals aligned.",
  },
  {
    number: "04",
    title: "Optimise",
    text: "Review outcomes and improve continuously, keeping what works and changing what does not.",
  },
];

export const reasons = [
  {
    title: "Strategy comes first",
    text: "Every channel, keyword and visual has a job to do. If it does not support the plan, it does not go in.",
  },
  {
    title: "Data informs the decisions",
    text: "Search demand, campaign data and audience behaviour guide the work, so choices rest on more than opinion.",
  },
  {
    title: "Search and AI discovery, together",
    text: "People now find brands through search results and AI answers. I plan for both from the start.",
  },
  {
    title: "Creative problem-solving",
    text: "A tight budget, a crowded market or a dull subject is a brief to solve, not a reason to look like everyone else.",
  },
  {
    title: "Focused on your business objectives",
    text: "Clicks and likes only matter when they lead somewhere useful, such as an enquiry, a sale or a stronger reputation.",
  },
  {
    title: "Marketing and design in one place",
    text: "The person planning the campaign also designs it, so nothing gets lost between the strategy and the artwork.",
  },
];
