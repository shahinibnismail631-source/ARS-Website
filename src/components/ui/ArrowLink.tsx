import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Text link with an arrow, for moving on to a related page. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group/arrow inline-flex min-h-11 items-center gap-2 font-bold text-lime underline decoration-lime/40 underline-offset-8 transition-colors hover:decoration-lime",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-5 transition-transform duration-300 ease-rise group-hover/arrow:translate-x-1"
      />
    </Link>
  );
}
