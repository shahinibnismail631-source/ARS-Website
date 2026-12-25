import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { reasons } from "@/data/home";

export function WhyWorkWithMe() {
  return (
    <section id="why-work-with-me" className="section-space container-site grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <Reveal className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
        <h2 className="text-title">Why Work With Me.</h2>
        <p className="mt-5 max-w-[40ch] text-lead text-white/80">
          You work directly with the person doing the thinking and the making.
        </p>
        <ArrowLink href="/contact" className="mt-4">
          Tell me about your project
        </ArrowLink>
      </Reveal>
      <div className="border-b border-white/20">
        {reasons.map((reason) => (
          <Reveal key={reason.title} className="border-t border-white/20 py-7 lg:py-9">
            <h3 className="text-heading">{reason.title}</h3>
            <p className="mt-3 max-w-[58ch] text-lead text-white/75">{reason.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
