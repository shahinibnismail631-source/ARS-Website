import { newsletter } from "@/data/blog";
import { Button } from "@/components/ui/Button";

/** Hidden until a real service is connected in src/data/blog.ts. */
export function Newsletter() {
  if (!newsletter.action) return null;
  return (
    <section aria-labelledby="newsletter-title" className="container-site pt-(--section)">
      <div className="grid gap-8 border-y border-white/25 py-12 lg:grid-cols-2 lg:items-end">
        <div>
          <h2 id="newsletter-title" className="text-heading">
            New articles by email
          </h2>
          <p className="mt-3 max-w-[46ch] text-lead text-white/80">
            Get a message when something new is published. You can unsubscribe at any time.
          </p>
        </div>
        <form action={newsletter.action} method="post" className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="grow font-bold">
            Email address
            <input
              type="email"
              name={newsletter.field}
              autoComplete="email"
              required
              className="mt-2 h-12 w-full rounded-card border border-white/40 bg-black px-4 font-normal focus:border-lime"
            />
          </label>
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </section>
  );
}
