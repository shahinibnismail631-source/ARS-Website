"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

let visited = false;

/** The first page shows at once, without a fade, so the main content is not held back. */
function Enter({ children }: { children: ReactNode }) {
  const [animate] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);
  return <div className={animate ? "animate-page-enter" : undefined}>{children}</div>;
}

/**
 * Replays the enter animation on every later route change, including between
 * nested routes. CSS-driven, so content still appears if JavaScript fails.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return <Enter key={usePathname()}>{children}</Enter>;
}
