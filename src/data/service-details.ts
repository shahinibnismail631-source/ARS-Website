import type { Faq } from "./faqs";

/** Full copy for each service page. Short summaries and icons live in services.ts. */
export type Point = { title: string; text: string };
export type Offer = Point & { /** Extra anchor, used when one page covers two services. */ id?: string };
export type ServiceDetail = {
  /** Address under /services. Matches the id in services.ts. */
  id: string;
  title: string;
  /** Short label for the index in the hero. */
  short: string;
  intro: string;
  whatItIs: string;
  whyItMatters: string;
  offers: Offer[];
  workflow: Point[];
  audience: string[];
  deliverables: string[];
  faqs: Faq[];
  cta: string;
  /** Services ticked on the contact page when the CTA is used. */
  enquiry: string[];
  image: { src: string; alt: string; width: number; height: number };
  links: { label: string; href: string }[];
};

export const servicesHero = {
  eyebrow: "WHAT I DO",
  headline: ["Digital Strategies.", "Creative Solutions.", "Measurable Direction."],
  description:
    "From improving search visibility and reaching the right audience to creating memorable visual identities, I bring together digital strategy and creative execution.",
  cta: "Discuss Your Project",
};

export const marketingIntro = {
  text: "Digital marketing is how people who have never heard of you become people who choose you. Each channel does a different part of that job, so I plan them as one journey rather than five separate activities.",
  stages: [
    { title: "Brand awareness", text: "People come across your name and start to recognise it." },
    { title: "Discoverability", text: "You appear when they search, scroll or ask an AI assistant." },
    { title: "Traffic", text: "The right visitors reach your website, not just more of them." },
    { title: "Leads", text: "Clear pages and offers turn interest into enquiries." },
    { title: "Business growth", text: "What you learn from each campaign improves the next one." },
  ] satisfies Point[],
};

export const designIntro = {
  text: "Visual communication that gives brands a recognisable identity.",
  detail:
    "People see your design before they read a word of it. Good graphic design makes that first look accurate: it shows who you are, what matters and what to do next.",
};

export const seo: ServiceDetail = {
  id: "seo",
  title: "Search Engine Optimization",
  short: "SEO",
  intro: "Help the people already searching for what you offer find you, understand you and choose you.",
  whatItIs:
    "Search engine optimisation is the work of making a website easy for search engines to crawl, understand and trust, and genuinely useful to the person searching. It covers how the site is built, what each page says and how the rest of the web refers to it.",
  whyItMatters:
    "A search is a stated need. Someone typing a question or a service into Google is telling you what they want, so organic search can bring visitors with real intent. Unlike an advert, a strong page can keep attracting them after the work is finished.",
  offers: [
    { title: "Technical SEO", text: "Finding and fixing crawling, indexing, redirect and mobile issues that hold pages back." },
    { title: "On-page SEO", text: "Titles, headings, copy and images that make each page's subject clear." },
    { title: "Off-page SEO", text: "Earning relevant links and mentions through useful content and genuine relationships." },
    { title: "Keyword research", text: "Learning the words your customers use and the intent behind them." },
    { title: "Competitor analysis", text: "Seeing who ranks today, why they do and where they leave a gap." },
    { title: "Content optimisation", text: "Improving existing pages so they answer the search fully and clearly." },
    { title: "Internal linking", text: "Connecting related pages so visitors and search engines find the important ones." },
    { title: "Structured data", text: "Schema markup that describes your business, services and content to machines." },
    { title: "Website performance", text: "Reviewing loading speed, stability and responsiveness, with prioritised fixes." },
    { title: "Search visibility analysis", text: "Tracking queries, impressions, clicks and positions to see what is changing." },
  ],
  workflow: [
    { title: "Audit", text: "Check the site's technical health, content and current visibility." },
    { title: "Research", text: "Map keywords, search intent and competitors to your pages." },
    { title: "Prioritise", text: "Rank the fixes by likely impact and effort." },
    { title: "Optimise", text: "Improve structure, content, links and markup." },
    { title: "Measure", text: "Review search data and adjust the plan." },
  ],
  audience: [
    "Local businesses that want enquiries from nearby searches",
    "Companies whose website gets few visits from Google",
    "New websites that need the right structure from day one",
    "Brands that want to rely less on paid advertising",
  ],
  deliverables: [
    "SEO audit with prioritised actions",
    "Keyword and page map",
    "Optimised titles, headings and copy",
    "Internal linking and structured data plan",
    "Visibility report in plain English",
  ],
  faqs: [
    {
      question: "Can you guarantee a first-page ranking on Google?",
      answer:
        "No, and nobody can do so honestly. Rankings depend on Google's systems, your competitors and the searcher. What I can commit to is sound technical work, content that matches search intent and clear reporting on what changes.",
    },
    {
      question: "Do I need a new website before starting SEO?",
      answer:
        "Usually not. Most websites can be improved as they are. If the audit shows the current site is seriously limiting your visibility, I will explain why and what your options are.",
    },
  ],
  cta: "Improve My SEO",
  enquiry: ["seo"],
  image: {
    src: "/images/services/seo/search-visibility.svg",
    alt: "Illustration of a search results page with the first result highlighted beside rising visibility bars",
    width: 800,
    height: 600,
  },
  links: [
    { label: "How SEO fits with my other areas of expertise", href: "/#expertise" },
    { label: "What interests me about search", href: "/about#story" },
    { label: "Search data from a local auto accessories shop", href: "/portfolio/auto-accessories-seo" },
  ],
};

