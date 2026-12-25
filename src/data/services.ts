import {
  BotMessageSquare,
  Fingerprint,
  Frame,
  Images,
  Megaphone,
  MessagesSquare,
  MousePointerClick,
  PenTool,
  Search,
  type LucideIcon,
} from "lucide-react";

/** `id` is the address of the service page, /services/<id>, so keep it stable once the site is live. */
export type Service = { id: string; title: string; summary: string; icon: LucideIcon };
export type ServiceCategory = { id: string; title: string; summary: string; services: Service[] };

export const serviceCategories: ServiceCategory[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    summary: "Get found by the right people, then give them a clear reason to act.",
    services: [
      {
        id: "seo",
        title: "SEO",
        summary:
          "Be found when customers are already searching. Keyword research, on-page structure and content that answers what people really ask.",
        icon: Search,
      },
      {
        id: "geo",
        title: "GEO",
        summary: "Help AI assistants understand your brand, so it can be part of the answers they give.",
        icon: BotMessageSquare,
      },
      {
        id: "meta-ads",
        title: "Meta Ads",
        summary: "Put your offer in front of the right audience on Facebook and Instagram.",
        icon: Megaphone,
      },
      {
        id: "google-ads",
        title: "Google Ads",
        summary: "Appear at the moment of intent, with budget focused on searches that matter.",
        icon: MousePointerClick,
      },
      {
        id: "social-media-marketing",
        title: "Social Media Marketing",
        summary: "Stay present and consistent, with content planned around your goals.",
        icon: MessagesSquare,
      },
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    summary: "Look like the brand you want to be, everywhere people meet you.",
    services: [
      {
        id: "poster-design",
        title: "Poster Design",
        summary: "Say one thing clearly and make people stop long enough to read it.",
        icon: Frame,
      },
      {
        id: "logo-design",
        title: "Logo Design",
        summary: "A distinctive mark that stays clear on a phone screen or a shopfront.",
        icon: PenTool,
      },
      {
        id: "brand-identity",
        title: "Brand Identity",
        summary: "Colour, type and rules that make everything you publish feel like you.",
        icon: Fingerprint,
      },
      {
        id: "social-media-creatives",
        title: "Social Media Creatives",
        summary: "On-brand posts and ad visuals designed to earn attention in a busy feed.",
        icon: Images,
      },
    ],
  },
];

const allServices = serviceCategories.flatMap((category) => category.services);
const CREATIVES = "social-media-creatives";

/** Social media creatives are explained on the brand identity page, so they have no page of their own. */
export const serviceHref = (id: string) =>
  id === CREATIVES ? `/services/brand-identity#${CREATIVES}` : `/services/${id}`;

/** The eight services with their own page. */
export const servicePages = allServices.filter(({ id }) => id !== CREATIVES);
