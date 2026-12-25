import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import { workerFiles } from "./scripts/worker-files";

/*
 * Cloudflare Workers build only ("npm run build:vinext").
 * "npm run dev" and "npm run build" use next.config.ts and ignore this file.
 */
export default defineConfig({
  plugins: [
    workerFiles(),
    vinext({
      cache: { cdn: staticAssetsAdapter() },
      prerender: { routes: "*" },
      images: { optimizer: imagesOptimizer() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
