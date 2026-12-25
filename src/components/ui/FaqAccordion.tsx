"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/cn";

/** One answer open at a time. Closed answers are inert, so Tab skips them. */
export function FaqAccordion({ items }: { items: Faq[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="border-t border-white/20">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <div key={item.question} className="border-b border-white/20">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className={cn(
                  "flex w-full items-center justify-between gap-6 py-6 text-left text-subheading transition-colors",
                  open ? "text-lime" : "hover:text-lime",
                )}
              >
                {item.question}
                <Plus
                  aria-hidden
                  className={cn("size-6 shrink-0 transition-transform duration-300 ease-rise", open && "rotate-45")}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-rise",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[65ch] pb-7 wrap-anywhere text-white/75">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
