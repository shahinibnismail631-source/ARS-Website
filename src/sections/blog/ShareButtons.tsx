"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

const pill =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 px-4 text-base font-bold transition-colors hover:border-lime hover:text-lime";

/** Plain links to each network, so nothing tracks readers before they choose to share. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const link = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const networks = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${text}%20${link}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${link}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${link}&text=${text}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section aria-labelledby="share-title">
      <h2 id="share-title" className="text-subheading">
        Share this article
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {networks.map(({ label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" className={pill}>
              {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copy} className={pill}>
            {status === "copied" ? <Check aria-hidden className="size-5" /> : <Link2 aria-hidden className="size-5" />}
            {status === "copied" ? "Link copied" : "Copy link"}
          </button>
        </li>
      </ul>
      <p aria-live="polite" className="mt-3 text-base wrap-anywhere text-white/80 empty:hidden">
        {status === "failed" ? `Copying is blocked in this browser. The address is ${url}` : ""}
      </p>
    </section>
  );
}
