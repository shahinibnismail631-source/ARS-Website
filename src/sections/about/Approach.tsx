import { Reveal } from "@/components/motion/Reveal";
import { principles } from "@/data/about";
import { cn } from "@/lib/cn";

// The lime rule grows with each principle.
const rules = ["w-1/3", "w-2/3", "w-full"];

export function Approach() {
  return (
    <section id="approach" className="section-space border-t border-white/15">
      <div className="container-site">
        <Reveal>
          <h2 className="max-w-[16ch] text-title">Think Strategically. Execute Creatively.</h2>
        </Reveal>
        <ol className="mt-14 space-y-12 lg:mt-20 lg:space-y-16">
          {principles.map((principle, index) => (
            <li key={principle.number}>
              <Reveal>
                <div className="h-1 bg-white/15">
                  <div className={cn("h-full bg-lime", rules[index])} />
                </div>
                <div className="mt-6 grid gap-x-16 gap-y-3 lg:grid-cols-2">
                  <h3 className="flex items-baseline gap-5 text-heading">
                    <span aria-hidden className="text-lime tabular-nums">
                      {principle.number}
                    </span>
                    {principle.title}
                  </h3>
                  <p className="max-w-[54ch] text-lead text-white/80">{principle.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
