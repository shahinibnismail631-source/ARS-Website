/**
 * Who may read the website. Names checked on 25 December 2026 against each company's own documentation:
 *   Google      https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
 *   OpenAI      https://platform.openai.com/docs/bots
 *   Anthropic   https://support.claude.com/en/articles/8896518
 *   Perplexity  https://docs.perplexity.ai/docs/resources/perplexity-crawlers
 *   Apple       https://support.apple.com/en-us/119829
 *   Common Crawl https://commoncrawl.org/ccbot
 */

/** Ordinary search engines. */
export const searchCrawlers = ["Googlebot", "Bingbot", "Applebot"];

/** Find and open pages so that an AI search tool can answer someone and link to the source. */
export const aiSearchCrawlers = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

/**
 * Collect or control content for training AI models. Blocking them does not remove you from search.
 * Google-Extended is a control name, not a crawler, and it also covers how Gemini uses your pages.
 */
export const aiTrainingCrawlers = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];

/** Change to false to ask AI companies not to use this website for training. Search and AI search stay open. */
export const allowAiTraining = true;
