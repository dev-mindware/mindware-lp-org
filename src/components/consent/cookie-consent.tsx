"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Button } from "@/components/ui/button";
import { readConsent, setConsent, subscribeConsent } from "./consent-store";

const GTM_ID = "GTM-5CJH9HWL";

/**
 * Banner de cookies. A análise e o marketing (GTM e Vercel Analytics) só são
 * carregados depois de o visitante aceitar.
 */
export function CookieConsent() {
  // No servidor devolve `null`: nem banner nem scripts no HTML estático.
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => null,
  );

  if (consent === "granted") {
    return (
      <>
        <Analytics />
        {/* `gtm.start` é o que dispara os accionadores "All Pages" do GTM */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
      </>
    );
  }

  if (consent !== "unset") return null;

  return (
    <section
      aria-label="Consentimento de cookies"
      className="fixed inset-x-4 bottom-4 z-[60] border border-border bg-card p-5 text-card-foreground shadow-xl sm:right-auto sm:max-w-md"
    >
      <p className="text-sm leading-relaxed text-muted-foreground">
        Usamos cookies de análise e marketing para medir o tráfego e melhorar o
        site. Só são activados se aceitar.{" "}
        <Link
          href="/privacy-policy#cookies"
          className="text-primary underline underline-offset-4"
        >
          Saber mais
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => setConsent("denied")}>
          Rejeitar
        </Button>
        <Button onClick={() => setConsent("granted")}>Aceitar</Button>
      </div>
    </section>
  );
}
