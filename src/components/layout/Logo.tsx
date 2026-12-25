import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Text wordmark until the final logo arrives. To use a file, save it in
 * public/images/logos and swap the <span>s for a next/image here only.
 */
export function Logo({ className }: { className?: string }) {
  const [first, ...rest] = site.name.split(" ");
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={cn("inline-flex min-h-11 items-center gap-2 text-xl tracking-tight whitespace-nowrap", className)}
    >
      <span aria-hidden className="flex h-5 items-end gap-0.5">
        <span className="h-2 w-1 bg-purple" />
        <span className="h-3.5 w-1 bg-purple" />
        <span className="h-5 w-1 bg-lime" />
      </span>
      <span>
        <span className="font-bold">{first}</span> {rest.join(" ")}
      </span>
    </Link>
  );
}
