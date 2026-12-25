"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { riseTransition } from "@/lib/motion";

/** Applies the visitor's reduced-motion setting to every Motion animation. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={riseTransition}>
      {children}
    </MotionConfig>
  );
}
