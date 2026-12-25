"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";

const columns = [
  { letter: "A", height: "22%", centre: 1 / 6 },
  { letter: "R", height: "40%", centre: 3 / 6 },
  { letter: "S", height: "58%", centre: 5 / 6 },
];

/** ARS standing on three rising steps. The step nearest the pointer lifts. */
export function HeroBrand() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  // Pointer position across the artwork: 0 is its left edge, 1 its right.
  const pointer = useMotionValue(-2);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !ref.current) return;
      const box = ref.current.getBoundingClientRect();
      const inside = event.clientY >= box.top && event.clientY <= box.bottom;
      pointer.set(inside ? (event.clientX - box.left) / box.width : -2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointer, reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden
      data-cursor="image"
      className="@container flex h-72 items-end gap-[3%] overflow-hidden select-none sm:h-96 lg:h-full lg:min-h-[32rem]"
    >
      {columns.map((column, index) => (
        <Column key={column.letter} {...column} index={index} pointer={pointer} />
      ))}
    </div>
  );
}

type ColumnProps = (typeof columns)[number] & { index: number; pointer: MotionValue<number> };

function Column({ letter, height, centre, index, pointer }: ColumnProps) {
  const lift = useTransform(pointer, (x) => -32 * Math.max(0, 1 - Math.abs(x - centre) * 2.2));
  const y = useSpring(lift, { stiffness: 160, damping: 20 });
  const last = index === columns.length - 1;

  return (
    <div className="h-full flex-1 animate-lift" style={{ animationDelay: `${150 + index * 110}ms` }}>
      <motion.div style={{ y }} className="flex h-full flex-col justify-end">
        <span className="text-center text-[36cqw] leading-[0.8] font-extrabold tracking-tighter">{letter}</span>
        <span
          style={{ height }}
          className={
            last
              ? "mt-[3cqw] block border-t-4 border-lime bg-linear-to-b from-purple to-purple/10"
              : "mt-[3cqw] block border-t-4 border-purple bg-linear-to-b from-purple/70 to-purple/5"
          }
        />
      </motion.div>
    </div>
  );
}
