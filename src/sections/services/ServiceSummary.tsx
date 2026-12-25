import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import type { ServiceDetail } from "@/data/service-details";
import { serviceHref } from "@/data/services";
import { cn } from "@/lib/cn";

/** One service on /services. The full explanation has its own page, so nothing is said twice. */
export function ServiceSummary({ detail, flip }: { detail: ServiceDetail; flip?: boolean }) {
  const { src, alt, width, height } = detail.image;
  return (
    <section
      id={detail.id}
      aria-labelledby={`${detail.id}-title`}
      className="container-site border-t border-white/15 py-14 first-of-type:border-t-0 lg:py-20"
    >
      <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 64rem) 50vw, 100vw"
          className={cn("h-auto w-full rounded-card border border-white/15", flip && "lg:order-last")}
        />
        <div>
          <h3 id={`${detail.id}-title`} className="max-w-[16ch] text-heading">
            {detail.title}
          </h3>
          <p className="mt-5 max-w-[48ch] text-lead text-white/80">{detail.intro}</p>
          <ul aria-label="What is included" className="mt-6 flex flex-wrap gap-2">
            {detail.offers.slice(0, 6).map(({ title }) => (
              <li key={title} className="rounded-full border border-white/30 px-4 py-1.5 text-base">
                {title}
              </li>
            ))}
          </ul>
          <ArrowLink href={serviceHref(detail.id)} className="mt-6">
            {`Explore ${detail.short}`}
          </ArrowLink>
        </div>
      </Reveal>
    </section>
  );
}
