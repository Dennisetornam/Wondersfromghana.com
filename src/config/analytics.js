/**
 * Analytics configuration — the ONLY file you edit to activate visitor tracking.
 *
 * Two providers are supported. Pick ONE and paste in the credential; the other
 * stays inert. Leaving both empty disables analytics entirely (safe default).
 *
 *  ┌── PROVIDER ──────────────────────────────────────────────────────────────┐
 *  │                                                                          │
 *  │  Option A — GOOGLE ANALYTICS 4                                           │
 *  │  ────────────────────────────────                                        │
 *  │  Best if the reporting audience (bosses / clients) already know GA.      │
 *  │  Requires a consent banner in the EU.                                    │
 *  │                                                                          │
 *  │    1. Go to https://analytics.google.com/                                │
 *  │    2. Admin → Create Property → name it "Wonders from Ghana"             │
 *  │    3. Add a Web data stream for wondersfromghana.com                     │
 *  │    4. Copy the Measurement ID — looks like "G-XXXXXXXXXX"                │
 *  │    5. Paste it into `ga4.measurementId` below                            │
 *  │    6. `npm run build` and redeploy — done                                │
 *  │                                                                          │
 *  │  Option B — CLOUDFLARE WEB ANALYTICS                                     │
 *  │  ────────────────────────────────────                                    │
 *  │  Cookie-free, no consent banner needed, free forever.                    │
 *  │  Works even if the site is NOT hosted on Cloudflare.                     │
 *  │                                                                          │
 *  │    1. Go to https://dash.cloudflare.com/ → Analytics & Logs → Web        │
 *  │       Analytics                                                          │
 *  │    2. Add a site → "wondersfromghana.com" (any hosting)                  │
 *  │    3. Copy the beacon token from the snippet — the long string after    │
 *  │       `data-cf-beacon='{"token": "<COPY THIS PART>"}'`                   │
 *  │    4. Paste it into `cloudflare.token` below                             │
 *  │    5. `npm run build` and redeploy — done                                │
 *  │                                                                          │
 *  └──────────────────────────────────────────────────────────────────────────┘
 */
export const analyticsConfig = {
  // Google Analytics 4 — leave empty to disable
  ga4: {
    measurementId: '', // e.g. 'G-ABC1234567'
  },

  // Cloudflare Web Analytics — leave empty to disable
  cloudflare: {
    token: '', // e.g. 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6'
  },
};

/**
 * Small helpers used by the Analytics component. You should never need to edit
 * these — everything you care about is in `analyticsConfig` above.
 */
export function isGa4Configured() {
  const id = analyticsConfig.ga4.measurementId?.trim();
  return typeof id === 'string' && /^G-[A-Z0-9]{6,}$/.test(id);
}

export function isCloudflareConfigured() {
  const token = analyticsConfig.cloudflare.token?.trim();
  return typeof token === 'string' && token.length >= 20;
}

export function isAnalyticsActive() {
  return isGa4Configured() || isCloudflareConfigured();
}
