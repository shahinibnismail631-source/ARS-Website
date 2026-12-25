import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { Project } from "@/data/projects";

const list = (items: string[], ordered = false) => {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={ordered ? "list-decimal space-y-2 pl-6" : "list-disc space-y-2 pl-6"}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  );
};

/** The written part of a project. A field left out of projects.ts leaves no gap here. */
export function ProjectStory({ project }: { project: Project }) {
  const rows: [string, ReactNode][] = [
    ["Objective", project.objective],
    ["Challenge", project.challenge],
    ["Strategy", project.strategy],
    ["Target keywords", project.targetKeywords?.join(", ")],
    ["Search strategy", project.searchStrategy],
    ["Technical improvements", project.technicalImprovements && list(project.technicalImprovements)],
    ["Content strategy", project.contentStrategy],
    ["Design process", project.designProcess && list(project.designProcess, true)],
    ["Execution", project.execution],
    ["Typography", project.typography],
    ["Outcome", project.outcome],
  ];
  const filled = rows.filter(([, content]) => content);
  if (!filled.length) return null;

  return (
    <section aria-label="About the project" className="container-site pt-(--section)">
      <div className="border-b border-white/20">
        {filled.map(([title, content]) => (
          <Reveal key={title} className="grid gap-x-16 gap-y-2 border-t border-white/20 py-7 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-subheading">{title}</h2>
            <div className="max-w-[60ch] text-lead text-white/85">{content}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Creative direction and colours, for design projects. */
export function DesignNotes({ project: { creativeDirection, palette } }: { project: Project }) {
  return (
    <>
      {creativeDirection && (
        <section className="container-site pt-(--section)">
          <h2 className="text-heading">Creative direction</h2>
          <div className="mt-8 grid gap-x-8 gap-y-6 lg:auto-cols-fr lg:grid-flow-col">
            {creativeDirection.map(({ title, text }) => (
              <Reveal key={title} className="border-t border-white/25 pt-5">
                <h3 className="text-subheading">{title}</h3>
                <p className="mt-2 max-w-[48ch] text-white/80">{text}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}
      {palette && (
        <section className="container-site pt-(--section)">
          <h2 className="text-heading">Colour palette</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none">
            {palette.map(({ name, hex }) => (
              <li key={hex}>
                <span
                  aria-hidden
                  style={{ backgroundColor: hex }}
                  className="block h-24 rounded-card border border-white/25 lg:h-36"
                />
                <span className="mt-3 block font-bold">{name}</span>
                <span className="text-white/70">{hex}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-white/70">Main colours, sampled from the finished artwork.</p>
        </section>
      )}
    </>
  );
}
