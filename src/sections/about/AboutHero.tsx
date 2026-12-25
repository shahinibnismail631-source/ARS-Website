import Image from "next/image";
import { Logo } from "@/components/layout/Logo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { RiseSteps } from "@/components/ui/RiseSteps";
import { aboutHero } from "@/data/about";
import { contactNav } from "@/data/navigation";
import { site } from "@/data/site";
import { HeroBrand } from "@/sections/home/HeroBrand";

/** The 4:5 portrait slot. Without a photo it shows the interactive ARS steps. */
function Portrait({ src }: { src: string | null }) {
  return (
    <figure className="relative w-full max-w-lg justify-self-center lg:max-w-none lg:justify-self-end">
      {/* With a photo in place, the steps climb up to its left edge. */}
      {src && (
        <div className="absolute inset-x-0 top-0 hidden aspect-[4/5] lg:block">
          <RiseSteps className="absolute right-full bottom-0 h-1/2 w-[16%]" />
        </div>
      )}
      <div
        data-cursor="image"
        className="relative aspect-[4/5] overflow-hidden rounded-card border border-white/15 bg-black"
      >
        {src ? (
          <Image
            src={src}
            alt={`Portrait of ${site.owner}`}
            fill
            preload
            sizes="(min-width: 64rem) 38vw, (min-width: 32rem) 32rem, 100vw"
            className="object-cover"
          />
        ) : (
          <>
            <div className="absolute inset-x-[8%] top-16 bottom-0 flex items-end *:w-full">
              <HeroBrand />
            </div>
            <span className="absolute top-4 left-4 text-sm text-white/70">Portrait to be added</span>
          </>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-6">
        <span className="font-bold">{site.owner}</span>
        <Logo />
      </figcaption>
    </figure>
  );
}

export function AboutHero({ portrait }: { portrait: string | null }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/15">
      <div
        aria-hidden
        className="absolute -top-1/4 -right-1/4 -z-10 h-[120%] w-full animate-drift bg-radial from-purple/40 via-purple/10 via-40% to-transparent to-70% lg:w-3/4"
      />
      <div className="container-site pt-8 pb-16 lg:pb-20">
        <Breadcrumbs items={[{ label: "About Me", href: "/about" }]} />
        <div className="mt-10 grid items-center gap-14 lg:mt-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold tracking-wide text-white/80">{aboutHero.eyebrow}</p>
            <h1 className="mt-5 text-title">{aboutHero.headline}</h1>
            <p className="mt-6 max-w-[52ch] text-lead text-white/80">{aboutHero.introduction}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={contactNav.href} arrow>
                {contactNav.label}
              </Button>
              <Button href="/portfolio" variant="ghost">
                See my work
              </Button>
            </div>
          </div>
          <Portrait src={portrait} />
        </div>
      </div>
    </section>
  );
}
