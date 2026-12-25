import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/data/home";
import { cn } from "@/lib/cn";

// On wide screens each stage stands one step higher than the last.
const climb = ["lg:pt-48", "lg:pt-32", "lg:pt-16", "lg:pt-0"];

type Props = { id?: string; title?: string; steps?: { number: string; title: string; text: string }[] };

/** Four stages. Defaults to the homepage content. */
export function Process({ id = "process", title = "From Ideas to Impact.", steps = processSteps }: Props) {
  return (
    <section id={id} className="overflow-hidden bg-purple pt-(--section)">
      <div className="container-site">
        <Reveal>
          <h2 className="max-w-[10ch] text-title">{title}</h2>
        </Reveal>
        <ol className="mt-12 grid lg:-mt-10 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.number} className={cn("flex", climb[index])}>
              <Reveal className="w-full border-t-4 border-lime bg-black/25 px-6 pt-6 pb-10 lg:min-h-80 lg:pb-16">
                <p aria-hidden className="text-heading text-lime">
                  {step.number}
                </p>
                <h3 className="mt-4 text-subheading">{step.title}</h3>
                <p className="mt-2 max-w-[48ch]">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
