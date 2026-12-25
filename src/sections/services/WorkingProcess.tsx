import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { workingProcess } from "@/data/service-details";
import { enquiryHref } from "@/lib/enquiry";

export function WorkingProcess() {
  return (
    <section id="working-process" className="section-space bg-purple">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="self-start lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <h2 className="text-title">My Working Process</h2>
          <p className="mt-5 max-w-[38ch] text-lead">
            The same five stages for a single poster or a full campaign, scaled to the size of the job.
          </p>
          <Button href={enquiryHref()} arrow className="mt-7">
            Book a Consultation
          </Button>
        </Reveal>
        <ol className="border-b border-white/40">
          {workingProcess.map((step, index) => (
            <li key={step.title} className="border-t border-white/40 py-7 lg:py-9">
              <Reveal className="grid gap-x-8 gap-y-2 sm:grid-cols-[5rem_1fr]">
                <span aria-hidden className="text-heading text-lime tabular-nums">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-heading">{step.title}</h3>
                  <p className="mt-3 max-w-[56ch] text-lead">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