export const seoBenefits: Point[] = [
  { title: "Relevant traffic", text: "Visitors arrive because they were looking for something you offer." },
  { title: "Lasting value", text: "Good pages can keep working without a cost for every click." },
  { title: "A better website", text: "Faster, clearer pages help every visitor, whichever channel they came from." },
  { title: "Customer insight", text: "Search data shows what people want, in their own words." },
];

export const geo: ServiceDetail = {
  id: "geo",
  title: "Generative Engine Optimization",
  short: "GEO",
  intro: "People now ask AI for recommendations, comparisons and advice. GEO helps those answers understand and represent your brand correctly.",
  whatItIs:
    "Generative engine optimisation improves how a brand is understood, described and cited by AI-powered search and answer platforms. It makes your facts consistent, your content easy to quote and your expertise clear across your website and the sources these systems draw on.",
  whyItMatters:
    "An AI answer often names only a few sources. If the information about your business is thin, unclear or contradictory, it may be left out or described wrongly. Clear, well-supported information gives these systems something reliable to work with.",
  offers: [
    { title: "AI search visibility", text: "Checking whether and how AI platforms mention you for the questions that matter." },
    { title: "Brand entity optimisation", text: "Making your name, services, people and location consistent wherever they appear." },
    { title: "Content structuring", text: "Clear questions, direct answers and headings that are easy to extract and quote." },
    { title: "Topical authority", text: "Covering your subject in enough depth to be a credible source on it." },
    { title: "Citation opportunities", text: "Finding the publications, directories and pages AI answers tend to reference." },
    { title: "Brand mention monitoring", text: "Watching how you are described over time and flagging errors to correct." },
    { title: "Structured data", text: "Schema that states who you are and what you do without ambiguity." },
    { title: "AI answer discoverability", text: "Keeping important content crawlable and readable by the systems that build answers." },
  ],
  workflow: [
    { title: "Ask", text: "Test real customer questions across AI platforms and record the answers." },
    { title: "Diagnose", text: "Find missing facts, inconsistencies and sources that mention others but not you." },
    { title: "Build", text: "Strengthen your entity, content and structured data, and pursue credible mentions." },
    { title: "Monitor", text: "Repeat the same questions on a schedule and refine what is not working." },
  ],
  audience: [
    "Brands whose customers research with AI before buying",
    "Experts and consultants who want to be cited",
    "Businesses that AI tools describe wrongly or not at all",
    "Companies with solid SEO that are ready for the next step",
  ],
  deliverables: [
    "AI visibility snapshot across agreed questions",
    "Brand entity and consistency checklist",
    "Restructured or new answer-focused content",
    "Structured data recommendations",
    "Citation target list and monitoring notes",
  ],
  faqs: [
    {
      question: "Can you make ChatGPT recommend my business?",
      answer:
        "Nobody can guarantee that. AI answers vary by question, user, platform and time, and the platforms control their own systems. GEO improves the quality and consistency of the information available about you, which gives you a better chance of being represented accurately.",
    },
    {
      question: "How do you measure GEO?",
      answer:
        "By tracking a fixed set of relevant questions and recording whether you are mentioned, how you are described and which sources are cited. Visits from AI platforms can also be reviewed in your analytics where they are identifiable. It is a developing field, so I report trends rather than exact scores.",
    },
  ],
  cta: "Improve My AI Visibility",
  enquiry: ["geo"],
  image: {
    src: "/images/services/geo/ai-answer.svg",
    alt: "Illustration of an AI answer citing a brand, connected to a network of related facts and sources",
    width: 1200,
    height: 500,
  },
  links: [
    { label: "Why I plan for search and AI discovery together", href: "/#why-work-with-me" },
    { label: "My interest in AI-driven discovery", href: "/about#story" },
    { label: "Visits from AI assistants: a local shop example", href: "/portfolio/auto-accessories-seo" },
  ],
};

