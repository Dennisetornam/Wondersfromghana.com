import { useEffect, useState } from 'react';
import { CertificateCelebration } from './CertificateCelebration';
import { certificates } from '../../data/certificates';

/**
 * Reads `?purchased=village|kradin|membership` from the URL on mount.
 * If the value matches a known certificate, opens the celebration modal
 * and cleans the URL with history.replaceState so a refresh doesn't
 * re-trigger it.
 *
 * Wire-up:
 *   Set Paystack's "Callback URL" (Payment Page settings) to:
 *     https://wondersfromghana.world/?purchased=<cert-id>
 *   where <cert-id> is one of: village | kradin | membership.
 */
export function PurchaseURLHandler() {
  const [cert, setCert] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const params = new URLSearchParams(window.location.search);
      const purchased = params.get('purchased');
      if (!purchased) return;

      const match = certificates[purchased];
      if (!match) return;

      setCert(match);
      setOpen(true);

      // Clean the URL so a reload doesn't re-fire the popup.
      params.delete('purchased');
      const qs = params.toString();
      const cleanUrl =
        window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash;
      window.history.replaceState({}, '', cleanUrl);
    } catch {
      /* malformed URL or sandboxed environment — silently skip */
    }
  }, []);

  if (!cert) return null;
  return <CertificateCelebration open={open} onClose={() => setOpen(false)} cert={cert} />;
}
