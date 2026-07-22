"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { site } from "@/data/site";
import { Button } from "@/components/Button";
import { useLanguage } from "@/i18n/LanguageProvider";

const easeOutQuart = [0.25, 1, 0.5, 1] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const rise = (delay: number) =>
    prefersReducedMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4, delay } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: easeOutQuart },
        };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-svh items-end overflow-hidden bg-bg"
    >
      <motion.div
        className="absolute inset-0"
        style={prefersReducedMotion ? undefined : { y: bgY }}
      >
        <video
          src="/videos/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-bg/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-[90rem] px-6 pb-20 pt-40 sm:px-10 sm:pb-28 sm:pt-56"
        style={prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div className="flex items-center gap-3" {...rise(0)}>
          <span className="relative flex h-3 w-3">
            <span
              className={`absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75 ${
                prefersReducedMotion ? "" : "animate-ping-slow"
              }`}
            />
            <span
              className={`relative inline-flex h-3 w-3 rounded-full bg-red-600 ${
                prefersReducedMotion ? "" : "animate-blink"
              }`}
            />
          </span>
          <span className="font-sans text-base font-medium tracking-[0.08em] text-ink/70 uppercase sm:text-lg">
            {t.hero.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          {...rise(0.1)}
        >
          {t.hero.headline}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-[46ch] text-sm leading-relaxed text-pretty text-ink/80 sm:text-base"
          {...rise(0.22)}
        >
          {t.hero.description}
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap items-center gap-4" {...rise(0.34)}>
          <Button
            href={site.socials.messenger}
            target="_blank"
            rel="noreferrer noopener"
            variant="primary"
            className={`px-8 py-4 text-base uppercase sm:text-lg ${
              prefersReducedMotion ? "" : "animate-cta-pulse"
            }`}
          >
            {t.hero.ctaPrimary}
          </Button>
          <Button
            href="#work"
            variant="ghost"
            className={`px-8 py-4 text-base sm:text-lg ${
              prefersReducedMotion ? "" : "animate-cta-pulse"
            }`}
          >
            {t.hero.ctaSecondary}
          </Button>
        </motion.div>
      </motion.div>

      <motion.a
        href="#work"
        aria-label={t.hero.scrollAria}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink/60 transition-colors duration-200 hover:text-ink sm:flex"
        {...rise(0.5)}
      >
        <span className="text-[0.65rem] uppercase tracking-[0.1em]">{t.hero.scroll}</span>
        <span
          className={`h-8 w-px bg-current ${prefersReducedMotion ? "" : "animate-scroll-cue"}`}
        />
      </motion.a>
    </section>
  );
}
