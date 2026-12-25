import { site } from "./site";

export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "Who is behind ARS Digital?",
    answer:
      "Abdul Rahman Shahin is an independent strategic digital marketer, SEO and GEO specialist and graphic designer. ARS Digital is the name he works under. He plans how a brand gets found online and designs how it looks when people arrive.",
  },
  {
    question: "What can ARS Digital help my business with?",
    answer:
      "There are two sides to the work. Digital marketing covers SEO, GEO, Meta Ads, Google Ads and social media marketing. Graphic design covers posters, logos, brand identity and social media creatives. You can choose a single service or combine several.",
  },
  {
    question: "Do I need SEO, GEO or both?",
    answer:
      "Most brands benefit from both. SEO, or search engine optimisation, helps your pages rank in search results such as Google. GEO, or generative engine optimisation, helps AI tools such as ChatGPT and Gemini understand your brand and mention or cite it in their answers. They share the same base of clear, trustworthy content, so start with sound SEO and then check how AI tools describe you.",
  },
  {
    question: "Can I hire you for digital marketing and graphic design?",
    answer:
      "Yes. You can hire me for either one or for both. Combining them means one person looks after the strategy and the visuals, which keeps your message consistent and saves you briefing two separate suppliers.",
  },
  {
    question: "Do you offer customised strategies?",
    answer:
      "Yes. Each strategy is shaped around your business, audience, goals and budget. A local business that needs enquiries and a new brand that needs recognition should not be following the same plan.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO usually takes months rather than weeks, and the timing depends on your website, your competition and how much needs to change. Nobody can honestly guarantee a specific ranking. If you need visibility sooner, paid advertising can run alongside SEO while it builds.",
  },
  {
    question: "What should I prepare before we talk?",
    answer:
      "Your website or social media links, any existing logo or brand files, and a sentence or two on what you want to achieve. If you have none of these yet, that is fine. We can start from the idea.",
  },
  {
    question: "How can I contact ARS Digital?",
    answer: `Email ${site.email} or use the contact page on this website. Include a few details about your project so the first reply can be a useful one.`,
  },
];

export const aboutFaqs: Faq[] = [
  {
    question: "Who is Abdul Rahman Shahin?",
    answer:
      "I am a strategic digital marketer, SEO and GEO specialist and graphic designer. I work independently under the name ARS Digital, helping brands get found through search, AI tools and advertising, and designing the visuals people see when they arrive.",
  },
  {
    question: "What is ARS Digital?",
    answer:
      "ARS Digital is my personal brand and the name I offer my services under. ARS comes from my initials. It brings digital marketing and graphic design together in one place, built around a single idea: RISE.",
  },
  {
    question: "What makes your approach different?",
    answer:
      "I plan the marketing and the design together. The same person who studies the audience and chooses the channel also shapes the visuals, so the message does not change between the plan and the finished piece. I also treat AI discovery as part of search from the start, not as an extra.",
  },
  {
    question: "Which digital marketing services do you provide?",
    answer:
      "Search engine optimisation (SEO), generative engine optimisation (GEO), Meta Ads for Facebook and Instagram, Google Ads and social media marketing. The Services page explains what each one is for.",
  },
  {
    question: "How can I collaborate with you?",
    answer: `Use the contact page or email ${site.email}. Tell me what you are working on, what you would like to achieve and when you need it. Businesses, agencies and fellow creatives are all welcome to get in touch.`,
  },
  {
    question: "Will I work with you directly?",
    answer:
      "Yes. ARS Digital is my independent practice, so the person you speak to is the person who plans and creates the work. If a project needs a specialist I am not, such as a developer or photographer, I will tell you before we begin.",
  },
  {
    question: "What does RISE mean?",
    answer:
      "RISE is the idea behind my brand: moving something from unnoticed to remembered. You can see it in the climbing steps, the logo and the cursor on this website. In a project, it is a reminder that each step should lift the one after it.",
  },
  {
    question: "Why do you combine marketing with design?",
    answer:
      "People judge a message and its appearance at the same moment. A good campaign can fail behind an unclear visual, and a beautiful design achieves little if nobody sees it. Planning both together keeps the promise, the picture and the next step consistent.",
  },
];

