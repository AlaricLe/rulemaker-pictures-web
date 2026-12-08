"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user": for visitors with prefers-reduced-motion, motion drops
// transform/layout animations site-wide (opacity fades still run). This backs
// up the per-component reduced-motion branches, which only take effect after
// hydration (see usePrefersReducedMotion).
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
