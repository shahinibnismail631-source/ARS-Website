import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import type { Plugin } from "vite";

/*
 * Used by vite.config.ts when the website is built for Cloudflare Workers. A Worker cannot read
 * the project folder or run the sharp picture library, so three source files are swapped:
 *
 *   src/lib/project-files.ts          the articles and the list of public files are built in
 *   src/app/social/[file]/route.tsx   share pictures become ordinary files
 *   src/app/apple-icon.tsx            the finished icon is built in
 *
 * The pictures come from "next build", which "npm run build:vinext" runs first.
 * The normal website ("npm run dev", "npm run build") does not use this file.
 */
const root = process.cwd();
const built = join(root, ".next", "server", "app");

function readBuilt(path: string) {
  const file = join(built, path);
  if (!existsSync(file)) throw new Error(`${relative(root, file)} is missing. Run "npm run build" first.`);
  return readFileSync(file);
}

function projectFiles() {
  const folder = join(root, "content", "blog");
  const articles = readdirSync(folder)
    .filter((file) => file.endsWith(".md") && file !== "README.md")
    .map((file) => ({ file, source: readFileSync(join(folder, file), "utf8") }));
  const files = readdirSync(join(root, "public"), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => "/" + relative(join(root, "public"), join(entry.parentPath, entry.name)).replaceAll("\\", "/"))
    .filter((path) => !path.startsWith("/fonts/"));
  return `const articles = ${JSON.stringify(articles)};
const files = new Set(${JSON.stringify(files)});
export const readArticles = () => articles;
export const hasPublicFile = (path) => files.has(path);`;
}

// Real pictures are found before this runs, so only wrong addresses arrive here.
const socialRoute = () => `export const GET = () => new Response("Not found", { status: 404 });`;

const appleIcon = () => `export const size = { width: 180, height: 180 };
export const contentType = "image/png";
const picture = Uint8Array.from(atob("${readBuilt("apple-icon.body").toString("base64")}"), (letter) => letter.charCodeAt(0));
export default function AppleIcon() {
  return new Response(picture, { headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=86400" } });
}`;

const swaps: Record<string, () => string> = {
  "/src/lib/project-files.ts": projectFiles,
  "/src/app/social/[file]/route.tsx": socialRoute,
  "/src/app/apple-icon.tsx": appleIcon,
};

export function workerFiles(): Plugin {
  return {
    name: "ars-worker-files",
    enforce: "pre",
    apply: "build",
    load(id) {
      const path = id.split("?")[0].replaceAll("\\", "/");
      const match = Object.keys(swaps).find((end) => path.endsWith(end));
      return match ? { code: swaps[match](), map: null, moduleType: "js" } : undefined;
    },
    generateBundle() {
      if (this.environment.name !== "client") return;
      const pictures = existsSync(join(built, "social")) ? readdirSync(join(built, "social")) : [];
      const names = pictures.filter((name) => name.endsWith(".png.body"));
      if (names.length === 0) throw new Error('No share pictures found in .next. Run "npm run build" first.');
      for (const name of names) {
        this.emitFile({ type: "asset", fileName: `social/${name.slice(0, -5)}`, source: readBuilt(`social/${name}`) });
      }
    },
  };
}
