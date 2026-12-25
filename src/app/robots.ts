import type { MetadataRoute } from "next";
import { aiSearchCrawlers, aiTrainingCrawlers, allowAiTraining, searchCrawlers } from "@/data/crawlers";
import { site } from "@/data/site";

/** Nothing here is private: pages that should stay out of search carry noindex, which crawlers must be able to read. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: [...searchCrawlers, ...aiSearchCrawlers], allow: "/" },
      { userAgent: aiTrainingCrawlers, ...(allowAiTraining ? { allow: "/" } : { disallow: "/" }) },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
