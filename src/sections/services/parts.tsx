import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { postsForServices } from "@/data/posts";
import type { Point, ServiceDetail } from "@/data/service-details";
import { serviceHref } from "@/data/services";
import { cn } from "@/lib/cn";
import { enquiryHref } from "@/lib/enquiry";

/*
 * Building blocks shared by the eight service pages. The sections in this
 * folder arrange them differently; type, spacing and behaviour stay the same.
 */
type WithDetail = { detail: ServiceDetail; className?: string };

export function ServiceSection({
  detail,
  className,
  children,
}: {
  detail: ServiceDetail;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={detail.id}
      aria-labelledby={`${detail.id}-title`}
      className={cn("pt-8 pb-(--section)", className)}
    >
      <div className="container-site">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: detail.short, href: serviceHref(detail.id) },
          ]}
        />
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}

export function ServiceHead({ detail, className }: WithDetail) {
  return (
    <div className={className}>
      <h1 id={`${detail.id}-title`} className="max-w-[14ch] text-title">
        {detail.title}
      </h1>
      <p className="mt-5 max-w-[44ch] text-lead text-white/80">{detail.intro}</p>
      <ArrowLink href={enquiryHref(detail.enquiry)} className="mt-4">
        {detail.cta}
      </ArrowLink>
    </div>
  );
}

export function Illustration({ detail, className, sizes = "(min-width: 64rem) 50vw, 100vw" }: WithDetail & { sizes?: string }) {
  const { src, alt, width, height } = detail.image;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading="eager"
      className={cn("h-auto w-full rounded-card border border-white/15", className)}
    />
  );
}

export function Part({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <Reveal className={className}>
      <h2 className="text-subheading">{title}</h2>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

export function Explain({ detail, className }: WithDetail) {
  return (
    <div className={cn("grid gap-10 md:grid-cols-2 lg:gap-16", className)}>
      <Part title="What it is">
        <p className="max-w-[60ch] text-white/80">{detail.whatItIs}</p>
      </Part>
      <Part title="Why it matters">
        <p className="max-w-[60ch] text-white/80">{detail.whyItMatters}</p>
      </Part>
    </div>
  );
}

const columns: Record<number, string> = { 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-2 lg:grid-cols-5" };
// Each stage of a workflow fills its bar a little higher than the last.
const levels = ["h-1/5", "h-2/5", "h-3/5", "h-4/5", "h-full"];

export function Workflow({ steps, className }: { steps: Point[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-subheading">My workflow</h2>
      <ol className={cn("mt-6 grid gap-x-6 gap-y-8", columns[steps.length])}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal className="flex gap-4">
              <span aria-hidden className="flex w-1.5 shrink-0 items-end rounded-full bg-white/15">
                <span
                  className={cn("w-full rounded-full bg-lime", levels[index + levels.length - steps.length])}
                />
              </span>
              <span>
                <span className="block text-lead font-bold">{step.title}</span>
                <span className="mt-1 block text-white/75">{step.text}</span>
              </span>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-lime" />
          <span className="text-white/85">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Fit({ detail, className }: WithDetail) {
  return (
    <div className={cn("grid gap-10 md:grid-cols-2 lg:gap-16", className)}>
      <Part title="Who needs this">
        <CheckList items={detail.audience} />
      </Part>
      <Part title="What you receive">
        <CheckList items={detail.deliverables} />
      </Part>
    </div>
  );
}

/** FAQ, call to action and related pages. Ends every service. */
export function Closing({ detail, className }: WithDetail) {
  const articles = postsForServices(detail.enquiry);
  const links = [
    ...detail.links,
    ...(articles.length
      ? articles.slice(0, 2).map((post) => ({ label: `Article: ${post.title}`, href: `/blog/${post.slug}` }))
      : [{ label: `${detail.short} articles on the blog (coming soon)`, href: "/blog" }]),
  ];
  return (
    <div className={cn("grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16", className)}>
      <div>
        <h2 className="mb-5 text-subheading">Common questions</h2>
        <FaqAccordion items={detail.faqs} />
      </div>
      <div className="lg:pt-1">
        <Button href={enquiryHref(detail.enquiry)} arrow className="max-sm:whitespace-normal">
          {detail.cta}
        </Button>
        <p className="mt-8 font-bold">Related pages</p>
        <ul className="mt-2">
          {links.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="inline-flex min-h-11 items-center text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A plain grid of what is offered, for sections without a layout of their own. */
export function OfferGrid({ detail, className, itemClassName }: WithDetail & { itemClassName?: string }) {
  return (
    <Stagger className={cn("grid", className)}>
      {detail.offers.map((offer) => (
        <StaggerItem key={offer.title} className={itemClassName}>
          <h3 className="text-lead font-bold">{offer.title}</h3>
          <p className="mt-1 max-w-[52ch] text-white/75">{offer.text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
