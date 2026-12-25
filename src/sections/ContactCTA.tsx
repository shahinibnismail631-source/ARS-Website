import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { contactNav, type NavItem } from "@/data/navigation";

type Props = { title?: string; text?: string; primaryLabel?: string; href?: string; secondary?: NavItem };

/** Closing call to action for any page. */
export function ContactCTA({
  title = "Ready to rise?",
  text = "Tell me what you are working on and where you want it to go.",
  primaryLabel = contactNav.label,
  href = contactNav.href,
  secondary,
}: Props) {
  return (
    <section className="section-space container-site">
      <Reveal className="flex flex-col items-start justify-between gap-8 rounded-card bg-linear-to-br from-purple via-purple to-black p-8 sm:p-12 lg:flex-row lg:items-end lg:p-16">
        <div>
          <h2 className="max-w-[14ch] text-title">{title}</h2>
          <p className="mt-4 max-w-[42ch] text-lead">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={href} arrow className="max-sm:whitespace-normal">
            {primaryLabel}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="ghost">
              {secondary.label}
            </Button>
          )}
        </div>
      </Reveal>
    </section>
  );
}
