import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { outcomes } from "@/data/home";
import { cn } from "@/lib/cn";

// Each outcome is set larger than the one before it: the type itself rises.
const sizes = ["text-subheading", "text-heading", "text-title"];

export function Introduction() {
  return (
    <section className="section-space container-site">
      <Reveal className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <h2 className="text-title">Strategy Meets Creativity.</h2>
        <div className="max-w-[60ch] space-y-5 text-lead text-white/80">
          <p>
            Good marketing brings people to your door. Good design makes them want to come in. When the two are planned
            apart, brands end up with traffic that does not convert or beautiful work that nobody sees.
          </p>
          <p>
            I plan them together. Search, AI visibility and campaigns decide where your brand appears. Design decides how
            it feels when it gets there.
          </p>
          <ArrowLink href="/about">More About Me</ArrowLink>
        </div>
      </Reveal>
      <Stagger className="mt-16 lg:mt-24">
        {outcomes.map((outcome, index) => (
          <StaggerItem
            key={outcome.title}
            className="grid items-baseline gap-x-16 gap-y-2 border-t border-white/20 py-6 lg:grid-cols-2"
          >
            <h3 className={cn(sizes[index], index === outcomes.length - 1 && "text-lime")}>{outcome.title}</h3>
            <p className="max-w-[50ch] text-white/80">{outcome.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
