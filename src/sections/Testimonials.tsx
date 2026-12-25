import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { testimonials } from "@/data/testimonials";

/** Hidden until src/data/testimonials.ts holds at least one genuine testimonial. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="section-space border-t border-white/15">
      <div className="container-site">
        <Reveal>
          <h2 className="text-title">What Clients Say.</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-x-12 gap-y-14 lg:grid-cols-2">
          {testimonials.map(({ quote, name, role }) => (
            <StaggerItem key={`${name}-${role}`}>
              <figure className="border-t-4 border-purple pt-6">
                <blockquote className="text-subheading">
                  <p>{quote}</p>
                </blockquote>
                <figcaption className="mt-5">
                  <span className="font-bold">{name}</span>
                  <span className="block text-white/70">{role}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
