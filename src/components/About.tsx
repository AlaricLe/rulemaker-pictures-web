"use client";

import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative overflow-hidden border-t border-ink/10 py-24 sm:py-32">
      <div className="absolute inset-0">
        <video
          src="/videos/about-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-bg/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[90rem] px-6 sm:px-10">
        <Reveal variant="blur" className="max-w-2xl">
          <h2 className="max-w-md font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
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