/** General questions on /services. Questions about one service are in service-details.ts. */
export const servicesFaqs: Faq[] = [
  {
    question: "What services does ARS Digital offer?",
    answer:
      "ARS Digital offers digital marketing and graphic design. The marketing services are search engine optimisation (SEO), generative engine optimisation (GEO), Meta Ads, Google Ads and social media marketing. The design services are poster design, logo design, brand identity and social media creatives. All of them are delivered by Abdul Rahman Shahin.",
  },
  {
    question: "What is SEO?",
    answer:
      "SEO stands for search engine optimisation. It improves a website's technical health, content and reputation so that search engines such as Google can understand it and show it for relevant searches. The aim is not simply more traffic, but visits from people looking for what you offer.",
  },
  {
    question: "What is GEO?",
    answer:
      "GEO stands for generative engine optimisation. It helps AI-powered platforms such as ChatGPT, Google AI Overviews, Gemini and Perplexity understand your brand and represent it accurately. The work includes clear content, consistent brand facts, structured data and credible mentions on other websites.",
  },
  {
    question: "How does GEO differ from SEO?",
    answer:
      "SEO focuses on earning a place in search results that people click. GEO focuses on being understood, mentioned or cited inside an answer that an AI system writes. SEO is measured through rankings, impressions and clicks. GEO is measured through mentions, citations and how accurately your brand is described.",
  },
  {
    question: "Can SEO and GEO work together?",
    answer:
      "Yes, and they usually should. Both depend on a crawlable website, useful content, clear structure and a trustworthy reputation. Several AI search tools also draw on web pages when they build an answer, so solid SEO supports GEO. Planning them together avoids doing the same work twice.",
  },
  {
    question: "Do you provide Meta Ads management?",
    answer:
      "Yes. I plan, set up, monitor and optimise campaigns on Facebook and Instagram, including audience research, ad copy, creative strategy and testing. The campaigns run in your own ad account, and your advertising budget is paid directly to Meta.",
  },
  {
    question: "Do you manage Google Ads campaigns?",
    answer:
      "Yes. I manage Google Search campaigns, from keyword research and campaign structure to ad copy, conversion tracking and budget optimisation. I can start a new account or review an existing one to find where money is being spent without a return.",
  },
  {
    question: "Do you offer social media management?",
    answer:
      "Yes. Social media support can include strategy, content planning, a content calendar, captions, post design and performance monitoring. Tell me whether you want ongoing management or a plan your own team can follow, and I will shape the scope around that.",
  },
  {
    question: "Can I order only a poster design?",
    answer:
      "Yes. You can order a single poster without any marketing or branding work. Send the wording, the size or platform, your logo if you have one and your deadline, and I will reply with the next steps.",
  },
  {
    question: "Do you create custom logos?",
    answer:
      "Yes. Every logo starts with your business, audience and competitors, and is drawn for your brand rather than taken from a template. You receive the versions you need for web, print and social media, with short notes on how to use them.",
  },
  {
    question: "Which services work well together?",
    answer:
      "Common combinations are SEO with GEO, Meta Ads with ad creatives, and logo design with brand identity. Combining services keeps the message, the visuals and the timing aligned. If you are not sure what you need first, describe your goal and I will suggest a sensible starting point.",
  },
  {
    question: "What affects the price of a service?",
    answer:
      "The scope, the amount of work, the deadline and whether it is a single project or ongoing support. A website with many pages needs more SEO work than a small one, and a full identity takes more than a logo. Advertising budgets are separate and paid to the platform. You receive a quotation that says what is included before work begins.",
  },
];

export const portfolioFaqs: Faq[] = [
  {
    question: "What types of projects are included?",
    answer:
      "The portfolio includes brand identities, logos, posters, social media designs and search work. Some were made for businesses, events or academies, and others show how an identity could look in use. Each project page explains what was made.",
  },
  {
    question: "Can I see your SEO and GEO work?",
    answer:
      "Yes. Choose the SEO or GEO filter to open a six-month search report for a local shop. It shows impressions, clicks, traffic sources and visits from AI assistants. The figures come from Google Search Console and Google Analytics, and the shop is not named because the data belongs to it.",
  },
  {
    question: "Do you showcase graphic design projects?",
    answer:
      "Yes. Use the Poster Design, Logo Design, Brand Identity and Social Media Marketing filters to see design work. The project pages show the full artwork rather than a crop, along with the objective, the main colours and the ideas behind it.",
  },
  {
    question: "Can I request a similar design?",
    answer:
      "Yes. Open a project you like and choose Start Your Project. The contact form will already have the matching services ticked. I will use the project as a guide to the style you enjoy, then create something original for your brand instead of copying it.",
  },
  {
    question: "Can I hire you for a complete marketing project?",
    answer:
      "Yes. A complete project can bring together strategy, SEO, GEO, advertising, social media and the designs they need. We agree the goals, scope and order of work first, so you know what is included before anything begins.",
  },
  {
    question: "Can design work be adapted for different countries or languages?",
    answer:
      "Yes, when it is planned from the start. Languages differ in length and reading direction, and colours and images can carry different meanings. Tell me where the work will appear, and please supply or approve the translated wording.",
  },
  {
    question: "Can I request a custom project?",
    answer:
      "Yes. Your idea does not have to match a category on this page. Describe what you need, where it will be used and when you need it. If part of it falls outside what I do, I will say so before you commit.",
  },
  {
    question: "Which files will I receive when a project is finished?",
    answer:
      "That depends on the project and is listed in your quotation. A logo usually comes in vector, PNG and single-colour versions. A poster comes in the agreed sizes, with a print-ready PDF when you need one. Tell me where you will use the work so nothing is missing.",
  },
];

