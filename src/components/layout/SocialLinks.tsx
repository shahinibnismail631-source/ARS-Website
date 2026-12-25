import { ArrowUpRight } from "lucide-react";
import { socials } from "@/data/socials";

/** Profiles without a URL render as muted text, so there are never dead links. */
export function SocialLinks() {
  return (
    <ul className="space-y-1">
      {socials.map(({ label, href }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1.5 text-white/75 transition-colors hover:text-lime"
            >
              {label}
              <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <span className="inline-block py-1.5 text-white/55">{label} (coming soon)</span>
          )}
        </li>
      ))}
    </ul>
  );
}
