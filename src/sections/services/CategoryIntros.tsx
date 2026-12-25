import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { designIntro, marketingIntro } from "@/data/service-details";

export function MarketingIntro() {
  return (
    <section id="digital-marketing" className="section-space container-site">
      <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
        <h2 className="text-display">Digital Marketing</h2>
        <p className="max-w-[56ch] text-lead text-white/80">{marketingIntro.text}</p>
      </Reveal>
      <Stagger className="mt-12 grid gap-x-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
        {marketingIntro.stages.map((stage) => (
          <StaggerItem key={stage.title} className="border-t border-white/25 py-5">
            <h3 className="text-lead font-bold">{stage.title}</h3>
            <p className="mt-1 max-w-[40ch] text-white/75">{stage.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

export function DesignIntro() {
  return (
    <section id="graphic-design" className="section-space bg-purple">
      <Reveal className="container-site">
        <h2 className="text-display">Graphic Design</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-16">
          <p className="max-w-[24ch] text-heading">{designIntro.text}</p>
          <div className="self-end">
            <p className="max-w-[56ch] text-lead">{designIntro.detail}</p>
            <ArrowLink href="/portfolio" className="mt-4">
              See graphic design work in the portfolio
            </ArrowLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
