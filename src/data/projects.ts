import { postsForServices } from "./posts";
import { serviceCategories } from "./services";

/**
 * The one source for all portfolio work. Add a project here and it appears on /portfolio,
 * its own page, the sitemap, related projects and, if featured, the homepage.
 * See "Add a project" in the root README. Leave out any field you have no facts for and it
 * stays hidden. Only add results or call someone a client when that is confirmed.
 */

/** Filters on /portfolio, in this order. `folder` is inside /public/portfolio. */
export const portfolioCategories = [
  { id: "seo", label: "SEO", folder: "seo" },
  { id: "geo", label: "GEO", folder: "geo" },
  { id: "meta-ads", label: "Meta Ads", folder: "meta-ads" },
  { id: "google-ads", label: "Google Ads", folder: "google-ads" },
  { id: "social-media-marketing", label: "Social Media Marketing", folder: "social-media" },
  { id: "poster-design", label: "Poster Design", folder: "poster-design" },
  { id: "logo-design", label: "Logo Design", folder: "logo-design" },
  { id: "brand-identity", label: "Brand Identity", folder: "brand-identity" },
] as const;

export type CategoryId = (typeof portfolioCategories)[number]["id"];

export type ProjectImage = { src: string; alt: string; width: number; height: number };
export type ProjectGroup = {
  title: string;
  text?: string;
  /** "posters" sits in columns, "carousel" is one sequence, "board" and "screen" are shown large. */
  layout: "posters" | "carousel" | "board" | "screen";
  images: ProjectImage[];
};
export type SearchReport = {
  period: string;
  figures: { value: string; label: string }[];
  channels: { name: string; sessions: number; highlight?: boolean }[];
  queries: { query: string; clicks: number; impressions: number }[];
  notes: string[];
};

export type Project = {
  slug: string;
  title: string;
  /** Main category first. The project appears under every one listed. */
  categories: [CategoryId, ...CategoryId[]];
  summary: string;
  /** Path under /public. Also the sharing image. */
  cover: string | null;
  coverAlt?: string;
  /** Upright artwork is shown whole on the card instead of being cropped. */
  coverShape?: "landscape" | "poster";
  /** Three or five posters shown as a fan instead of a single cover. The first is in front. */
  coverSet?: string[];
  /** What was made, in a few words each. */
  scope: string[];
  overview: string;
  /** Service ids from services.ts, linked and ticked when a visitor asks for something similar. */
  services: string[];
  /** Show on the homepage (the first three are used). */
  featured?: boolean;
  /** Sample entries are hidden from search engines. */
  isSample?: boolean;

  // Optional story, any project
  objective?: string;
  challenge?: string;
  strategy?: string;
  execution?: string;
  outcome?: string;
  /** Creative assets, in one or more galleries. */
  groups?: ProjectGroup[];

  // Optional, design projects
  creativeDirection?: { title: string; text: string }[];
  designProcess?: string[];
  palette?: { name: string; hex: string }[];
  typography?: string;

  // Optional, SEO and marketing projects
  websiteUrl?: string;
  targetKeywords?: string[];
  searchStrategy?: string;
  technicalImprovements?: string[];
  contentStrategy?: string;
  /** Verified figures only. */
  report?: SearchReport;
};

const image = (path: string, alt: string, width = 1080, height = 1350): ProjectImage => ({
  src: `/portfolio/${path}.webp`,
  alt,
  width,
  height,
});

