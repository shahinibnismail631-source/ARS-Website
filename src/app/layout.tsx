import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RiseCursor } from "@/components/cursor/RiseCursor";
import { Analytics } from "@/components/layout/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { site } from "@/data/site";
import { fontClassName } from "@/lib/fonts";
import { siteGraph } from "@/lib/schema";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.owner}`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.owner, url: `${site.url}/about` }],
  // Set in .env.local or in the host's settings. Empty values add nothing to the page.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={fontClassName}>
      <body suppressHydrationWarning>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-(--layer-skip) -translate-y-24 rounded-full bg-lime px-5 py-3 font-bold text-black focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <div id="site-content">
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <ScrollToTop />
          </div>
          <RiseCursor />
          <Analytics />
        </MotionProvider>
        <JsonLd data={siteGraph} />
      </body>
    </html>
  );
}
