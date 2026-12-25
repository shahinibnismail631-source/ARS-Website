import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ProjectCover } from "@/components/cards/ProjectCover";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  getProject,
  projectArticles,
  projectCategories,
  projects,
  projectServices,
  relatedProjects,
} from "@/data/projects";
import { serviceHref } from "@/data/services";
import { site } from "@/data/site";
import { enquiryHref } from "@/lib/enquiry";
import { createMetadata } from "@/lib/metadata";
import { absolute, graph, personRef, webPage } from "@/lib/schema";
import { ContactCTA } from "@/sections/ContactCTA";
import { ProjectGroups } from "@/sections/portfolio/ProjectGroups";
import { DesignNotes, ProjectStory } from "@/sections/portfolio/ProjectStory";
import { SearchReportView } from "@/sections/portfolio/SearchReportView";

type Props = { params: Promise<{ slug: string }> };

const textLink =
  "inline-flex min-h-11 items-center font-bold underline decoration-lime underline-offset-4 transition-colors hover:text-lime";

// Unknown slugs return a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return createMetadata({
    title: `${project.title}, ${projectCategories(project)[0].label}`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    noindex: project.isSample,
    image: `/social/project-${project.slug}.png`,
    imageAlt: `${project.title}, a project by ${site.owner}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const path = `/portfolio/${project.slug}`;
  const services = projectServices(project);
  const articles = projectArticles(project);
  // Upright artwork is its own featured image, so it opens the page whole instead of appearing twice.
  const artworkFirst = project.coverShape === "poster" && project.groups;
  const groups = project.groups && <ProjectGroups groups={project.groups} priority={Boolean(artworkFirst)} />;

  return (
    <>
      <JsonLd
        data={graph(
          webPage(
            { path, title: project.title, description: project.summary },
            { mainEntity: { "@id": `${absolute(path)}#work` } },
          ),
          {
            "@type": "CreativeWork",
            "@id": `${absolute(path)}#work`,
            url: absolute(path),
            name: project.title,
            description: project.summary,
            genre: projectCategories(project).map(({ label }) => label),
            creator: personRef,
            ...(project.cover && { image: absolute(project.cover) }),
          },
        )}
      />
      <section className="border-b border-white/15">
        <div className="container-site pt-8 pb-14 lg:pb-20">
          <Breadcrumbs
            items={[
              { label: "Portfolio", href: "/portfolio" },
              { label: project.title, href: `/portfolio/${project.slug}` },
            ]}
          />
          <h1 className="mt-12 max-w-[18ch] text-title lg:mt-16">{project.title}</h1>
          <p className="mt-6 max-w-[52ch] text-lead text-white/80">{project.summary}</p>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-subheading">Overview</h2>
              <p className="mt-3 max-w-[60ch] text-lead text-white/85">{project.overview}</p>
            </div>
            <dl className="space-y-5">
              <div>
                <dt className="text-white/70">Work</dt>
                <dd className="mt-1 font-bold">{project.scope.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-white/70">Category</dt>
                <dd className="flex flex-wrap gap-x-5">
                  {projectCategories(project).map(({ id, label }) => (
                    <Link key={id} href={`/portfolio#${id}`} className={textLink}>
                      {label}
                    </Link>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-white/70">Related services</dt>
                <dd className="flex flex-wrap gap-x-5">
                  {services.map(({ id, title }) => (
                    <Link key={id} href={serviceHref(id)} className={textLink}>
                      {title} service
                    </Link>
                  ))}
                </dd>
              </div>
              {project.websiteUrl && (
                <div>
                  <dt className="text-white/70">Website</dt>
                  <dd>
                    <a href={project.websiteUrl} rel="noopener" className={textLink}>
                      {new URL(project.websiteUrl).hostname}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {artworkFirst
        ? groups
        : project.cover && (
            <div className="container-site pt-(--section)">
              <ProjectCover
                project={project}
                aspect={project.coverSet ? "aspect-[4/3] lg:aspect-[21/9]" : "aspect-video"}
                sizes="100vw"
                priority
              />
            </div>
          )}

      <ProjectStory project={project} />
      {project.report && <SearchReportView report={project.report} />}
      {!artworkFirst && groups}
      <DesignNotes project={project} />

      <section className="container-site pt-(--section)">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <h2 className="text-heading">Related projects</h2>
          <ArrowLink href="/portfolio">View all projects</ArrowLink>
        </div>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2">
          {relatedProjects(project).map((item) => (
            <ProjectCard key={item.slug} project={item} headingLevel="h3" />
          ))}
        </div>
        {articles.length > 0 && (
          <div className="mt-14">
            <h2 className="text-heading">Related articles</h2>
            <div className="mt-4 flex flex-col items-start">
              {articles.map(({ slug, title }) => (
                <ArrowLink key={slug} href={`/blog/${slug}`}>
                  {title}
                </ArrowLink>
              ))}
            </div>
          </div>
        )}
      </section>

      <ContactCTA
        title="Your Project Could Be Next."
        text="Like this direction? Tell me about your brand and I will shape something that belongs to you."
        primaryLabel="Start Your Project"
        href={enquiryHref(project.services)}
        secondary={{ label: "About Me", href: "/about" }}
      />
    </>
  );
}
