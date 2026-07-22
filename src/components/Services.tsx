"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { services } from "@/data/services";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Services() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="border-t border-ink/10 bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-10">
        <Reveal variant="blur">
          <h2 className="max-w-xl font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
            {t.services.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {services.map((service, i) => (
            <Reveal key={service.code} delay={i * 0.08} y={16}>
              <div className="group flex flex-col gap-5 border-t border-ink/10 pt-8">
                <Image
                  src={service.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-12 w-12 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                />
                <h3 className="font-display text-2xl font-medium text-ink transition-colors duration-300 group-hover:text-primary sm:text-3xl">
                  {t.services.items[service.code].name}
                </h3>
                <p className="max-w-[52ch] text-base leading-relaxed text-ink/70">
                  {t.services.items[service.code].description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} y={16}>
          <div className="mt-16">
            <Button
              href="#contact"
              variant="primary"
              className={`px-8 py-4 text-base uppercase sm:text-lg ${
                prefersReducedMotion ? "" : "animate-cta-pulse"
              }`}
            >
              {t.services.ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
