"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { SITE_HOST } from "@/utils/siteConfig";

export default function AnalyticsScripts() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isOfficialHost =
      window.location.host === SITE_HOST ||
      window.location.hostname === SITE_HOST;
    const forceEnabled = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";
    if (isOfficialHost || forceEnabled) {
      setEnabled(true);
    }
  }, []);

  if (!enabled) return null;

  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-Z4FJ5T627Q";

  return (
    <>
      <Script
        src="https://scripts.simpleanalyticscdn.com/latest.js"
        strategy="afterInteractive"
      />
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}
    </>
  );
}
