import type { ReactNode } from "react";
import Link from "next/link";
import { legalNav, mainNav, type NavItem } from "@/data/navigation";
import { serviceHref, servicePages } from "@/data/services";
import { site } from "@/data/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const serviceNav: NavItem[] = servicePages.map(({ id, title }) => ({ label: title, href: serviceHref(id) }));

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-bold">{title}</h2>
      {children}
    </div>
  );
}

function LinkList({ items }: { items: NavItem[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="inline-block py-1.5 text-white/75 transition-colors hover:text-lime">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/15">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr_1fr] lg:py-20">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 font-bold">{site.owner}</p>
          <p className="mt-2 text-white/75">{site.description}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block py-1.5 wrap-anywhere text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime"
          >
            {site.email}
          </a>
        </div>
        <Column title="Explore">
          <LinkList items={mainNav} />
        </Column>
        <Column title="Services">
          <LinkList items={serviceNav} />
        </Column>
        <Column title="Social">
          <SocialLinks />
        </Column>
      </div>
      <div className="container-site">
        <div className="flex flex-col gap-3 border-t border-white/15 py-6 pr-16 text-sm text-white/70 md:flex-row md:justify-between">
          <p className="py-1.5">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 transition-colors hover:text-lime">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
