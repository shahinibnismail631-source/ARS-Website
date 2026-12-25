import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { riseMindset } from "@/data/about";
import { cn } from "@/lib/cn";

// Each letter stands one step higher than the last on wide screens.
const climb = ["lg:pt-36", "lg:pt-24", "lg:pt-12", "lg:pt-0"];

export function RiseStatement() {
  return (
    <section id="rise" className="overflow-hidden border-t border-white/15 pt-(--section)">
      <div className="container-site">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-20">
          <h2 className="text-title">RISE Is More Than a Name. It&apos;s a Mindset.</h2>
          <div className="max-w-[56ch] space-y-4 text-lead text-white/80">
            <p>
              RISE is the idea at the centre of ARS Digital. It means continuously learning, improving, creating and
              growing, for the brands I work with and for myself.
            </p>
            <p>
              It is also something you can feel here. The cursor carries its name, and the rising steps run from{" "}
              <Link
                href="/"
                className="text-white underline decoration-lime underline-offset-4 transition-colors hover:text-lime"
              >
                the ARS Digital homepage
              </Link>{" "}
              through every page.
            </p>
          </div>
        </Reveal>
        <ul className="mt-14 grid grid-cols-2 gap-x-3 gap-y-10 lg:mt-16 lg:grid-cols-4 lg:gap-x-5">
          {riseMindset.map((item, index) => (
            <li key={item.letter} className={cn("flex", climb[index])}>
              <Reveal className="flex w-full flex-col">
                <span aria-hidden className="block text-[clamp(6rem,15vw,14rem)] leading-[0.8] font-extrabold">
                  {item.letter}
                </span>
                <div
                  className={cn(
                    "mt-5 grow border-t-4 bg-linear-to-b from-purple to-purple/10 px-4 pt-5 pb-10 sm:px-6 lg:min-h-56",
                    index === riseMindset.length - 1 ? "border-lime" : "border-purple",
                  )}
                >
                  <h3 className="text-subheading">{item.title}</h3>
                  <p className="mt-2 max-w-[30ch]">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
