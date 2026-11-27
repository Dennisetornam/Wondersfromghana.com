import { useEffect } from 'react';
import {
  analyticsConfig,
  isGa4Configured,
  isCloudflareConfigured,
} from '../../config/analytics';

/**
 * Analytics — mounts a visitor-tracking script exactly once, only if a real
 * credential is configured in `src/config/analytics.js`.
 *
 * Design goals:
 *   · Zero cost when disabled — no <script> tag is ever added if both
 *     provider slots are empty. Safe to leave imported at all times.
 *   · Prod-only by default — dev/preview runs don't pollute the dashboard
 *     with your own visits. Toggle via the `dev` prop if you want to test
 *     locally.
 *   · Idempotent — if the component re-mounts (React strict-mode double-invoke,
 *     hot-reload), a data-attribute guard prevents the tag from being injected
 *     twice.
 *   · Zero UI — this component renders `null`. It only injects <script>.
 *
 * Providers supported (pick ONE by pasting a credential into
 * `src/config/analytics.js`):
 *   - Google Analytics 4 (`G-XXXXXXXXXX`)
 *   - Cloudflare Web Analytics (beacon token)
 */
export function Analytics({ dev = false } = {}) {
  useEffect(() => {
    // Prod-only guard — comment this out (or pass dev={true}) if you want to
    // test analytics locally.
    if (!dev && import.meta.env.DEV) return;

    if (isGa4Configured()) {
      mountGa4(analyticsConfig.ga4.measurementId.trim());
    }
    if (isCloudflareConfigured()) {
      mountCloudflare(analyticsConfig.cloudflare.token.trim());
    }
  }, [dev]);

  return null;
}

/**
 * Injects the Google Analytics 4 `gtag.js` snippet using the exact pattern
 * Google recommends. Async, non-blocking, safe to run once per page load.
 */
function mountGa4(measurementId) {
  if (document.querySelector('script[data-analytics="ga4"]')) return;

  const loader = document.createElement('script');
  loader.async = true;
  loader.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  loader.setAttribute('data-analytics', 'ga4');
  document.head.appendChild(loader);

  const boot = document.createElement('script');
  boot.setAttribute('data-analytics', 'ga4-boot');
  boot.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}', { anonymize_ip: true });
  `;
  document.head.appendChild(boot);
}

/**
 * Injects the Cloudflare Web Analytics beacon. Cookie-free, so no consent
 * banner needed under GDPR.
 */
function mountCloudflare(token) {
  if (document.querySelector('script[data-analytics="cloudflare"]')) return;

  const beacon = document.createElement('script');
  beacon.defer = true;
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-analytics', 'cloudflare');
  beacon.setAttribute(
    'data-cf-beacon',
    JSON.stringify({ token, spa: true })
  );
  document.head.appendChild(beacon);
}
