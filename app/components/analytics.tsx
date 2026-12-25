"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Privacy-friendly Vercel Analytics + lightweight conversion events.
 * No cookies, no custom backend, and no personal data in event properties.
 */
export default function AnalyticsProvider() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      const isDownload =
        anchor.hasAttribute("download") || /\.pdf(\?|$)/i.test(href);

      if (isDownload) {
        const fileName = href.split("/").pop()?.split("?")[0] ?? "unknown";
        track("cv_download", { file: fileName });
        return;
      }

      if (href.startsWith("mailto:")) {
        track("email_click");
        return;
      }

      if (href.startsWith("/work/")) {
        const slug = href.replace("/work/", "").split(/[/?#]/)[0];
        if (slug) track("case_study_open", { slug });
        return;
      }

      if (href.startsWith("http")) {
        try {
          const url = new URL(href);
          if (url.host !== window.location.host) {
            track("outbound_click", { host: url.host });
          }
        } catch {
          // Ignore malformed URLs.
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
