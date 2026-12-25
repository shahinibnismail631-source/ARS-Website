import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-white underline decoration-lime underline-offset-4 transition-colors hover:text-lime"
    >
      {children}
    </Link>
  );
}

export function Story() {
  return (
    <section id="story" className="section-space container-site grid gap-10 lg:grid-cols-2 lg:gap-20">
      <Reveal className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
        <h2 className="text-title">How It Started. Where I&apos;m Going.</h2>
      </Reveal>
      <div className="max-w-[62ch] space-y-7 text-lead text-white/80">
        <Reveal>
          <p className="text-subheading text-white">
            My work starts with a simple question: why do some brands get noticed while others, just as good, stay
            invisible?
          </p>
        </Reveal>
        <Reveal>
          <p>
            That question is what interests me about digital marketing, and about search engine optimisation most of all.
            I like SEO because it starts with listening. Behind every search is a person with a problem, and good strategy means
            understanding what they need before deciding what to say.
          </p>
        </Reveal>
        <Reveal>
          <p>
            Search is now changing shape. People ask AI assistants for recommendations as naturally as they once typed
            keywords. That is why I focus on Generative Engine Optimisation and AI-driven discovery: how a brand becomes
            clear and credible enough to be part of the answer.
          </p>
        </Reveal>
        <Reveal>
          <p>
            Being found is only half of it. Graphic design is where a strategy becomes something people can see and
            feel, and websites and digital experiences are where the two sides meet. I enjoy working in that space,
            where technical thinking and creative execution depend on each other. You can see how they fit together in{" "}
            <InlineLink href="/services">the services I offer</InlineLink>.
          </p>
        </Reveal>
        <Reveal>
          <p>
            Where am I going? Further into search intelligence, AI discovery and design, building ARS Digital as a place
            where brands get both. I plan to share what I learn along the way{" "}
            <InlineLink href="/blog">on the blog</InlineLink>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
