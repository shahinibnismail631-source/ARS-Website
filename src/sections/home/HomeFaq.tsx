import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { homeFaqs } from "@/data/faqs";

export function HomeFaq() {
  return (
    <section className="border-t border-white/15 pt-(--section)">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="self-start">
          <h2 className="text-title">Questions, Answered.</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-white/80">Something else on your mind? Just ask.</p>
          <ArrowLink href="/contact" className="mt-4">
            Contact ARS Digital
          </ArrowLink>
        </Reveal>
        <FaqAccordion items={homeFaqs} />
      </div>
    </section>
  );
}
