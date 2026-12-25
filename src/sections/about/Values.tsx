import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { values } from "@/data/about";

export function Values() {
  return (
    <section id="values" className="section-space container-site">
      <Reveal>
        <h2 className="text-title">What I Stand For.</h2>
      </Reveal>
      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {values.map((value, index) => (
          <StaggerItem
            key={value.title}
            className="relative isolate flex min-h-64 flex-col overflow-hidden rounded-card border border-white/15 p-7 lg:min-h-80"
          >
            {/* The purple glow rises from the first value to the last. No hard edge, so text stays clear. */}
            <div
              aria-hidden
              style={{ height: `${35 + index * 13}%` }}
              className="absolute inset-x-0 bottom-0 -z-10 bg-linear-to-t from-purple to-transparent"
            />
            <h3 className="text-heading">{value.title}</h3>
            <p className="mt-3 max-w-[38ch] text-lead">{value.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
