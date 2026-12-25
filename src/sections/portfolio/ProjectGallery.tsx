"use client";

import type { ReactNode } from "react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FilterNav } from "@/components/ui/FilterNav";
import { serviceHref } from "@/data/services";
import { enquiryHref } from "@/lib/enquiry";
import { useHash } from "@/lib/use-hash";

const ALL = "all-projects";

type Props = {
  filters: { id: string; label: string; count: number }[];
  /** Cards are rendered on the server, so project data stays out of the browser bundle. */
  items: { slug: string; categories: string[]; card: ReactNode }[];
};

/** The filter lives in the address, so /portfolio#poster-design opens on poster design. */
export function ProjectGallery({ filters, items }: Props) {
  const hash = useHash();
  const active = filters.find(({ id }) => id === hash);
  const shown = active ? items.filter(({ categories }) => categories.includes(active.id)) : items;

  return (
    <section aria-label="Projects" className="container-site pt-(--section)">
      <FilterNav
        label="Filter projects"
        filters={[{ id: ALL, label: "All Projects", count: items.length }, ...filters]}
        active={active?.id ?? ALL}
      />
      <p aria-live="polite" className="sr-only">
        {`Showing ${shown.length} ${shown.length === 1 ? "project" : "projects"}${active ? ` in ${active.label}` : ""}`}
      </p>
      {shown.length > 0 ? (
        <ul className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2">
          {shown.map(({ slug, card }) => (
            <li key={slug} className="animate-page-enter">
              {card}
            </li>
          ))}
        </ul>
      ) : (
        active && (
          <div className="mt-10 animate-page-enter rounded-card border border-white/20 p-8 sm:p-12">
            <h2 className="text-heading">{active.label} projects are on their way.</h2>
            <p className="mt-4 max-w-[52ch] text-lead text-white/80">
              Nothing is published in this category yet. You can still see how I approach it, or tell me about your
              campaign.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              <ArrowLink href={serviceHref(active.id)}>How I work on {active.label}</ArrowLink>
              <ArrowLink href={enquiryHref([active.id])}>Ask about {active.label}</ArrowLink>
            </div>
          </div>
        )
      )}
    </section>
  );
}
