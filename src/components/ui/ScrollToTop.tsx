"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { cn } from "@/lib/cn";

export function ScrollToTop() {
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => setVisible(value > 500));

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      inert={!visible}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        // The button is about to hide, so keep keyboard focus somewhere useful.
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={cn(
        "fixed right-5 bottom-5 z-30 grid size-12 place-items-center rounded-full border border-white/30 bg-black text-white",
        "transition duration-300 ease-rise hover:border-lime hover:text-lime",
        visible ? "opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <ArrowUp aria-hidden className="size-5" />
    </button>
  );
}