export const aiPlatforms = ["ChatGPT", "Google AI Overviews", "Gemini", "Perplexity"];

export const metaAds: ServiceDetail = {
  id: "meta-ads",
  title: "Meta Ads",
  short: "Meta Ads",
  intro: "Reach people on Facebook and Instagram before they start searching, with a message made for them.",
  whatItIs:
    "Meta Ads are paid campaigns shown across Facebook, Instagram and Meta's other placements. You choose a goal, such as awareness, messages, leads or sales, and the platform shows your creative to people likely to respond.",
  whyItMatters:
    "Search captures demand that already exists. Social advertising can create it. It introduces your brand to new people, brings back those who showed interest and shows quickly which message connects. Because the creative does so much of the work, strategy and design need to be planned together.",
  offers: [
    { title: "Campaign planning", text: "One clear objective, a sensible budget and a definition of success." },
    { title: "Audience research", text: "Who you want to reach, what they care about and what makes them hesitate." },
    { title: "Creative strategy", text: "The angles, formats and visuals worth testing, and the reason for each." },
    { title: "Campaign setup", text: "Campaigns, ad sets, placements and tracking organised so results are readable." },
    { title: "Ad copy", text: "Short, specific writing that leads with what matters to the reader." },
    { title: "Testing", text: "Comparing one meaningful difference at a time so you learn something usable." },
    { title: "Performance monitoring", text: "Watching cost, reach, frequency and conversions against the goal." },
    { title: "Optimisation", text: "Moving budget towards what works and replacing creative before it tires." },
  ],
  workflow: [
    { title: "Define", text: "Agree the objective, offer, audience and budget." },
    { title: "Create", text: "Write and design a small set of distinct ads." },
    { title: "Launch", text: "Set up tracking, check every detail and go live." },
    { title: "Learn", text: "Let the data build, compare results and improve." },
  ],
  audience: [
    "Shops and product brands with something visual to show",
    "Local services that want messages or bookings",
    "New brands that need to be noticed",
    "Businesses boosting posts without a clear plan",
  ],
  deliverables: [
    "Campaign plan and audience outline",
    "Ad copy and creative variations",
    "Campaign set up in your own ad account",
    "Test plan and performance summary",
  ],
  faqs: [
    {
      question: "How much should I spend on Meta Ads?",
      answer:
        "It depends on your goal, your market and the value of a customer. We agree an amount you are comfortable testing with, and only consider increasing it when the results support that. Advertising spend is paid to Meta and is separate from my fee.",
    },
    {
      question: "Can you design the adverts as well?",
      answer:
        "Yes. I can plan the campaign, write the copy and design the static creative, so the message and the visuals come from the same brief.",
    },
  ],
  cta: "Launch My Meta Campaign",
  enquiry: ["meta-ads"],
  image: {
    src: "/images/services/ads/meta-ads.svg",
    alt: "Illustration of a social media advert on a phone reaching one matched audience group",
    width: 800,
    height: 600,
  },
  links: [
    { label: "How I approach paid advertising", href: "/#expertise" },
    { label: "What advertising can contribute to your brand", href: "/about#expertise" },
    { label: "Social media projects in the portfolio", href: "/portfolio#social-media-marketing" },
  ],
};

