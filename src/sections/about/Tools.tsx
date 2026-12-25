import { Reveal } from "@/components/motion/Reveal";
import { tools } from "@/data/tools";

/** Hidden until at least one tool in src/data/tools.ts is confirmed. */
export function Tools() {
  if (tools.length === 0) return null;
  return (
    <section className="section-space border-b border-white/15">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <Reveal>
          <h2 className="text-heading">Tools and Technologies</h2>
          <p className="mt-3 max-w-[36ch] text-lead text-white/80">
            Tools support the thinking. These are the ones I use in my work.
          </p>
        </Reveal>
        <Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {tools.map((tool) => (
              <li key={tool.name} className="border-t border-white/20 py-5">
                <span className="block text-subheading">{tool.name}</span>
                <span className="mt-1 block text-white/75">{tool.use}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
