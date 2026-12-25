import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { brandIdentity, logoDesign, posterDesign } from "@/data/service-details";
import { cn } from "@/lib/cn";
import { Closing, Explain, Fit, Illustration, OfferGrid, ServiceHead, ServiceSection, Workflow } from "./parts";

const block = "mt-16 lg:mt-24";

// One simple composition for each kind of work.
const posterArt = [
  "from-purple to-purple [&>i]:rounded-full [&>i]:bg-lime",
  "from-black to-purple [&>i]:rotate-45 [&>i]:scale-75 [&>i]:bg-white",
  "from-purple/50 to-black [&>i]:bg-purple",
  "from-black to-black [&>i]:rounded-tl-full [&>i]:bg-lime",
  "from-purple to-purple [&>i]:rounded-full [&>i]:border-[1.25rem] [&>i]:border-white",
  "from-black to-purple [&>i]:rounded-t-full [&>i]:bg-purple",
];

/** What I offer is shown as a wall of posters. */
export function PosterSection() {
  return (
    <ServiceSection detail={posterDesign}>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <ServiceHead detail={posterDesign} />
        <Illustration detail={posterDesign} />
      </div>
      <Explain detail={posterDesign} className={block} />
      <h2 className={cn(block, "text-subheading")}>What I offer</h2>
      <Stagger className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {posterDesign.offers.map((offer, index) => (
          <StaggerItem
            key={offer.title}
            className={cn(
              "relative flex aspect-[4/3] flex-col justify-end overflow-hidden border border-white/20 bg-linear-to-b p-6 lg:aspect-[4/5]",
              posterArt[index % posterArt.length],
            )}
          >
            <i aria-hidden className="absolute top-[10%] right-[10%] aspect-square w-[24%] lg:w-[38%]" />
            <h3 className="relative max-w-[9ch] text-heading">{offer.title}</h3>
            <p className="relative mt-3 max-w-[34ch]">{offer.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
      <Workflow steps={posterDesign.workflow} className={block} />
      <Fit detail={posterDesign} className={block} />
      <Closing detail={posterDesign} className={block} />
    </ServiceSection>
  );
}

/** Drawn on a construction grid, like the mark itself. */
export function LogoSection() {
  return (
    <ServiceSection detail={logoDesign}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ServiceHead detail={logoDesign} />
          <Explain detail={logoDesign} className="mt-12" />
        </div>
        <Illustration detail={logoDesign} className="self-start lg:sticky lg:top-[calc(var(--header-height)+2rem)]" />
      </div>
      <div className={cn(block, "grid gap-8 lg:grid-cols-[1fr_3fr] lg:gap-16")}>
        <h2 className="text-subheading">What I offer</h2>
        <OfferGrid
          detail={logoDesign}
          className="border-r border-b border-purple/60 sm:grid-cols-2"
          itemClassName="border-t border-l border-purple/60 p-6 sm:first:col-span-2"
        />
      </div>
      <Workflow steps={logoDesign.workflow} className={block} />
      <Fit detail={logoDesign} className={block} />
      <Closing detail={logoDesign} className={block} />
    </ServiceSection>
  );
}

const palette = ["bg-purple", "bg-lime", "bg-white", "bg-black"];

/** Each part of the system is shown using the part itself. */
function BrandSample({ index }: { index: number }) {
  if (index === 1) {
    return (
      <div className="flex h-24 overflow-hidden rounded-card border border-white/30">
        {palette.map((colour) => (
          <span key={colour} className={cn("flex-1", colour)} />
        ))}
      </div>
    );
  }
  if (index === 2) return <span className="block text-[6rem] leading-24 font-extrabold tracking-tighter">Aa</span>;
  return (
    <div className="flex h-24 gap-2">
      {[0, 1, 2].map((item) => (
        <span key={item} className="relative w-20 overflow-hidden rounded-card border border-white/30 bg-purple/40">
          <span className={cn("absolute top-3 right-3 size-5 rounded-full", palette[index === 3 ? item : 1])} />
          <span className="absolute inset-x-0 bottom-0 h-1/3 bg-purple" />
        </span>
      ))}
    </div>
  );
}

export function BrandIdentitySection() {
  const [system, ...rest] = brandIdentity.offers;
  return (
    <ServiceSection detail={brandIdentity}>
      <ServiceHead detail={brandIdentity} />
      <Explain detail={brandIdentity} className="mt-12 lg:mt-16" />
      <h2 className={cn(block, "text-subheading")}>What I offer</h2>
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <Illustration detail={brandIdentity} />
        <Reveal>
          <h3 className="text-heading">{system.title}</h3>
          <p className="mt-3 max-w-[40ch] text-lead text-white/80">{system.text}</p>
        </Reveal>
      </div>
      <Stagger className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((offer, index) => (
          <StaggerItem key={offer.title}>
            <div id={offer.id}>
              <div aria-hidden>
                <BrandSample index={index + 1} />
              </div>
              <h3 className="mt-5 text-lead font-bold">{offer.title}</h3>
              <p className="mt-1 max-w-[40ch] text-white/75">{offer.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <Workflow steps={brandIdentity.workflow} className={block} />
      <Fit detail={brandIdentity} className={block} />
      <Closing detail={brandIdentity} className={block} />
    </ServiceSection>
  );
}
