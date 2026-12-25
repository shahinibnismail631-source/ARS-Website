import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceHref, type Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  const { id, title, summary, icon: Icon } = service;
  return (
    <Link
      href={serviceHref(id)}
      className="group flex h-full flex-col rounded-card border border-white/15 p-6 transition-colors duration-300 hover:border-purple hover:bg-purple/15 sm:p-7"
    >
      <Icon aria-hidden className="size-8 text-lime" strokeWidth={1.5} />
      <h4 className="mt-6 text-subheading">{title}</h4>
      <p className="mt-2 mb-6 max-w-[52ch] text-white/75">{summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 font-bold transition-colors group-hover:text-lime">
        <span>
          Explore Service<span className="sr-only">: {title}</span>
        </span>
        <ArrowRight
          aria-hidden
          className="size-5 transition-transform duration-300 ease-rise group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
