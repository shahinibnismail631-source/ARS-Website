import type { Transition, Variants } from "motion/react";

/** Shared motion language: everything rises, quickly, and settles softly. */
export const easeRise: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const riseTransition: Transition = { duration: 0.6, ease: easeRise };

export const riseVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: riseTransition },
};

export const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/** Starts just after the top edge enters, so tall groups never leave a blank screen. */
export const viewportOnce = { once: true, amount: "some", margin: "0px 0px -10% 0px" } as const;
