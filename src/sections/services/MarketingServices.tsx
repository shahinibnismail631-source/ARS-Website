import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { aiPlatforms, geo, googleAds, metaAds, seo, seoBenefits, socialMedia } from "@/data/service-details";
import { Closing, Explain, Fit, Illustration, OfferGrid, ServiceHead, ServiceSection, Workflow } from "./parts";

const block = "mt-16 lg:mt-24";

/** Split opening, then a ruled index of the ten areas of work. */
export function SeoSection() {
  return (
    <ServiceSection detail={seo}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <ServiceHead detail={seo} />
        <Illustration detail={seo} />
      </div>
      <Explain detail={seo} className={block} />
      <div className={block}>
        <h2 className="text-subheading">What I offer</h2>
        <OfferGrid
          detail={seo}
          className="mt-6 gap-x-16 border-b border-white/20 md:grid-cols-2"
          itemClassName="border-t border-white/20 py-5"
        />
      </div>
      <Reveal className={`${block} rounded-card bg-purple p-6 sm:p-10`}>
        <h2 className="text-subheading">The benefits of SEO</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {seoBenefits.map((benefit) => (
            <li key={benefit.title}>
              <p className="text-lead font-bold">{benefit.title}</p>
              <p className="mt-1">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
      <Workflow steps={seo.workflow} className={block} />
      <Fit detail={seo} className={block} />
      <Closing detail={seo} className={block} />
    </ServiceSection>
  );
}

/** The platforms sit beside the introduction, then a wide illustration and a tight tile grid. */
export function GeoSection() {
  return (
    <ServiceSection detail={geo}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <ServiceHead detail={geo} />
        <Reveal className="self-end">
          <h2 className="text-subheading">Platforms this applies to</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {aiPlatforms.map((name) => (
              <li key={name} className="rounded-full border border-purple bg-purple/20 px-4 py-2 font-bold">
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[46ch] text-white/75">
            Each platform runs its own systems, so recommendations can be influenced but never guaranteed.
          </p>
        </Reveal>
      </div>
      <Illustration detail={geo} sizes="100vw" className="mt-12 lg:mt-16" />
      <Explain detail={geo} className={block} />
      <div className={block}>
        <h2 className="text-subheading">What I offer</h2>
        <OfferGrid
          detail={geo}
          className="mt-6 gap-px overflow-hidden rounded-card border border-white/20 bg-white/20 sm:grid-cols-2 lg:grid-cols-4"
          itemClassName="bg-black p-6"
        />
      </div>
      <Workflow steps={geo.workflow} className={block} />
      <Fit detail={geo} className={block} />
      <Closing detail={geo} className={block} />
    </ServiceSection>
  );
}

/** The illustration stays in view while the detail scrolls past it. */
export function MetaAdsSection() {
  return (
    <ServiceSection detail={metaAds}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="self-start lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
          <Illustration detail={metaAds} />
          <ServiceHead detail={metaAds} className="mt-8" />
        </div>
        <div>
          <Explain detail={metaAds} />
          <h2 className="mt-14 text-subheading">What I offer</h2>
          <OfferGrid
            detail={metaAds}
            className="mt-6 border-b border-white/20"
            itemClassName="grid gap-x-8 border-t border-white/20 py-4 sm:grid-cols-[13rem_1fr]"
          />
        </div>
      </div>
      <Workflow steps={metaAds.workflow} className={block} />
      <Fit detail={metaAds} className={block} />
      <Closing detail={metaAds} className={block} />
    </ServiceSection>
  );
}

/** Set on a purple ground, with the seven areas in two narrow columns beside the illustration. */
export function GoogleAdsSection() {
  return (
    <ServiceSection detail={googleAds} className="bg-purple/20">
      <ServiceHead detail={googleAds} />
      <Explain detail={googleAds} className="mt-12 lg:mt-16" />
      <div className={`${block} grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16`}>
        <Illustration detail={googleAds} className="self-start lg:sticky lg:top-[calc(var(--header-height)+2rem)]" />
        <div>
          <h2 className="text-subheading">What I offer</h2>
          <OfferGrid detail={googleAds} className="mt-6 gap-x-10 gap-y-8 sm:grid-cols-2" />
        </div>
      </div>
      <Workflow steps={googleAds.workflow} className={block} />
      <Fit detail={googleAds} className={block} />
      <Closing detail={googleAds} className={block} />
    </ServiceSection>
  );
}

/** Laid out like a content calendar: seven entries and the illustration fill the board. */
export function SocialMediaSection() {
  return (
    <ServiceSection detail={socialMedia}>
      <ServiceHead detail={socialMedia} />
      <h2 className="mt-12 text-subheading">What I offer</h2>
      <Stagger className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem className="sm:col-span-2 lg:row-span-2">
          <Illustration detail={socialMedia} className="h-full object-cover" />
        </StaggerItem>
        {socialMedia.offers.map((offer, index) => (
          <StaggerItem
            key={offer.title}
            className={`rounded-card border p-5 lg:min-h-52 ${index % 3 === 0 ? "border-purple bg-purple" : "border-white/20"} ${index === 6 ? "sm:max-lg:col-span-2 lg:col-span-2" : ""}`}
          >
            <h3 className="text-lead leading-snug font-bold">{offer.title}</h3>
            <p className="mt-2 max-w-[44ch]">{offer.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
      <Explain detail={socialMedia} className={block} />
      <Workflow steps={socialMedia.workflow} className={block} />
      <Fit detail={socialMedia} className={block} />
      <Closing detail={socialMedia} className={block} />
    </ServiceSection>
  );
}
