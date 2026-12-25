import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { aboutFaqs } from "@/data/faqs";

export function AboutFaq() {
  return (
    <section className="border-t border-white/15 pt-(--section)">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="self-start">
          <h2 className="text-title">Good to Know.</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-white/80">
            Straight answers about me, ARS Digital and working together.
          </p>
          <ArrowLink href="/contact" className="mt-4">
            Ask me something else
          </ArrowLink>
        </Reveal>
        <FaqAccordion items={aboutFaqs} />
      </div>
    </section>
  );
}
