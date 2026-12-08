"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import founderPortrait from "@/assets/brand/founder-portrait.webp";
import { useBackgroundVideoEligible } from "@/lib/useBackgroundVideoEligible";

export function About() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  // Desktop-class connections only, after page load (phones get the overlay alone).
  const videoEligible = useBackgroundVideoEligible();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-t border-ink/10 bg-surface-1 py-24 sm:py-32"
    >
      <div className="absolute inset-0">
        {shouldLoadVideo && videoEligible && (
          <video
            src="/videos/about-bg.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-bg/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-[90rem] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="clip">
          <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-sm">
            <Image
              src={founderPortrait}
              alt={t.about.founderAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 max-w-md font-sans text-sm text-ink/70">
            <span className="font-display text-base text-ink">{t.about.founderName}</span>
            {" — "}
            {t.about.founderRole}
          </p>
        </Reveal>

        <Reveal variant="blur" delay={0.1}>
          <h2 className="text-balance font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
            {t.about.heading}
          </h2>

          <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-ink/80">
            <p>{t.about.paragraph1}</p>
            <p>
              {t.about.paragraph2Lead}{" "}
              <span className="font-display text-ink">{t.about.paragraph2Highlight}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
