"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { site } from "@/data/site";
import { Button } from "@/components/Button";
import { useLanguage } from "@/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useBackgroundVideoEligible } from "@/lib/useBackgroundVideoEligible";

const easeOutQuart = [0.25, 1, 0.5, 1] as const;

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { t } = useLanguage();

  // Background video (8.7 MB): autoplays only on desktop-class connections
  // after the page has loaded (see useBackgroundVideoEligible); everyone else
  // sees the poster and can opt in with the play button. It can always be
  // paused (WCAG 2.2.2) and stops decoding once the hero is scrolled away.
  // `null` = the visitor hasn't toggled it, so fall back to eligibility.
  const autoplayEligible = useBackgroundVideoEligible();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const shouldPlay = userPaused === null ? autoplayEligible : !userPaused;
  // No `src` until the video is actually wanted — the poster costs 28 KB.
  const videoSrc = shouldPlay || userPaused !== null ? "/videos/hero-bg.mp4" : undefined;
  const heroInView = useInView(sectionRef, { amount: 0.05 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay && heroInView) {
      video.play().catch(() => {
        // Autoplay can be refused (e.g. iOS Low Power Mode) — the poster stays up.
      });
    } else {
      video.pause();
    }
  }, [shouldPlay, heroInView, videoSrc]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const rise = (delay: number) =>
    prefersReducedMotion
      ? // y: 0 matters — the hydration render starts from the full-motion y: 24.
        { initial: { opacity: 0 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay } }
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
          ref={videoRef}
          src={videoSrc}
          poster="/videos/hero-poster.webp"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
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
          <span className="relative flex h-3 w-3" aria-hidden="true">
            {!prefersReducedMotion && (
              <span className="absolute inline-flex h-full w-full rounded-full bg-tally opacity-75 animate-ping-slow" />
            )}
            <span className="relative inline-flex h-3 w-3 rounded-full bg-tally" />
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
            className="px-8 py-4 text-base uppercase sm:text-lg"
          >
            {t.hero.ctaPrimary}
          </Button>
          <Button href="#work" variant="ghost" className="px-8 py-4 text-base sm:text-lg">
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
        <span className="text-xs uppercase tracking-[0.1em]">{t.hero.scroll}</span>
        <span
          className={`h-8 w-px bg-current ${prefersReducedMotion ? "" : "animate-scroll-cue"}`}
        />
      </motion.a>

      <button
        type="button"
        onClick={() => setUserPaused(shouldPlay)}
        aria-label={shouldPlay ? t.hero.pauseVideo : t.hero.playVideo}
        className="absolute bottom-6 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-bg/40 text-ink/70 backdrop-blur-sm transition-colors duration-200 hover:border-ink/50 hover:text-ink sm:bottom-8 sm:right-10"
      >
        {shouldPlay ? <PauseIcon /> : <PlayIcon />}
      </button>
    </section>
  );
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <rect x="3" y="2" width="2.5" height="10" rx="0.5" />
      <rect x="8.5" y="2" width="2.5" height="10" rx="0.5" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d="M4 2.2v9.6a.5.5 0 0 0 .77.42l7.2-4.8a.5.5 0 0 0 0-.84l-7.2-4.8A.5.5 0 0 0 4 2.2Z" />
    </svg>
  );
}