export const googleAds: ServiceDetail = {
  id: "google-ads",
  title: "Google Ads",
  short: "Google Ads",
  intro: "Appear when someone is actively looking for what you sell, and know what each enquiry costs you.",
  whatItIs:
    "Google Ads lets you bid to appear for chosen searches. Your position and cost depend on your bid, the quality and relevance of your ad and the page it leads to. With search campaigns you generally pay when someone clicks.",
  whyItMatters:
    "It is one of the quickest ways to be visible for high-intent searches, and you can control the budget, location and timing. It can also waste money quickly if keywords are too broad or conversions are not tracked, which is why structure matters.",
  offers: [
    { title: "Search advertising", text: "Text ads shown to people searching for your product or service." },
    { title: "Keyword targeting", text: "Choosing terms with intent and excluding the ones that waste budget." },
    { title: "Campaign structure", text: "Tidy groups where the keyword, ad and landing page all match." },
    { title: "Ad copy", text: "Headlines and descriptions that answer the search and earn the click." },
    { title: "Conversion tracking", text: "Measuring calls, forms and sales, so decisions rest on outcomes." },
    { title: "Budget optimisation", text: "Shifting spend towards the searches, places and times that perform." },
    { title: "Performance analysis", text: "Regular review of search terms, costs and conversions, in plain language." },
  ],
  workflow: [
    { title: "Research", text: "Study keywords, costs, competitors and landing pages." },
    { title: "Structure", text: "Build focused campaigns with negative keywords in place." },
    { title: "Track", text: "Set up and test conversions before spending." },
    { title: "Refine", text: "Review real searches and improve bids, ads and pages." },
  ],
  audience: [
    "Service businesses that need enquiries soon",
    "Companies launching in a new area",
    "Businesses waiting for SEO to build",
    "Advertisers unsure where their budget is going",
  ],
  deliverables: [
    "Keyword and negative keyword lists",
    "Structured search campaigns in your own account",
    "Ad copy variations",
    "Conversion tracking setup",
    "Performance review with next actions",
  ],
  faqs: [
    {
      question: "Should I choose Google Ads or SEO?",
      answer:
        "Google Ads can bring visibility quickly but stops when the budget stops. SEO takes longer and can last longer. If the budget allows, they work well together: ads show which searches convert, and SEO can then target them.",
    },
    {
      question: "Who owns the Google Ads account?",
      answer:
        "You do. I work inside your account with the access you give me, so the history, data and billing stay with your business.",
    },
  ],
  cta: "Grow With Google Ads",
  enquiry: ["google-ads"],
  image: {
    src: "/images/services/ads/google-ads.svg",
    alt: "Illustration of three rising steps: a search, a matching advert and a completed action on a landing page",
    width: 800,
    height: 600,
  },
  links: [
    { label: "How data informs my decisions", href: "/#why-work-with-me" },
    { label: "My approach: understand, build, improve", href: "/about#approach" },
    { label: "View work in the portfolio", href: "/portfolio" },
  ],
};

