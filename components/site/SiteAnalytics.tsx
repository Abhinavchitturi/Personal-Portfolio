"use client";

import { Analytics } from "@vercel/analytics/next";

/** Vercel Web Analytics: anonymous visit counts. Your own admin pages are not counted. */
export function SiteAnalytics() {
  return <Analytics beforeSend={(e) => (new URL(e.url).pathname.startsWith("/admin") ? null : e)} />;
}
