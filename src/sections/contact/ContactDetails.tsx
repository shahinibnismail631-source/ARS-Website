import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappHref } from "@/data/contact";
import { site } from "@/data/site";
import { socials } from "@/data/socials";

const inactive =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-dashed border-white/35 px-6 text-white/65";

/** Links without an address yet are plain text, so nobody lands on a dead or invented page. */
export function ContactDetails() {
  const whatsapp = whatsappHref();
  const profiles = socials.filter(({ label }) => label === "LinkedIn" || label === "Instagram");

  return (
    <section aria-labelledby="details-title" className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
      <h2 id="details-title" className="text-heading">
        {site.owner}
      </h2>
      <p className="mt-2 text-lead text-white/80">{site.name}</p>
      <p className="mt-6 text-lead font-bold wrap-anywhere">{site.email}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={`mailto:${site.email}`} variant="secondary">
          <Mail aria-hidden className="size-5" />
          Email Me
        </Button>
        <Button href="#enquiry" variant="secondary" arrow>
          Let&apos;s Talk
        </Button>
        {whatsapp ? (
          <Button href={whatsapp} target="_blank" rel="noopener noreferrer" variant="secondary">
            <MessageCircle aria-hidden className="size-5" />
            WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </Button>
        ) : (
          <span className={inactive}>
            <MessageCircle aria-hidden className="size-5" />
            WhatsApp (coming soon)
          </span>
        )}
      </div>
      <h3 className="mt-9 font-bold">Find me online</h3>
      <ul className="mt-3 flex flex-wrap gap-3">
        {profiles.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <Button href={href} target="_blank" rel="noopener noreferrer" variant="secondary" arrow>
                {label}
                <span className="sr-only">(opens in a new tab)</span>
              </Button>
            ) : (
              <span className={inactive}>{label} (coming soon)</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
