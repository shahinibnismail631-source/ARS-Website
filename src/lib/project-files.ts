import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/*
 * The only place where the website reads its own folders. A Cloudflare Worker has no project
 * folder, so vite.config.ts swaps this file for one that already contains the articles.
 * Keep the two exports the same in both places. Server components only.
 */

/** Every Markdown file in content/blog, except the README. */
export function readArticles(): { file: string; source: string }[] {
  const folder = join(process.cwd(), "content", "blog");
  return readdirSync(folder)
    .filter((file) => file.endsWith(".md") && file !== "README.md")
    .map((file) => ({ file, source: readFileSync(join(folder, file), "utf8") }));
}

/** Whether a file exists in the public folder. The path starts with a slash. */
export const hasPublicFile = (path: string) => existsSync(join(process.cwd(), "public", path));
