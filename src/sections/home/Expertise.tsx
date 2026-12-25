import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { expertise } from "@/data/home";
import { ExpertiseVisual } from "./ExpertiseVisual";

export function Expertise() {
  return (
    <section id="expertise" className="section-space border-t border-white/15">
      <div className="container-site">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-title">Where I Make an Impact.</h2>
          <p className="max-w-[52ch] text-lead text-white/80">
            Six areas that decide whether a brand gets seen, understood and remembered. I will be writing about all of them on my{" "}
            <Link
              href="/blog"
              className="text-white underline decoration-lime underline-offset-4 transition-colors hover:text-lime"
            >
              blog on marketing, search and design
            </Link>
            .
          </p>
        </Reveal>
        <Stagger className="mt-14 grid gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-2">
          {expertise.map((item) => (
            <StaggerItem key={item.kind} className="group flex flex-col gap-5 sm:flex-row sm:gap-8">
              <ExpertiseVisual kind={item.kind} />
              <div>
                <h3 className="text-subheading">{item.title}</h3>
                <p className="mt-2 max-w-[48ch] text-white/75">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
