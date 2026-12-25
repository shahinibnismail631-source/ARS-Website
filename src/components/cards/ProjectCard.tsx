import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, type Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";

type Props = {
  project: Project;
  /** Match the page's outline: h2 on /portfolio, h3 inside a titled section. */
  headingLevel?: "h2" | "h3";
  aspect?: string;
  sizes?: string;
};

export function ProjectCard({
  project,
  headingLevel: Heading = "h2",
  aspect,
  sizes = "(min-width: 40rem) 48vw, 100vw",
}: Props) {
  return (
    <article className="h-full">
      <Link href={`/portfolio/${project.slug}`} className="group flex h-full flex-col">
        <ProjectCover
          project={{ ...project, coverAlt: "" }}
          aspect={aspect}
          sizes={sizes}
          className="transition-colors duration-300 group-hover:border-purple"
        />
        <p className="mt-5 text-white/70">
          {projectCategories(project)
            .map(({ label }) => label)
            .join(", ")}
        </p>
        <Heading className="mt-1 text-subheading transition-colors group-hover:text-lime">{project.title}</Heading>
        <p className="mt-3 mb-6 max-w-[60ch] text-white/75">{project.summary}</p>
        <span className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-white/40 px-5 font-bold transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-black">
          View Project
          <ArrowUpRight
            aria-hidden
            className="size-5 transition-transform duration-300 ease-rise group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </Link>
    </article>
  );
}
