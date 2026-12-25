import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import type { ProjectGroup, ProjectImage } from "@/data/projects";
import { cn } from "@/lib/cn";

function Artwork({ image, sizes, priority }: { image: ProjectImage; sizes: string; priority?: boolean }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      preload={priority}
      className="h-auto w-full rounded-card border border-white/15"
    />
  );
}

/** Every group shows the whole artwork, never a crop. */
export function ProjectGroups({ groups, priority = false }: { groups: ProjectGroup[]; priority?: boolean }) {
  return groups.map((group, index) => {
    const first = priority && index === 0;
    const heading = (
      <Reveal>
        <h2 className="text-heading">{group.title}</h2>
        {group.text && <p className="mt-4 max-w-[52ch] text-lead text-white/80">{group.text}</p>}
      </Reveal>
    );

    if (group.layout === "board") {
      return (
        <section key={group.title} className="container-site grid gap-8 pt-(--section) lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">{heading}</div>
          {/* Never wider than the file itself, so it stays sharp. */}
          <div style={{ maxWidth: Math.min(group.images[0].width, 940) }}>
            {group.images.map((image) => (
              <Artwork key={image.src} image={image} sizes="(min-width: 64rem) 55vw, 100vw" priority={first} />
            ))}
          </div>
        </section>
      );
    }

    return (
      <section key={group.title} className="container-site pt-(--section)">
        {heading}
        <ul
          className={cn(
            "mt-10 grid",
            group.layout === "carousel" && "grid-cols-2 gap-2 lg:grid-cols-4",
            group.layout === "posters" && "gap-5 sm:grid-cols-2 lg:gap-8",
            group.layout === "posters" && group.images.length > 2 && "lg:grid-cols-3",
            group.layout === "screen" && "gap-6 lg:gap-8",
          )}
        >
          {group.images.map((image) => (
            <li key={image.src}>
              <Artwork
                image={image}
                priority={first}
                sizes={
                  group.layout === "screen"
                    ? "100vw"
                    : group.layout === "carousel"
                      ? "(min-width: 64rem) 23vw, 50vw"
                      : "(min-width: 64rem) 32vw, (min-width: 40rem) 48vw, 100vw"
                }
              />
            </li>
          ))}
        </ul>
      </section>
    );
  });
}
