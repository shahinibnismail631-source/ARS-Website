import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/sections/PageIntro";

export const metadata: Metadata = { title: "Page not found" };

/** Served at /404 and for every unknown URL. */
export default function NotFound() {
  return (
    <PageIntro
      size="hero"
      title="This page is not here."
      lead="Error 404. The address may have changed, or the link may be out of date."
    >
      <Button href="/" arrow>
        Back to home
      </Button>
      <Button href="/services" variant="ghost">
        Services
      </Button>
      <Button href="/portfolio" variant="ghost">
        Portfolio
      </Button>
      <Button href="/blog" variant="ghost">
        Blog
      </Button>
      <Button href="/contact" variant="ghost">
        Contact
      </Button>
    </PageIntro>
  );
}