export const socialMedia: ServiceDetail = {
  id: "social-media-marketing",
  title: "Social Media Marketing",
  short: "Social Media Marketing",
  intro: "A steady, recognisable presence that gives people a reason to follow, reply and remember you.",
  whatItIs:
    "Social media marketing is the planned use of platforms such as Instagram, Facebook, LinkedIn and TikTok to build familiarity and conversation around a brand. It combines strategy, content, design and community rather than simply posting often.",
  whyItMatters:
    "Many people look at a brand's social profiles before they get in touch. An active, consistent feed supports trust, while a neglected one raises questions. Social media also shows you what your audience cares about.",
  offers: [
    { title: "Social media strategy", text: "Which platforms deserve your time, who you are talking to and why." },
    { title: "Content planning", text: "A few strong themes that keep ideas flowing and relevant." },
    { title: "Creative direction", text: "A look and tone that make your posts recognisable in the feed." },
    { title: "Content calendars", text: "What goes out, where and when, agreed in advance." },
    { title: "Platform-specific optimisation", text: "Formats, captions and lengths suited to each platform." },
    { title: "Engagement strategy", text: "Prompts and reply guidelines that encourage real conversation." },
    { title: "Performance monitoring", text: "Reviewing reach, saves, replies and clicks to shape next month." },
  ],
  workflow: [
    { title: "Review", text: "Look at your profiles, audience and competitors." },
    { title: "Plan", text: "Set themes, formats and a realistic posting rhythm." },
    { title: "Create", text: "Prepare captions and visuals for your approval." },
    { title: "Improve", text: "Study the response and adjust the next calendar." },
  ],
  audience: [
    "Businesses that post irregularly or have run out of ideas",
    "New brands building recognition from zero",
    "Founders and professionals growing a personal brand",
    "Teams that need a plan they can follow themselves",
  ],
  deliverables: [
    "Social media strategy summary",
    "Content themes and calendar",
    "Captions and visual direction",
    "Engagement guidelines",
    "Performance summary",
  ],
  faqs: [
    {
      question: "Which social media platforms should my business use?",
      answer:
        "The ones your customers already use and that you can keep up with. One or two platforms done well are usually better than five done occasionally. The strategy stage helps us choose.",
    },
    {
      question: "How often should a business post?",
      answer:
        "Often enough to stay familiar without lowering the quality. The right number depends on your platform, audience and resources, so I plan a rhythm you can sustain and adjust it from the results.",
    },
  ],
  cta: "Build My Social Presence",
  enquiry: ["social-media-marketing"],
  image: {
    src: "/images/services/social-media-marketing.svg",
    alt: "Illustration of a content calendar filled with planned posts, a like and a reply",
    width: 800,
    height: 600,
  },
  links: [
    { label: "Social media within my wider expertise", href: "/#expertise" },
    { label: "The values behind my work", href: "/about#values" },
    { label: "Social media projects in the portfolio", href: "/portfolio#social-media-marketing" },
  ],
};

export const posterDesign: ServiceDetail = {
  id: "poster-design",
  title: "Poster Design",
  short: "Poster Design",
  intro: "One message, made impossible to miss.",
  whatItIs:
    "Poster design turns a single message into one strong composition, for print or for screen. Hierarchy, type, colour and imagery decide what people notice first, what they read next and what they do after that.",
  whyItMatters:
    "A poster has a moment to earn attention. When everything is emphasised, nothing is read. A focused design makes your offer or event clear at a glance and leaves people with the right impression of your brand.",
  offers: [
    { title: "Promotional posters", text: "Offers, launches and announcements with one clear point." },
    { title: "Social media posters", text: "Sized for feeds and stories, and readable on a phone." },
    { title: "Advertising creatives", text: "Static visuals built to support a paid campaign." },
    { title: "Campaign graphics", text: "A family of visuals that share one idea." },
    { title: "Event posters", text: "Date, place and reason to come, in the right order." },
    { title: "Marketing visuals", text: "Flyers, banners and supporting pieces that match." },
  ],
  workflow: [
    { title: "Brief", text: "Agree the message, audience, format and deadline." },
    { title: "Concept", text: "Explore the idea, layout and visual direction." },
    { title: "Design", text: "Develop the chosen route in full." },
    { title: "Finish", text: "Apply your feedback and prepare the final files." },
  ],
  audience: [
    "Event organisers and venues",
    "Shops and restaurants with an offer to promote",
    "Schools, communities and organisations",
    "Marketing teams that need campaign visuals",
  ],
  deliverables: [
    "Finished poster artwork",
    "Digital versions in the agreed sizes",
    "Print-ready PDF when needed",
    "Revisions as agreed in your quotation",
  ],
  faqs: [
    {
      question: "What do you need from me to design a poster?",
      answer:
        "The exact wording, the size or platform, your logo and brand colours if you have them, any images you want used and your deadline. If the wording is not ready, I can help you shorten and organise it.",
    },
    {
      question: "Can the same poster be used for print and social media?",
      answer:
        "The same design can, but it needs separate files. Print and screens use different sizes, colour settings and resolutions, so tell me every place it will appear and I will plan for them from the start.",
    },
  ],
  cta: "Create My Poster",
  enquiry: ["poster-design"],
  image: {
    src: "/images/services/design/poster-design.svg",
    alt: "Illustration of three bold geometric posters in purple, lime, black and white",
    width: 800,
    height: 600,
  },
  links: [
    { label: "Selected creative work on the homepage", href: "/#work" },
    { label: "How design supports your marketing", href: "/about#expertise" },
    { label: "Poster design projects in the portfolio", href: "/portfolio#poster-design" },
  ],
};

