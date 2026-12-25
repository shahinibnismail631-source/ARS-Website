import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section id="work" className="section-space border-t border-white/15">
      <div className="container-site">
        <Reveal className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-[14ch] text-title">Selected Work. Real Creativity.</h2>
          <ArrowLink href="/portfolio">View All Projects</ArrowLink>
        </Reveal>
        <Stagger className="mt-12 grid gap-x-8 gap-y-14 lg:mt-16 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <StaggerItem key={project.slug} className={index === 0 ? "lg:col-span-2" : undefined}>
              <ProjectCard
                project={project}
                headingLevel="h3"
                aspect={index === 0 ? "aspect-[4/3] lg:aspect-[21/9]" : undefined}
                sizes={index === 0 ? "100vw" : undefined}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
