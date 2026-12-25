import { Button } from "@/components/ui/Button";
import { hero } from "@/data/home";
import { contactNav } from "@/data/navigation";
import { HeroBrand } from "./HeroBrand";

export function HomeHero() {
  const [firstWord, ...restOfLine] = hero.headline[0].split(" ");
  return (
    <section className="relative isolate overflow-hidden border-b border-white/15">
      {/* Slow purple glow behind the artwork. */}
      <div
        aria-hidden
        className="absolute -top-1/4 -right-1/4 -z-10 h-[130%] w-full animate-drift bg-radial from-purple/45 via-purple/10 via-40% to-transparent to-70% lg:w-3/4"
      />
      <div className="container-site grid gap-x-12 gap-y-14 lg:min-h-[calc(100svh-var(--header-height))] lg:grid-cols-[1.25fr_1fr]">
        <div className="self-center pt-12 lg:py-12">
          <p className="text-sm font-bold tracking-wide text-white/80">{hero.eyebrow}</p>
          <h1 className="mt-5 text-display">
            <span className="text-lime">{firstWord}</span> {restOfLine.join(" ")}{" "}
            {hero.headline.slice(1).map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 text-subheading">{hero.supporting}</p>
          <p className="mt-4 max-w-[58ch] text-white/80 lg:text-lg">{hero.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/portfolio" arrow>
              Explore My Work
            </Button>
            <Button href={contactNav.href} variant="secondary">
              {contactNav.label}
            </Button>
          </div>
        </div>
        <HeroBrand />
      </div>
    </section>
  );
}
