import type { ComponentProps } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Look = { variant?: Variant; arrow?: boolean };
type ButtonProps = Look &
  (({ href: string } & Omit<ComponentProps<typeof Link>, "href">) | ({ href?: undefined } & ComponentProps<"button">));

const variants: Record<Variant, string> = {
  primary: "bg-lime px-6 text-black hover:bg-white",
  secondary: "border border-white/30 px-6 text-white hover:border-purple hover:bg-purple",
  ghost: "text-white underline decoration-white/30 underline-offset-8 hover:decoration-lime",
};

/** The one CTA style. Pass href for a link, leave it out for a real button. */
export function Button({ variant = "primary", arrow = false, className, children, ...props }: ButtonProps) {
  const classes = cn(
    "group/button inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap",
    "transition-[background-color,border-color,text-decoration-color,scale] duration-200 active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-40",
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-5 transition-transform duration-300 ease-rise group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
        />
      )}
    </>
  );

  if (props.href === undefined) {
    return (
      <button type="button" {...props} data-cursor="button" className={classes}>
        {content}
      </button>
    );
  }
  return (
    <Link {...props} data-cursor="button" className={classes}>
      {content}
    </Link>
  );
}
