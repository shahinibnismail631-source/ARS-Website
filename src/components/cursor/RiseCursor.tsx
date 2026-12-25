"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { site } from "@/data/site";
import { useMediaQuery } from "@/lib/use-media-query";
import { easeRise } from "@/lib/motion";
import { labelStyles, resolveCursorMode, ringStyles, type CursorMode } from "./cursor-modes";

const SUPPORTED =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const ACTIVE_CLASS = "rise-cursor-active";
const morph = { type: "spring", stiffness: 420, damping: 30, mass: 0.6 } as const;

/**
 * RISE, the signature cursor. Touch devices and reduced-motion users never get
 * it and keep their system cursor.
 */
export function RiseCursor() {
  return useMediaQuery(SUPPORTED) ? <ActiveCursor /> : null;
}

function ActiveCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const trailX = useSpring(x, { stiffness: 520, damping: 38, mass: 0.5 });
  const trailY = useSpring(y, { stiffness: 520, damping: 38, mass: 0.5 });

  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    let shown = false;
    let nextId = 0;

    const hide = () => {
      shown = false;
      root.classList.remove(ACTIVE_CLASS);
      setVisible(false);
      setPressed(false);
    };
    const onMove = (event: PointerEvent) => {
      // Hybrid laptops: a finger or pen hands control back to the system.
      if (event.pointerType !== "mouse") return hide();
      x.set(event.clientX);
      y.set(event.clientY);
      if (!shown) {
        shown = true;
        trailX.jump(event.clientX);
        trailY.jump(event.clientY);
        root.classList.add(ACTIVE_CLASS);
        setMode(resolveCursorMode(event.target));
        setVisible(true);
      }
    };
    const onOver = (event: PointerEvent) => setMode(resolveCursorMode(event.target));
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return hide();
      setPressed(true);
      const ripple = { id: nextId++, x: event.clientX, y: event.clientY };
      setRipples((current) => [...current.slice(-3), ripple]);
    };
    const onUp = () => setPressed(false);
    // Scrolling moves the page under a still pointer, so look again at what is there.
    let scrollFrame = 0;
    const onScroll = () => {
      if (!shown || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        setMode(resolveCursorMode(document.elementFromPoint(x.get(), y.get())));
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("dragend", onUp);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", hide);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("dragend", onUp);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(scrollFrame);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", hide);
      root.classList.remove(ACTIVE_CLASS);
    };
  }, [x, y, trailX, trailY]);

  return (
    <div
      aria-hidden="true"
      data-rise-cursor={mode}
      className="pointer-events-none fixed inset-0 z-(--layer-cursor) overflow-hidden select-none"
    >
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            className="absolute size-16 -translate-1/2 rounded-full border border-lime"
            style={{ left: ripple.x, top: ripple.y }}
            initial={{ scale: 0.3, opacity: 0.9 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.5, ease: easeRise }}
            onAnimationComplete={() =>
              setRipples((current) => current.filter(({ id }) => id !== ripple.id))
            }
          />
        ))}
      </AnimatePresence>

      <motion.div
        className="absolute top-0 left-0"
        style={{ x: trailX, y: trailY }}
        animate={{ opacity: visible ? 1 : 0, scale: pressed ? 0.82 : 1 }}
        transition={morph}
      >
        <motion.span
          className="absolute -translate-1/2 border-[1.5px]"
          initial={false}
          animate={ringStyles[mode]}
          transition={morph}
        />
        <motion.span
          className="absolute -translate-1/2 text-[0.625rem] leading-none font-bold tracking-[0.18em]"
          initial={false}
          animate={labelStyles[mode]}
          transition={morph}
        >
          {site.concept}
        </motion.span>
      </motion.div>

      {/* The dot is the true pointer position. The black edge keeps it visible on lime. */}
      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        <motion.span
          className="absolute size-2 -translate-1/2 rounded-full bg-lime ring-2 ring-black"
          initial={false}
          animate={{ scale: !visible || mode === "field" || mode === "image" ? 0 : pressed ? 1.6 : 1 }}
          transition={morph}
        />
      </motion.div>
    </div>
  );
}
