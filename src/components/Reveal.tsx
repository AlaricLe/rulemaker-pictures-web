"use client";

import { motion, type Variants } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

type RevealVariant = "rise" | "blur" | "clip";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li";
  variant?: RevealVariant;
  duration?: number;
};

const clipInset = {
  hidden: "inset(0 0 0 100%)",
  visible: "inset(0 0 0 0%)",
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
  variant = "rise",
  duration = 0.7,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  // The reduced-motion "visible" state must reset EVERY property any variant
  // can start from: the first (hydration) render always uses the full-motion
  // "hidden" state, and the preference only flips afterwards. Resetting just
  // opacity left text stuck at blur(10px) and images clipped to nothing.
  const variants: Variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          clipPath: clipInset.visible,
        },
      }
    : variant === "clip"
      ? {
          hidden: { clipPath: clipInset.hidden, scale: 1.06 },
          visible: { clipPath: clipInset.visible, scale: 1 },
        }
      : variant === "blur"
        ? {
            hidden: { opacity: 0, y, filter: "blur(10px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)" },
          }
        : {
            hidden: { opacity: 0, y },
            visible: { opacity: 1, y: 0 },
          };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
      variants={variants}
      transition={
        prefersReducedMotion
          ? { duration: 0.3, delay: 0, ease: "linear" }
          : {
              duration: variant === "clip" ? 1 : duration,
              delay,
              ease: easeOutExpo,
            }
      }
    >
      {children}
    </MotionTag>
  );
}
