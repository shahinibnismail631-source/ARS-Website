import Image from "next/image";
import { Media } from "@/components/ui/Media";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

type Props = { project: Project; aspect?: string; sizes?: string; className?: string; priority?: boolean };

const frame = "relative overflow-hidden rounded-card border border-white/15 bg-black";
// Front poster first, then pairs behind it: left, right, far left, far right.
const fan = [
  "z-30 [--r:0deg] [--x:0%] h-[80%] @4xl:h-[84%]",
  "z-20 [--r:-5deg] [--x:-46%] h-[70%] @4xl:h-[74%] @4xl:[--x:-68%]",
  "z-20 [--r:5deg] [--x:46%] h-[70%] @4xl:h-[74%] @4xl:[--x:68%]",
  "z-10 [--r:-9deg] [--x:-138%] h-[64%] @max-4xl:hidden",
  "z-10 [--r:9deg] [--x:138%] h-[64%] @max-4xl:hidden",
];
/** A project's cover: a fan of posters, a photo, or its traffic sources for search work. */
export function ProjectCover({ project, aspect = "aspect-[4/3]", sizes, className, priority }: Props) {
  const { cover, coverSet, coverAlt, coverShape, report } = project;

  if (coverSet) {
    return (
      <div data-cursor="image" className={cn(frame, "@container", aspect, className)}>
        <div
          aria-hidden
          className="absolute inset-0 bg-radial-[ellipse_at_bottom] from-purple via-purple/45 via-50% to-purple/10"
        />
        {coverSet.slice(0, fan.length).map((src, index) => (
          <div
            key={src}
            className={cn(
              "absolute top-1/2 left-1/2 aspect-[4/5] overflow-hidden rounded-card shadow-[0_1.5rem_3rem_rgb(0_0_0/0.55)]",
              "transform-[translate(calc(-50%+var(--x)*var(--spread)),-50%)_rotate(var(--r))] [--spread:1]",
              "transition-transform duration-500 ease-rise group-hover:[--spread:1.1]",
              fan[index],
            )}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 40rem) 30vw, 50vw"
              preload={priority && index === 0}
              className="object-cover"
            />
            {/* Posters behind sit back, so the front one leads. */}
            {index > 0 && <div className={cn("absolute inset-0", index > 2 ? "bg-black/45" : "bg-black/20")} />}
          </div>
        ))}
      </div>
    );
  }
  if (!cover && report) {
    const top = report.channels.slice(0, 5);
    const max = top[0].sessions;
    return (
      <div data-cursor="image" aria-hidden className={cn(frame, "flex flex-col justify-between p-[7%]", aspect, className)}>
        <div>
          <p className="text-title">{report.figures[0].value}</p>
          <p className="text-white/80">{report.figures[0].label}</p>
        </div>
        <div className="space-y-1.5 sm:space-y-2.5">
          {top.map(({ name, sessions, highlight }) => (
            <div key={name} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-sm">
              <span className={cn("truncate", highlight ? "font-bold" : "text-white/75")}>{name}</span>
              <span
                style={{ width: `${(sessions / max) * 100}%` }}
                className={cn("h-3 rounded-r-sm", highlight ? "bg-lime" : "bg-purple")}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <Media
      src={cover}
      alt={coverAlt ?? ""}
      aspect={aspect}
      sizes={sizes}
      priority={priority}
      fit={coverShape === "poster" ? "contain" : "cover"}
      className={cn(coverShape === "poster" && "bg-linear-to-t from-purple/60 to-white/10", className)}
    />
  );
}
