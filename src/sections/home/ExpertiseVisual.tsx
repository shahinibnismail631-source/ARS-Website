import type { ReactNode } from "react";
import type { ExpertiseKind } from "@/data/home";

const art: Record<ExpertiseKind, ReactNode> = {
  // A results list with the top result lit.
  seo: (
    <>
      <rect x="24" y="24" width="112" height="18" rx="3" className="fill-lime" />
      <rect x="24" y="52" width="88" height="12" rx="3" className="fill-purple" />
      <rect x="24" y="74" width="70" height="12" rx="3" className="fill-purple/60" />
      <rect x="24" y="96" width="50" height="12" rx="3" className="fill-purple/30" />
    </>
  ),
  // An AI answer with one source cited.
  geo: (
    <>
      <path d="M24 26h112v60H66l-18 18V86H24z" className="fill-purple/25 stroke-purple" strokeWidth="2" />
      <path d="M40 44h80M40 58h52" className="stroke-white" strokeWidth="4" strokeLinecap="round" />
      <rect x="100" y="52" width="20" height="12" rx="6" className="fill-lime" />
    </>
  ),
  // A target with a precise hit.
  ads: (
    <>
      <circle cx="80" cy="66" r="44" className="fill-purple/20 stroke-purple/60" strokeWidth="2" />
      <circle cx="80" cy="66" r="27" className="fill-purple/40 stroke-purple" strokeWidth="2" />
      <circle cx="80" cy="66" r="10" className="fill-lime" />
    </>
  ),
  // One voice reaching many people.
  social: (
    <>
      <path d="M80 66 34 34M80 66l46-32M80 66l-46 34M80 66l46 34" className="stroke-purple" strokeWidth="2" />
      <circle cx="34" cy="34" r="10" className="fill-purple" />
      <circle cx="126" cy="34" r="10" className="fill-purple" />
      <circle cx="34" cy="100" r="10" className="fill-purple" />
      <circle cx="126" cy="100" r="10" className="fill-purple" />
      <circle cx="80" cy="66" r="17" className="fill-lime" />
    </>
  ),
  // Composition: scale, contrast and overlap.
  visual: (
    <>
      <circle cx="64" cy="62" r="40" className="fill-purple" />
      <rect x="80" y="50" width="56" height="56" className="fill-white" />
      <path d="M80 98.7V50h22.2A40 40 0 0 1 80 98.7z" className="fill-lime" />
    </>
  ),
  // A mark, a palette and a rule.
  brand: (
    <>
      <rect x="24" y="24" width="60" height="60" rx="4" className="fill-purple" />
      <path d="M40 70V58M54 70V48M68 70V38" className="stroke-white" strokeWidth="7" />
      <rect x="92" y="24" width="44" height="26" rx="4" className="fill-lime" />
      <rect x="92" y="58" width="44" height="26" rx="4" className="fill-white" />
      <path d="M24 102h112" className="stroke-purple" strokeWidth="4" />
    </>
  ),
};

export function ExpertiseVisual({ kind }: { kind: ExpertiseKind }) {
  return (
    <svg
      viewBox="0 0 160 132"
      fill="none"
      aria-hidden
      className="h-fit w-36 shrink-0 rounded-card border border-white/15 transition-colors duration-300 group-hover:border-purple sm:w-44"
    >
      {art[kind]}
    </svg>
  );
}
