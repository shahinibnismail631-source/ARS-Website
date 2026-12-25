import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { serviceDetails, servicesHero } from "@/data/service-details";
import { enquiryHref } from "@/lib/enquiry";

/** The rising steps double as the page index: one step for each service. */
export function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/15">
      <div
        aria-hidden
        className="absolute -top-1/4 -right-1/4 -z-10 h-[120%] w-full animate-drift bg-radial from-purple/40 via-purple/10 via-40% to-transparent to-70% lg:w-3/4"
      />
      <div className="container-site pt-8">
        <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
        <p className="mt-10 text-sm font-bold tracking-wide text-white/80 lg:mt-8">{servicesHero.eyebrow}</p>
        <h1 className="mt-5 text-title">
          {servicesHero.headline.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>
        <div className="mt-7 flex flex-col items-start gap-7 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[56ch] text-lead text-white/80">{servicesHero.description}</p>
          <Button href={enquiryHref()} arrow className="shrink-0">
            {servicesHero.cta}
          </Button>
        </div>

        <nav aria-label="Services on this page" className="mt-14 pb-16 lg:mt-10 lg:pb-0">
          <ul className="grid grid-cols-2 gap-2 lg:h-72 lg:grid-cols-8 lg:items-end">
            {serviceDetails.map(({ id, short }, index) => (
              <li
                key={id}
                style={{ "--step": `${48 + index * 7.4}%`, animationDelay: `${index * 60}ms` } as CSSProperties}
                className="origin-bottom lg:h-(--step) lg:animate-rise"
              >
                <a
                  href={`#${id}`}
                  className="group flex h-full min-h-16 items-start justify-between gap-2 border-t-2 border-purple bg-linear-to-b from-purple/60 to-purple/10 p-3 leading-tight font-bold transition-colors duration-300 hover:border-lime hover:from-purple lg:flex-col lg:p-4"
                >
                  <span className="min-w-0 wrap-break-word">{short}</span>
                  <ArrowDown
                    aria-hidden
                    className="size-5 shrink-0 transition-transform duration-300 ease-rise group-hover:translate-y-1 group-hover:text-lime"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}