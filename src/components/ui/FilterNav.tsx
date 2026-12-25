import { cn } from "@/lib/cn";

type Filter = { id: string; label: string; count: number };

/** Filter buttons as links, so each filter has its own address, such as /blog#seo. */
export function FilterNav({ label, filters, active }: { label: string; filters: Filter[]; active: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {filters.map(({ id, label: name, count }) => {
          const current = id === active;
          return (
            <li key={id} id={id}>
              <a
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-12 items-center gap-2 rounded-full border px-5 font-bold transition-colors",
                  current ? "border-lime bg-lime text-black" : "border-white/40 hover:border-lime",
                )}
              >
                {name}
                <span className={current ? "text-black/70" : "text-white/70"}>{count}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
