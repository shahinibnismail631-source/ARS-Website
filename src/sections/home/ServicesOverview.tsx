import { ServiceCard } from "@/components/cards/ServiceCard";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { serviceCategories } from "@/data/services";

export function ServicesOverview() {
  return (
    <section id="services" className="section-space border-t border-white/15">
      <div className="container-site">
        <Reveal>
          <h2 className="max-w-[14ch] text-title">What I Bring to the Table.</h2>
        </Reveal>
        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {serviceCategories.map((category) => (
            <div key={category.id} className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
              <div className="self-start lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
                <h3 className="text-heading">{category.title}</h3>
                <p className="mt-3 max-w-[34ch] text-lead text-white/80">{category.summary}</p>
                <ArrowLink href={`/services#${category.id}`} className="mt-4">
                  All {category.title.toLowerCase()} services
                </ArrowLink>
              </div>
              <Stagger className="grid gap-4 sm:grid-cols-2">
                {category.services.map((service, index) => (
                  // With an odd number of cards, the first spans the row so no gap is left.
                  <StaggerItem
                    key={service.id}
                    className={category.services.length % 2 === 1 && index === 0 ? "sm:col-span-2" : undefined}
                  >
                    <ServiceCard service={service} />
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