export const logoDesign: ServiceDetail = {
  id: "logo-design",
  title: "Logo Design",
  short: "Logo Design",
  intro: "A simple, distinctive mark that belongs to your brand and works wherever it appears.",
  whatItIs:
    "Logo design is the process of finding the simplest visual form that identifies your brand. It may be a symbol, a wordmark or both, and it is designed with the type, colours and versions it needs to work in real use.",
  whyItMatters:
    "Your logo appears on nearly everything: your website, your profile picture, your invoices and your sign. A considered mark is easier to recognise and gives the rest of your identity a starting point.",
  offers: [
    { title: "Brand discovery", text: "Understanding your business, audience, competitors and personality." },
    { title: "Visual direction", text: "Agreeing the character of the logo before drawing it." },
    { title: "Logo concepts", text: "Original ideas, each presented with the reasoning behind it." },
    { title: "Typography", text: "Lettering chosen or adjusted to suit the mark." },
    { title: "Colour systems", text: "A focused palette that works on light and dark backgrounds." },
    { title: "Brand consistency", text: "Simple rules for spacing, size and correct use." },
    { title: "Logo variations", text: "Horizontal, stacked, icon and single-colour versions." },
  ],
  workflow: [
    { title: "Discover", text: "Talk through the business and where the logo will live." },
    { title: "Direct", text: "Set the visual direction and references." },
    { title: "Draw", text: "Develop concepts and refine the strongest." },
    { title: "Test", text: "Check it tiny, large, in one colour and in context." },
    { title: "Deliver", text: "Export every version with usage notes." },
  ],
  audience: [
    "New businesses that need a first identity",
    "Established brands that have outgrown their logo",
    "Freelancers and personal brands",
    "Products or projects that need their own mark",
  ],
  deliverables: [
    "Final logo in vector format (SVG and PDF)",
    "PNG files with transparent backgrounds",
    "Colour, black and white versions",
    "Icon version for profile pictures",
    "Short usage guide",
  ],
  faqs: [
    {
      question: "How many logo concepts will I see?",
      answer:
        "The number of concepts and revision rounds is agreed in your quotation, so you know what is included before we begin. I prefer a few well-reasoned directions to a long list of quick ones.",
    },
    {
      question: "Can you redesign my existing logo?",
      answer:
        "Yes. We first decide what people already recognise and what is no longer working. Sometimes a careful refinement is enough, and sometimes a new mark is the better choice.",
    },
  ],
  cta: "Build My Brand Identity",
  enquiry: ["logo-design"],
  image: {
    src: "/images/services/design/logo-design.svg",
    alt: "Illustration of a logo on a construction grid with light, purple and dark variations",
    width: 800,
    height: 600,
  },
  links: [
    { label: "Brand identity as an area of expertise", href: "/#expertise" },
    { label: "Think strategically, execute creatively", href: "/about#approach" },
    { label: "Logo design projects in the portfolio", href: "/portfolio#logo-design" },
  ],
};

