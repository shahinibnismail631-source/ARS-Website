"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { contactNav, isActivePath, mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { riseVariants, staggerVariants } from "@/lib/motion";

type Props = {
  open: boolean;
  pathname: string;
  onClose: () => void;
  /** Contains the header and the menu; Tab cycles inside it while open. */
  trapRef: RefObject<HTMLElement | null>;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({ open, pathname, onClose, trapRef, toggleRef }: Props) {
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      onClose();
      toggleRef.current?.focus();
      return;
    }
    if (event.key !== "Tab" || !trapRef.current) return;
    const focusable = [...trapRef.current.querySelectorAll<HTMLElement>("a[href], button")].filter(
      (element) => element.getClientRects().length > 0,
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const outside = !trapRef.current.contains(document.activeElement);
    if (event.shiftKey && (document.activeElement === first || outside)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && (document.activeElement === last || outside)) {
      event.preventDefault();
      first?.focus();
    }
  });

  useEffect(() => {
    if (!open) return;
    const content = document.getElementById("site-content");
    const root = document.documentElement;
    const handler = (event: KeyboardEvent) => onKeyDown(event);
    content?.setAttribute("inert", "");
    root.style.overflow = "hidden";
    document.addEventListener("keydown", handler);
    return () => {
      content?.removeAttribute("inert");
      root.style.overflow = "";
      document.removeEventListener("keydown", handler);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-(--layer-menu) overflow-y-auto overscroll-contain bg-black pt-(--header-height) lg:hidden"
        >
          <motion.nav
            aria-label="Mobile"
            variants={staggerVariants}
            initial="hidden"
            animate="visible"
            className="container-site flex min-h-full flex-col justify-between gap-10 py-8"
          >
            <ul>
              {mainNav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <motion.li key={item.href} variants={riseVariants} className="border-b border-white/15">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn("block py-4 text-heading transition-colors hover:text-lime", active && "text-lime")}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <motion.div variants={riseVariants} className="flex flex-col items-start gap-5">
              <Button href={contactNav.href} onClick={onClose} arrow className="w-full">
                {contactNav.label}
              </Button>
              <a href={`mailto:${site.email}`} className="py-2 wrap-anywhere text-white/75 hover:text-lime">
                {site.email}
              </a>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
