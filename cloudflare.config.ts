import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    // Must match the Worker's name in the Cloudflare dashboard.
    name: "ars-digital",
    entrypoint: "vinext/server/fetch-handler",
    // Node.js support is on by default from 2026-08-04, so no "nodejs_compat" flag is needed.
    compatibilityDate: "2026-12-25",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      // Resizes pictures for next/image.
      IMAGES: bindings.images(),
    },
  }),
});
