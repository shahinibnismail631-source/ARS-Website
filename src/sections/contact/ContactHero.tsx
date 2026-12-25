import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";

/** Speech bubbles that grow and climb: an idea becomes a conversation, then something that rises. */
function RisingConversation() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative h-64 w-full select-none sm:h-80 lg:h-[30rem] [&>*]:absolute [&>*]:animate-lift"
    >
      <span className="bottom-0 left-0 rounded-2xl rounded-bl-none border-2 border-white/60 px-5 py-3 text-subheading lg:px-6 lg:py-4">
        An idea
      </span>
      <span
        style={{ animationDelay: "120ms" }}
        className="bottom-[27%] left-[14%] rounded-3xl rounded-bl-none bg-purple px-7 py-5 text-heading lg:bottom-[24%] lg:px-9 lg:py-7"
      >
        A plan
      </span>
      <span
        style={{ animationDelay: "240ms" }}
        className="top-0 right-0 flex items-start gap-2 rounded-[2rem] rounded-bl-none bg-lime px-7 pt-6 pb-8 text-title text-black lg:px-10 lg:pt-9 lg:pb-12"
      >
        Rise
        <ArrowUpRight strokeWidth={2.5} className="size-[0.8em]" />
      </span>
    </div>
  );
}

export function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/15">
      <div
        aria-hidden
        className="absolute -top-1/4 -right-1/4 -z-10 h-[130%] w-full animate-drift bg-radial from-purple/45 via-purple/10 via-40% to-transparent to-70% lg:w-3/4"
      />
      <div className="container-site pt-8 pb-14 lg:pb-20">
        <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
        <div className="mt-12 grid gap-12 lg:mt-10 lg:grid-cols-[1.45fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-5 text-sm font-bold tracking-wide text-white/80">LET&apos;S CONNECT</p>
            <h1 className="text-title">
              <span className="block">Have an Idea? </span>
              <span className="block">Let&apos;s Make It Rise.</span>
            </h1>
            <p className="mt-6 max-w-[52ch] text-lead text-white/80">
              Whether you need better search visibility, AI discovery, performance marketing or creative design,
              let&apos;s discuss how we can move your project forward.
            </p>
            <Button href="#enquiry" arrow className="mt-9">
              Start a Project
            </Button>
          </div>
          <RisingConversation />
        </div>
      </div>
    </section>
  );
}
