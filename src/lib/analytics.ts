/** Google Analytics 4. Nothing loads until NEXT_PUBLIC_GA_ID is set and the visitor agrees. */
const id = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const gaId = /^G-[A-Z0-9]+$/.test(id) ? id : null;

export type Consent = "granted" | "denied" | null;
const KEY = "ars-analytics-consent";
const listeners = new Set<() => void>();

export const consentStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  get(): Consent {
    try {
      const value = localStorage.getItem(KEY);
      return value === "granted" || value === "denied" ? value : null;
    } catch {
      return "denied"; // Storage is blocked, so do not track and do not keep asking.
    }
  },
  set(value: Consent) {
    try {
      if (value) localStorage.setItem(KEY, value);
      else localStorage.removeItem(KEY);
    } catch {}
    listeners.forEach((listener) => listener());
  },
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Counts a confirmed enquiry. No personal details are sent. */
export function trackEnquiry() {
  window.gtag?.("event", "generate_lead", { method: "contact_form" });
}
