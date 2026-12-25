import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { RiseSteps } from "@/components/ui/RiseSteps";
import { cn } from "@/lib/cn";

type Props = {
  /** Short line above the headline. */
  eyebrow?: string;
  title: string;
  lead?: string;
  breadcrumbs?: Crumb[];
  size?: "hero" | "page";
  children?: ReactNode;
};

/** Opening block of every page: breadcrumb, the single h1, lead text and actions. */
export function PageIntro({ eyebrow, title, lead, breadcrumbs, size = "page", children }: Props) {
  const hero = size === "hero";
  return (
    <section className="relative isolate overflow-hidden border-b border-white/15">
      <RiseSteps
        className={cn(
          "absolute right-0 bottom-0 -z-10 w-[60%] opacity-35 lg:w-[36%] lg:opacity-100",
          hero ? "h-[45%] lg:h-[82%]" : "h-[55%] lg:h-[78%]",
        )}
      />
      <div
        className={cn(
          "container-site flex flex-col",
          hero ? "min-h-[calc(100svh-var(--header-height))] justify-center py-20" : "pt-8 pb-16 lg:pb-24",
        )}
      >
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className={cn("lg:max-w-[62%]", breadcrumbs && "mt-14 lg:mt-20")}>
          {eyebrow && <p className="mb-5 text-sm font-bold tracking-wide text-white/80">{eyebrow}</p>}
          <h1 className={hero ? "text-hero" : "text-title"}>{title}</h1>
          {lead && <p className="mt-6 max-w-[46ch] text-lead text-white/80">{lead}</p>}
          {children && <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