export const blogFaqs: Faq[] = [
  {
    question: "What topics does ARS Digital cover?",
    answer:
      "The blog covers SEO, GEO, AI search, digital marketing, Meta Ads, Google Ads, social media marketing, graphic design, branding and industry insights. The articles stay close to the work I do, so each subject connects to a real service or project.",
  },
  {
    question: "How often will new articles be published?",
    answer:
      "There is no fixed schedule. I publish when an article is useful, checked and ready, rather than filling a calendar. Each article shows its publication date, and an updated date when something important changes.",
  },
  {
    question: "Can I find practical SEO guides here?",
    answer:
      "Yes. The SEO category is for guides you can act on, with steps, examples and links to official documentation. The internal linking guide includes a 30-minute audit you can do without special software.",
  },
  {
    question: "Does the blog cover GEO and AI search?",
    answer:
      "Yes. GEO and AI Search each have their own category. The articles explain how AI answers are put together, how this connects to SEO and what brands can do. They also say clearly what nobody can guarantee.",
  },
  {
    question: "Can I request a specific topic?",
    answer: `Yes. Send your question through the contact page or email ${site.email}. Tell me why you are asking, because the situation behind a question often makes the most useful article.`,
  },
  {
    question: "Can I share blog articles?",
    answer:
      "Yes. Every article has buttons for LinkedIn, WhatsApp, Facebook and X, and a button that copies the link. You are welcome to quote a short passage if you name ARS Digital and link to the original article.",
  },
  {
    question: "Who writes the articles?",
    answer:
      "Abdul Rahman Shahin, the digital marketer and graphic designer behind ARS Digital, is the author. Facts taken from elsewhere link to their source. You can learn more on the About page.",
  },
  {
    question: "How can I stay updated?",
    answer:
      "Add shahinismail.com/blog/rss.xml to any RSS reader and new articles will appear there. You can also bookmark the blog page, where the latest articles come first.",
  },
];

export const contactFaqs: Faq[] = [
  {
    question: "How do I start working with ARS Digital?",
    answer:
      "Send the enquiry form on this page. Choose the service you need and describe your project in your own words. I will reply by email with any questions, and then we can agree on the scope, timeline and cost. Work starts only after you have approved the plan.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Choose your service in the form and explain what you would like delivered. For design, mention the number of pieces, their sizes and where they will be used. For marketing, include your website, target location and main goal. If anything is unclear, I will ask before giving you a price.",
  },
  {
    question: "What information should I provide?",
    answer:
      "Tell me what your business does, who you want to reach, what you need and when you need it. Links to your website, social pages or designs you like are helpful too. You do not need a formal brief, and please do not send passwords through the form.",
  },
  {
    question: "Can I request multiple services?",
    answer:
      "Yes. You can select more than one service in the form. Some work well together, such as a brand identity followed by social media posts, or SEO alongside GEO. If you are not sure what should come first, say so and I will suggest an order.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes, enquiries from any country are welcome. Marketing and design projects can be discussed, reviewed and delivered online. Mention your country, time zone and preferred currency so that we can plan calls, deadlines and payment clearly from the start.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on the work. A single poster is much shorter than a complete brand identity, while SEO and GEO are ongoing and need time before results can be judged. Your timeline will be agreed before work begins. If you have a fixed date, include it in your enquiry.",
  },
  {
    question: "Can I discuss my project before committing?",
    answer:
      "Yes. Sending an enquiry does not commit you to anything. We can talk about your goals, the options and whether I am the right person for the job. You can then decide after seeing a clear scope and quotation.",
  },
  {
    question: "How will I receive a response?",
    answer: `I will reply to the email address you enter in the form, so check it before sending. My reply will come from ${site.email}. If you cannot find it, look in your spam folder or write to me directly.`,
  },
];
