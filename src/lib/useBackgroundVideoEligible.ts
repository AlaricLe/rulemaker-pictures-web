"use client";

import { useEffect, useState } from "react";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** Smallest viewport that gets decorative background video automatically. */
const MIN_WIDTH_QUERY = "(min-width: 768px)";

const hasIdleCallback = () => typeof window.requestIdleCallback === "function";

function canAutoplayBackgroundVideo() {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  const constrained =
    connection?.saveData === true || /(^|-)(2g|3g)$/.test(connection?.effectiveType ?? "");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return !constrained && !reducedMotion && window.matchMedia(MIN_WIDTH_QUERY).matches;
}

/**
 * Whether a decorative background video may start downloading on its own.
 *
 * - `false` on the server and until the page has fully loaded, so video bytes
 *   never compete with fonts, JS and the LCP element.
 * - `false` on phones, Save-Data, 2G/3G, and reduced motion — those visitors
 *   get the poster still (a multi-MB loop is the heaviest thing on the page).
 */
export function useBackgroundVideoEligible() {
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    let idleId: number | undefined;
    const decide = () => {
      const run = () => setEligible(canAutoplayBackgroundVideo());
      // Safari < 18 has no requestIdleCallback — fall back to a short timeout.
      idleId = hasIdleCallback()
        ? window.requestIdleCallback(run, { timeout: 2000 })
        : globalThis.setTimeout(run, 200) as unknown as number;
    };

    if (document.readyState === "complete") decide();
    else window.addEventListener("load", decide, { once: true });

    return () => {
      window.removeEventListener("load", decide);
      if (idleId === undefined) return;
      if (hasIdleCallback()) window.cancelIdleCallback(idleId);
      else globalThis.clearTimeout(idleId);
    };
  }, []);

  return eligible;
}
