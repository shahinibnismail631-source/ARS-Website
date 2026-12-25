"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactNav, isActivePath, mainNav } from "@/data/navigation";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media-query";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  // Remember which page the menu was opened on, so navigating always closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname && !isDesktop;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpenOn(null);

  return (
    <div ref={wrapperRef} className="contents">
      <header
        className={cn(
          "sticky top-0 z-(--layer-header) border-b border-white/15",
          open ? "bg-black" : "bg-black/80 backdrop-blur-lg",
        )}
      >
        <div className="container-site flex h-(--header-height) items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {mainNav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex min-h-11 items-center transition-colors",
                        "after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:bg-lime after:transition-transform after:duration-300 after:ease-rise",
                        active ? "text-white" : "text-white/75 after:scale-x-0 hover:text-white hover:after:scale-x-100",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            {/* Wrapper controls visibility; on the smallest screens the menu carries this CTA. */}
            <div className="hidden sm:block">
              <Button href={contactNav.href} arrow>
                {contactNav.label}
              </Button>
            </div>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenOn(open ? null : pathname)}
              className="-mr-2 grid size-12 place-items-center hover:text-lime lg:hidden"
            >
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} pathname={pathname} onClose={close} trapRef={wrapperRef} toggleRef={toggleRef} />
    </div>
  );
}