export const projects: Project[] = [
  {
    slug: "kiyado",
    title: "Kiyado",
    categories: ["social-media-marketing"],
    summary: "An Instagram series that explains AI search in plain words, held together by one character and one clear style.",
    cover: "/portfolio/social-media/kiyado/cut-the-blue-line.webp",
    coverSet: [
      "/portfolio/social-media/kiyado/cut-the-blue-line.webp",
      "/portfolio/social-media/kiyado/search-carousel-01.webp",
      "/portfolio/social-media/kiyado/multiple-answer-engines.webp",
      "/portfolio/social-media/kiyado/query-fan-out.webp",
      "/portfolio/social-media/kiyado/you-rank-number-one.webp",
    ],
    scope: ["Instagram post design", "Carousel design", "Visual series"],
    overview:
      "A set of Instagram posts about AI search. Each one turns a technical idea into a single question or statement, with a picture that makes the point.",
    objective: "Explain how AI is changing search in a way a busy reader can take in from a single post.",
    challenge: "Topics such as query fan-out and zero-click results are abstract, and a feed gives them only a moment of attention.",
    execution: "Six single posts and a four-part carousel, all in the upright 4:5 format that fills more of a phone screen.",
    outcome: "The series was published on Kiyado's Instagram, @heykiyado.",
    palette: [{ name: "Navy", hex: "#1B1A49" }, { name: "Pink", hex: "#FD1859" }, { name: "Soft white", hex: "#FFFAFA" }],
    creativeDirection: [
      { title: "One recurring character", text: "The same low-poly figure appears from post to post, so the series is recognisable before the logo is read." },
      { title: "Headlines that ask", text: "Each post opens with a question or a surprise, set large enough to read on a phone." },
      { title: "A tight palette", text: "Navy, pink and plenty of white keep technical subjects light and the feed consistent." },
    ],
    groups: [
      {
        title: "Four-part carousel",
        text: "One idea told over four slides, from a typed search to the questions behind it. A single line runs through the scenes and leads the reader on.",
        layout: "carousel",
        images: [
          image("social-media/kiyado/search-carousel-01", "Kiyado carousel slide 1: Your buyer's search has questions you never see, with a seated character looking at a phone"),
          image("social-media/kiyado/search-carousel-02", "Kiyado carousel slide 2: You see the search, you don't see the decision"),
          image("social-media/kiyado/search-carousel-03", "Kiyado carousel slide 3: Behind one search there are many invisible questions, listed in a panel"),
          image("social-media/kiyado/search-carousel-04", "Kiyado carousel slide 4: Search is becoming a conversation, and your brand needs to be part of it"),
        ],
      },
      {
        title: "Single posts",
        layout: "posters",
        images: [
          image("social-media/kiyado/cut-the-blue-line", "Kiyado post: Cut the blue line, showing a character cutting a search result with scissors"),
          image("social-media/kiyado/you-rank-number-one", "Kiyado post: You rank number one, so why does ChatGPT cite your competitor"),
          image("social-media/kiyado/multiple-answer-engines", "Kiyado post: Your search strategy now has multiple answer engines, with platform icons growing from one base"),
          image("social-media/kiyado/query-fan-out", "Kiyado post: AI doesn't ask one question, it asks the next 10, with one query branching into five"),
          image("social-media/kiyado/can-seo-alone-keep-you-visible", "Kiyado post: Can SEO alone keep you visible, with one character standing out in a blurred crowd"),
          image("social-media/kiyado/no-clicks-no-conversion", "Kiyado post: No clicks doesn't mean no conversion, with a character thinking about an AI overview"),
        ],
      },
    ],
    services: ["social-media-creatives", "social-media-marketing"],
    featured: true,
  },
  {
    slug: "riseberg",
    title: "Riseberg",
    categories: ["brand-identity", "logo-design"],
    summary: "A mountain and a rising arrow in one mark, carried from the logo to stationery, a festival poster and a website.",
    cover: "/portfolio/brand-identity/riseberg/riseberg-logo-signage.webp",
    coverAlt: "Riseberg logo on a building sign and window",
    scope: ["Logo design", "Brand identity", "Festival poster", "Website design"],
    overview:
      "Riseberg joins two ideas in its name: something solid, and something climbing. The mark sets a mountain inside a curved arrow, so both are visible at once. It was then taken through mockups, a seasonal poster and a personal website.",
    objective: "Give the name a mark that suggests strength and progress together.",
    challenge: "A mountain and a rising arrow are both familiar symbols. They had to become one shape without looking crowded.",
    execution: "A logo in stacked, horizontal and icon versions, a set of mockups, a Vishu greeting and a personal website.",
    palette: [{ name: "Black", hex: "#070809" }, { name: "Soft white", hex: "#E7E6E9" }],
    creativeDirection: [
      { title: "Two ideas, one shape", text: "The arrow's curve forms the base of the mountain, so neither part looks added on." },
      { title: "Black and white first", text: "The mark works without colour, which keeps it clear on signs, cards and screens." },
      { title: "Flexible in use", text: "Stacked, horizontal and icon versions cover wide signs and small avatars." },
    ],
    groups: [
      {
        title: "Identity board",
        text: "The logo on signage, an ID badge, a laptop and a business card, with its horizontal and icon versions.",
        layout: "board",
        images: [image("brand-identity/riseberg/brand-identity-board", "Riseberg identity board with signage, logo versions, badge, laptop and business card mockups", 941, 1672)],
      },
      {
        title: "Vishu greeting",
        text: "A festival greeting for Vishu. Golden flowers, a green ground and hand-drawn lettering set the mood, with the white logo kept quiet in the corner.",
        layout: "board",
        images: [image("brand-identity/riseberg/happy-vishu", "Happy Vishu poster for Riseberg with an illustrated child Krishna playing a flute among golden petals", 1414, 2000)],
      },
      {
        title: "Website",
        text: "An earlier personal website under the Riseberg name. Its opening screen runs the word CREATIVE behind and in front of a collage, switching from solid to outline.",
        layout: "screen",
        images: [
          image("brand-identity/riseberg/website-home-hero", "Riseberg website opening screen with the word Creative over a collage of cameras and a blue face", 1607, 842),
          image("brand-identity/riseberg/website-introduction", "Riseberg website introduction section with purple headline text and a framed portrait", 1703, 600),
        ],
      },
    ],
    services: ["logo-design", "brand-identity"],
    featured: true,
  },
  {
    slug: "greenspark-digital",
    title: "Greenspark Digital",
    categories: ["brand-identity", "logo-design"],
    summary: "A deep navy identity lit by a single green spark, from the logo and palette to cards and an envelope.",
    cover: "/portfolio/brand-identity/greenspark-digital/greenspark-digital-logo.webp",
    coverAlt: "Greenspark Digital logo in white and green on a dark blue background",
    scope: ["Logo design", "Colour palette", "Logo versions", "Stationery mockups"],
    overview:
      "The name gives the brand its picture. An open, rounded letterform holds a cluster of green sparks, and everything else stays dark and calm so the spark is always the first thing seen.",
    objective: "Turn the name into a picture people can recognise at a glance.",
    challenge: "Green and spark are easy to say in words. The mark had to show both and still work as a small icon.",
    execution: "A logo with light, dark and icon versions, a three-colour palette and mockups for screen and print.",
    palette: [{ name: "Navy", hex: "#181558" }, { name: "Spark green", hex: "#52C483" }, { name: "Soft white", hex: "#EFF1F4" }],
    creativeDirection: [
      { title: "One bright accent", text: "Green is kept mainly for the spark and a few soft shapes, which gives it real energy against navy." },
      { title: "Friendly geometry", text: "The rounded symbol and simple lettering share the same soft character." },
      { title: "A small, clear palette", text: "Navy, green and white are easy to apply consistently." },
    ],
    groups: [
      {
        title: "Identity board",
        text: "Logo versions, the three-colour palette, and the identity on a phone, laptop, business cards and an envelope.",
        layout: "board",
        images: [image("brand-identity/greenspark-digital/brand-identity-board", "Greenspark Digital identity board with logo versions, colour palette, phone, laptop, business cards and envelope", 941, 1672)],
      },
    ],
    services: ["logo-design", "brand-identity"],
    featured: true,
  },
  {
    slug: "auto-accessories-seo",
    title: "Auto Accessories Shop, Sharjah",
    categories: ["seo", "geo"],
    summary: "Six months of search data for a local shop, including visits that came from AI assistants.",
    cover: null,
    scope: ["Search visibility", "Local search", "AI search visibility"],
    overview:
      "A look at how people find an auto accessories shop in the United Arab Emirates. The figures come from its Google Search Console and Google Analytics reports. The business is not named here because the data belongs to it.",
    objective: "Understand how people reach the shop's website through search, AI assistants and other channels.",
    report: {
      period: "April to September 2026",
      figures: [
        { value: "139K", label: "Google Search impressions" },
        { value: "422", label: "Google Search clicks" },
        { value: "1.2K", label: "active users" },
        { value: "156", label: "sessions from AI assistants" },
      ],
      channels: [
        { name: "Organic Search", sessions: 768 },
        { name: "Direct", sessions: 589 },
        { name: "AI Assistant", sessions: 156, highlight: true },
        { name: "Organic Social", sessions: 80 },
        { name: "Referral", sessions: 63 },
        { name: "Unassigned", sessions: 45 },
        { name: "Organic Video", sessions: 2 },
      ],
      queries: [
        { query: "car seat cover sharjah", clicks: 8, impressions: 89 },
        { query: "car seat covers sharjah", clicks: 7, impressions: 310 },
        { query: "car accessories sharjah", clicks: 6, impressions: 501 },
        { query: "car seat covers sharjah price", clicks: 6, impressions: 207 },
        { query: "jbl vs bose car speakers", clicks: 3, impressions: 336 },
      ],
      notes: [
        "Organic search was the largest source of sessions, at about 45 percent.",
        "AI assistants were the third largest source, at about 9 percent, ahead of social media and referrals.",
        "Local searches with buying intent appear alongside a comparison article, so both kinds of content have a role.",
        "The average position was 29.7 and the click-through rate 0.3 percent, so there is clear room to turn impressions into clicks.",
      ],
    },
    services: ["seo", "geo"],
  },
  {
    slug: "mi-builders",
    title: "MI Builders",
    categories: ["logo-design"],
    summary: "A construction logo that builds two towers from solid lines, with red windows and a red dot at the peak.",
    cover: "/portfolio/logo-design/mi-builders/logo-on-paper.webp",
    coverAlt: "MI Builders logo printed on textured white paper",
    scope: ["Logo design", "Print mockup", "Signage mockup"],
    overview:
      "A builder's logo should look as if it could stand up. Thick black strokes form two rising towers on a firm base, and the tagline Build Your Dream sits underneath.",
    objective: "Create a mark that says construction straight away and stays solid on paper and signs.",
    creativeDirection: [
      { title: "The name in the building", text: "The dot above the tall tower turns it into the letter i from the name." },
      { title: "Red with a purpose", text: "Red picks out the windows, the dot and the initials, linking the symbol to the name." },
    ],
    groups: [
      {
        title: "In use",
        text: "Tested on textured paper and as a raised sign on a dark wall.",
        layout: "screen",
        images: [
          image("logo-design/mi-builders/logo-on-paper", "MI Builders logo printed on textured white paper", 1341, 597),
          image("logo-design/mi-builders/logo-on-wall", "MI Builders logo as a raised sign on a dark exterior wall", 1341, 573),
        ],
      },
    ],
    services: ["logo-design"],
  },
  {
    slug: "techoriz-digital-academy",
    title: "Techoriz Digital Academy",
    categories: ["poster-design", "social-media-marketing"],
    summary: "Two posters for a digital marketing academy: a playful course promotion and a webinar announcement.",
    cover: "/portfolio/poster-design/techoriz/join-our-webinar.webp",
    coverAlt: "Join Our Webinar poster for Techoriz Digital Academy",
    coverShape: "poster",
    scope: ["Course promotion", "Webinar poster"],
    overview:
      "The two posters speak to the same audience in different voices. The course promotion mixes English and Malayalam with bouncing red lettering. The webinar poster is calmer, and puts the speaker, date and time first.",
    objective: "Promote a four-month course and a live webinar to people considering a digital marketing career.",
    palette: [{ name: "Academy green", hex: "#458B54" }, { name: "Red", hex: "#E41837" }, { name: "Cream", hex: "#ECECE2" }],
    groups: [
      {
        title: "The posters",
        layout: "posters",
        images: [
          image("poster-design/techoriz/join-our-webinar", "Green and white webinar poster for Techoriz Digital Academy with the speaker in the centre", 1024, 1280),
          image("poster-design/techoriz/digital-marketing-2026", "Red and cream course poster for Techoriz Digital Academy with a surprised man pointing up at the headline"),
        ],
      },
    ],
    services: ["poster-design", "social-media-creatives"],
  },
  {
    slug: "golden-donuts",
    title: "Golden Donuts for Cake Studio",
    categories: ["poster-design"],
    summary: "A product poster that lets three sugared donuts and one golden headline do the selling.",
    cover: "/portfolio/poster-design/cake-studio/golden-donuts.webp",
    coverAlt: "Golden Donuts poster for Cake Studio",
    coverShape: "poster",
    scope: ["Product poster"],
    overview:
      "White space makes the food look fresh and the brand feel premium. The donuts run off the edges to frame the page, and an elegant serif is crossed with a script to give the name some appetite.",
    objective: "Make one product look irresistible and point people towards an order.",
    palette: [{ name: "Gold", hex: "#88751C" }, { name: "Baked brown", hex: "#B87648" }, { name: "White", hex: "#FEFEFE" }],
    groups: [
      {
        title: "The poster",
        layout: "board",
        images: [image("poster-design/cake-studio/golden-donuts", "Golden Donuts poster for Cake Studio with three sugared donuts on white and gold lettering", 1414, 2000)],
      },
    ],
    services: ["poster-design"],
  },
  {
    slug: "best-steak-in-calicut",
    title: "Best Steak in Calicut",
    categories: ["poster-design"],
    summary: "A restaurant offer that leads the eye from plate to price along a dashed flight path.",
    cover: "/portfolio/poster-design/steak-offer/best-steak-in-calicut.webp",
    coverAlt: "Best Steak in Calicut restaurant offer poster",
    coverShape: "poster",
    scope: ["Restaurant offer poster"],
    overview:
      "The offer is for guests who bring a flight ticket, so a dashed route links the two dishes across the page. Large food photography opens the poster, and orange is saved for the 10 percent.",
    objective: "Announce a 10 percent offer for guests who bring a flight ticket.",
    palette: [{ name: "Cream", hex: "#F3EBDE" }, { name: "Sky blue", hex: "#537AA5" }, { name: "Orange", hex: "#F48A03" }],
    groups: [
      {
        title: "The poster",
        layout: "board",
        images: [image("poster-design/steak-offer/best-steak-in-calicut", "Best Steak in Calicut poster with two plates of steak, a dashed path and a 10 percent offer", 1414, 2000)],
      },
    ],
    services: ["poster-design"],
  },
  {
    slug: "aarmaadham",
    title: "Aarmaadham",
    categories: ["poster-design"],
    summary: "An illustrated event poster that brings a festival procession into a college courtyard.",
    cover: "/portfolio/poster-design/aarmaadham/aarmaadham-event.webp",
    coverAlt: "Aarmaadham event poster",
    coverShape: "poster",
    scope: ["Event poster"],
    overview:
      "Drummers, dancers and a figure under a ceremonial umbrella walk towards a pencil-sketched college building. Colour is kept for the people, the flowers and the garlands, so the celebration stands out from its setting.",
    objective: "Set the mood of a cultural event and give its date and venue.",
    palette: [{ name: "Parchment", hex: "#E6DAC3" }, { name: "Terracotta", hex: "#955735" }, { name: "Deep teal", hex: "#06353A" }],
    groups: [
      {
        title: "The poster",
        layout: "board",
        images: [image("poster-design/aarmaadham/aarmaadham-event", "Aarmaadham event poster with festival performers walking towards a sketched college building", 1024, 1280)],
      },
    ],
    services: ["poster-design"],
  },
  {
    slug: "sandpiper-hiring",
    title: "Sandpiper: We Are Hiring",
    categories: ["social-media-marketing"],
    summary: "A recruitment post that shows the empty desk waiting for the right person.",
    cover: "/portfolio/social-media/sandpiper/we-are-hiring.webp",
    coverAlt: "Sandpiper hiring post for an Academy Counsellor",
    coverShape: "poster",
    scope: ["Recruitment post"],
    overview:
      "A workspace seen from above, with nobody in the chair, says the job is open before the text does. The role comes next, followed by the skills in short, easy-to-scan labels. Contact numbers have been removed from this copy.",
    objective: "Attract applicants for an Academy Counsellor role.",
    palette: [{ name: "Blue", hex: "#3A67BA" }, { name: "White", hex: "#FAFBFC" }, { name: "Wood", hex: "#C6A88A" }],
    groups: [
      {
        title: "The post",
        layout: "board",
        images: [image("social-media/sandpiper/we-are-hiring", "Blue Sandpiper hiring post with an office desk seen from above and a list of skills")],
      },
    ],
    services: ["social-media-creatives"],
  },
  {
    slug: "digital-marketing-course",
    title: "Unlock Your Potential",
    categories: ["social-media-marketing"],
    summary: "A high-energy course promotion built on towering type and a very excited student.",
    cover: "/portfolio/social-media/digital-marketing-course/unlock-your-potential.webp",
    coverAlt: "Unlock Your Potential in Digital Marketing course post",
    coverShape: "poster",
    scope: ["Course promotion"],
    overview:
      "Condensed lettering fills the top of the post, with pinned notes strung across it to show where the course can lead. Purple on black and blurred app icons add depth around the character. The contact number has been removed from this copy.",
    objective: "Make a digital marketing course feel like an exciting next step.",
    palette: [{ name: "Black", hex: "#000001" }, { name: "Purple", hex: "#8A54FB" }, { name: "White", hex: "#FEFEFE" }],
    groups: [
      {
        title: "The post",
        layout: "board",
        images: [image("social-media/digital-marketing-course/unlock-your-potential", "Black and purple digital marketing course post with large condensed type and a smiling 3D character")],
      },
    ],
    services: ["social-media-creatives"],
  },
];

export const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** A project's categories as { id, label }, main one first. */
export const projectCategories = (project: Project) =>
  project.categories.map((id) => portfolioCategories.find((category) => category.id === id)!);

export const projectsIn = (id: CategoryId) => projects.filter((project) => project.categories.includes(id));

/** Work sharing the most categories comes first, then whatever follows in the list. */
export function relatedProjects(project: Project, count = 2) {
  const index = projects.indexOf(project);
  const shared = (other: Project) => other.categories.filter((id) => project.categories.includes(id)).length;
  return [...projects.slice(index + 1), ...projects.slice(0, index)]
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, count);
}

/** Services and published articles that belong with a project. */
export const projectServices = (project: Project) =>
  serviceCategories.flatMap(({ services }) => services).filter(({ id }) => project.services.includes(id));
export const projectArticles = (project: Project) => postsForServices(project.services).slice(0, 3);
