"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/Button";
import { consentStore, gaId, type Consent } from "@/lib/analytics";

const useConsent = () =>
  useSyncExternalStore<Consent | "unknown">(consentStore.subscribe, consentStore.get, () => "unknown");

/** Asks first, then loads Google Analytics only after a yes. */
export function Analytics() {
  const consent = useConsent();
  if (!gaId) return null;
  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
          <Script id="ga4" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${gaId}",{allow_google_signals:false});`}
          </Script>
        </>
      )}
      {consent === null && (
        <section
          aria-label="Analytics choice"
          className="fixed inset-x-4 bottom-4 z-(--layer-menu) rounded-card border border-white/40 bg-black p-5 sm:right-auto sm:max-w-md"
        >
          <p>
            May I use Google Analytics to see which pages are useful? It sets cookies only if you accept.{" "}
            <Link href="/privacy-policy#analytics" className="underline decoration-lime underline-offset-4">
              Read more
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <Button variant="secondary" onClick={() => consentStore.set("granted")}>
              Accept
            </Button>
            <Button variant="secondary" onClick={() => consentStore.set("denied")}>
              Decline
            </Button>
          </div>
        </section>
      )}
    </>
  );
}

/** On the privacy page. Clears the choice, and reloads so that Analytics stops at once. */
export function AnalyticsChoice() {
  const consent = useConsent();
  if (!gaId || (consent !== "granted" && consent !== "denied")) return null;
  return (
    <Button
      variant="secondary"
      className="mt-6"
      onClick={() => {
        consentStore.set(null);
        window.location.reload();
      }}
    >
      Change My Analytics Choice
    </Button>
  );
}
