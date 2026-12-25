"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { riseVariants, staggerVariants, viewportOnce } from "@/lib/motion";

type Props = { children: ReactNode; className?: string };

/** Rises into place the first time it scrolls into view. */
export function Reveal({ children, className }: Props) {
  return (
    <motion.div
      data-reveal
      className={className}
      variants={riseVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}

/** Wrap several StaggerItems to bring them in one after another. */
export function Stagger({ children, className }: Props) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: Props) {
  return (
    <motion.div data-reveal className={className} variants={riseVariants}>
      {children}
    </motion.div>
  );
}
