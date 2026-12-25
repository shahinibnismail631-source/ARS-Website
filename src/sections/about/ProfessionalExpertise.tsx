import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { contributions } from "@/data/about";
import { serviceCategories, serviceHref } from "@/data/services";

const [marketing, design] = serviceCategories;

export function ProfessionalExpertise() {
  return (
    <section id="expertise" className="border-t border-white/15 pt-(--section)">
      <div className="container-site pb-(--section)">
        <Reveal>
          <h2 className="max-w-[16ch] text-title">What I Can Contribute.</h2>
        </Reveal>

        <Reveal className="mt-14 lg:mt-20">
          <h3 className="text-heading">Digital Marketing</h3>
          <p className="mt-3 max-w-[50ch] text-lead text-white/80">Helping the right people discover your brand.</p>
        </Reveal>
        <Stagger className="mt-8 border-b border-white/20">
          {marketing.services.map(({ id, title, icon: Icon }) => (
            <StaggerItem
              key={id}
              className="grid items-center gap-x-8 gap-y-3 border-t border-white/20 py-6 sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_1.6fr]"
            >
              <Icon aria-hidden className="size-9 text-lime" strokeWidth={1.5} />
              <h4 className="text-subheading">
                <Link href={serviceHref(id)} className="transition-colors hover:text-lime">
                  {title}
                </Link>
              </h4>
              <p className="max-w-[60ch] text-white/80 sm:col-start-2 lg:col-start-3">{contributions[id]}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <ArrowLink href={`/services#${marketing.id}`} className="mt-6">
          Explore digital marketing services
        </ArrowLink>
      </div>

      <div className="section-space bg-purple">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <Reveal>
            <h3 className="text-heading">Creative Design</h3>
            <p className="mt-3 max-w-[34ch] text-lead">Making sure they recognise it, understand it and remember it.</p>
            <ArrowLink href="/portfolio" className="mt-4">
              View design work in the portfolio
            </ArrowLink>
          </Reveal>
          <Stagger className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {design.services.map(({ id, title, icon: Icon }) => (
              <StaggerItem key={id}>
                <span className="grid size-16 place-items-center rounded-card bg-black text-lime">
                  <Icon aria-hidden className="size-8" strokeWidth={1.5} />
                </span>
                <h4 className="mt-5 text-subheading">
                  <Link href={serviceHref(id)} className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-lime">
                    {title}
                  </Link>
                </h4>
                <p className="mt-2 max-w-[44ch]">{contributions[id]}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