export const brandIdentity: ServiceDetail = {
  id: "brand-identity",
  title: "Brand Identity and Social Creatives",
  short: "Brand Identity and Social Creatives",
  intro: "A visual system that makes your website, posts and documents look like they came from the same place.",
  whatItIs:
    "Brand identity is the full set of visual choices around your logo: colour, typography, layout, imagery and how they combine. Social creatives put that system to daily use, as templates and posts you can publish again and again.",
  whyItMatters:
    "Recognition comes from repetition. When every post uses different fonts and colours, people have to relearn who you are each time. A clear system builds familiarity and makes new content quicker to produce.",
  offers: [
    { title: "Brand visual systems", text: "How logo, colour, type, shapes and images work together." },
    { title: "Colour palettes", text: "Main and supporting colours, with roles and readable combinations." },
    { title: "Typography", text: "Typefaces and sizes for headings, text and social posts." },
    {
      id: "social-media-creatives",
      title: "Social media templates",
      text: "Editable layouts for posts, stories, quotes and offers, plus finished creatives when you need them.",
    },
    { title: "Visual consistency", text: "Practical guidelines that keep everyone on brand." },
  ],
  workflow: [
    { title: "Collect", text: "Review everything your brand uses today." },
    { title: "Define", text: "Decide what the brand should feel like, and why." },
    { title: "Design", text: "Build the system and try it on real examples." },
    { title: "Equip", text: "Hand over guidelines and templates you can use." },
  ],
  audience: [
    "Brands with a logo but no wider identity",
    "Businesses whose posts all look different",
    "Teams where several people create content",
    "Companies preparing a launch or a rebrand",
  ],
  deliverables: [
    "Brand guidelines document",
    "Colour and typography specification",
    "Social media template set",
    "Finished social creatives, if included in your scope",
    "Organised source and export files",
  ],
  faqs: [
    {
      question: "Is a logo enough, or do I need a full brand identity?",
      answer:
        "A logo can be enough at first, if you only appear in one or two places. A logo is one mark that identifies you. A brand identity is the whole visual system around it, including colours, typography, layouts and rules. The logo is the signature, and the identity is everything that makes the page look like yours.",
    },
    {
      question: "Will I be able to edit the social media templates myself?",
      answer:
        "Yes, that is their purpose. Tell me which design tool you or your team use before we start, so I can confirm the right file format and set the templates up to suit you.",
    },
  ],
  cta: "Discuss My Design Project",
  enquiry: ["brand-identity", "social-media-creatives"],
  image: {
    src: "/images/services/design/brand-identity.svg",
    alt: "Illustration of a brand system with a mark, colour palette, typography and matching social templates",
    width: 800,
    height: 600,
  },
  links: [
    { label: "Why marketing and design belong together", href: "/#why-work-with-me" },
    { label: "RISE as a brand idea in practice", href: "/about#rise" },
    { label: "Brand identity projects in the portfolio", href: "/portfolio#brand-identity" },
  ],
};

/** Page order. Also drives the index in the hero and the structured data. */
export const serviceDetails = [
  seo,
  geo,
  metaAds,
  googleAds,
  socialMedia,
  posterDesign,
  logoDesign,
  brandIdentity,
];

export const workingProcess: Point[] = [
  { title: "Consultation", text: "We talk about your business, your goals, your budget and your deadline. You leave knowing whether I am the right fit." },
  { title: "Research", text: "I study your audience, competitors, current presence and the searches or visuals that shape your market." },
  { title: "Strategy", text: "You receive a clear recommendation: what to do, in what order, and the reason for each part." },
  { title: "Execution", text: "I build, write, design or launch the agreed work, and share progress for your feedback." },
  { title: "Review and optimisation", text: "We look at what happened, keep what works and improve the rest." },
];
