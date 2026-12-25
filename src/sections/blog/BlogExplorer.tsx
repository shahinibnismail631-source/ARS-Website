"use client";

import { useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { FilterNav } from "@/components/ui/FilterNav";
import { useHash } from "@/lib/use-hash";

const ALL = "all-articles";
const PAGE_SIZE = 9;

type Props = {
  filters: { id: string; label: string; count: number }[];
  /** Cards are rendered on the server. `text` is what the search looks through. */
  items: { slug: string; categories: string[]; text: string; card: ReactNode; featured: boolean }[];
};

/** Search, categories and the article grid. Every card stays in the HTML, so crawlers find older articles too. */
export function BlogExplorer({ filters, items }: Props) {
  const hash = useHash();
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const active = filters.find(({ id }) => id === hash);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filtering = Boolean(active) || words.length > 0;
  const matches = items.filter(
    ({ categories, text, featured }) =>
      (!active || categories.includes(active.id)) &&
      words.every((word) => text.includes(word)) &&
      // The featured article already leads the page, so it only joins the grid when someone filters.
      (filtering || !featured),
  );

  return (
    <section aria-labelledby="articles-title" className="container-site pt-(--section)">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="articles-title" className="text-title">
          {filtering ? (active?.label ?? "Search results") : "Latest articles"}
        </h2>
        <form role="search" onSubmit={(event) => event.preventDefault()} className="relative w-full lg:max-w-sm">
          <label htmlFor="blog-search" className="mb-2 block font-bold">
            Search articles
          </label>
          <Search aria-hidden className="pointer-events-none absolute bottom-3.5 left-4 size-5 text-white/70" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(PAGE_SIZE);
            }}
            placeholder="Try internal links"
            className="h-12 w-full rounded-card border border-white/40 bg-black pr-4 pl-12 placeholder:text-white/60 focus:border-lime"
          />
        </form>
      </div>
      <div className="mt-8">
        <FilterNav
          label="Article categories"
          filters={[{ id: ALL, label: "All Articles", count: items.length }, ...filters]}
          active={active?.id ?? ALL}
        />
      </div>
      <p aria-live="polite" className={filtering ? "mt-6 text-white/80" : "sr-only"}>
        {`${matches.length} ${matches.length === 1 ? "article" : "articles"}`}
        {active ? ` in ${active.label}` : ""}
        {words.length > 0 ? ` for “${query.trim()}”` : ""}
      </p>
      {matches.length > 0 ? (
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map(({ slug, card }, index) => (
            <li key={slug} hidden={index >= limit} className="animate-page-enter">
              {card}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-card border border-white/20 p-8 sm:p-12">
          <h3 className="text-heading">{words.length > 0 ? "Nothing matches yet." : "No articles here yet."}</h3>
          <p className="mt-4 max-w-[52ch] text-lead text-white/80">
            {words.length > 0
              ? "Try a shorter word or choose All Articles. You can also ask me to write about it."
              : "This category is waiting for its first article. Is there a question you would like answered?"}
          </p>
          <ArrowLink href="/contact#enquiry" className="mt-4">
            Suggest a topic
          </ArrowLink>
        </div>
      )}
      {matches.length > limit && (
        <div className="mt-14 text-center">
          <Button variant="secondary" onClick={() => setLimit(limit + PAGE_SIZE)}>
            Show More Articles
          </Button>
        </div>
      )}
    </section>
  );
}
