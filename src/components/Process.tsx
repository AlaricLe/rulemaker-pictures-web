"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export function Process() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { t } = useLanguage();

  return (
    <section className="border-t border-ink/10 bg-surface-1 py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-10">
        <Reveal variant="blur">
          <h2 className="max-w-xl font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
            {t.process.heading}
          </h2>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.process.steps.map((step, i) => (
            <Reveal key={step.number} as="li" delay={i * 0.1} y={20} className="relative pt-6">
              <div className="absolute left-0 top-0 h-px w-full bg-ink/10" aria-hidden="true" />
              <motion.div
                className="absolute left-0 top-0 h-px w-8 origin-left bg-primary"
                aria-hidden="true"
                initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.25, ease: easeOutExpo }}
              />
              <span className="font-display text-sm text-muted">{step.number}</span>
              <h3 className="mt-3 font-display text-xl font-medium text-ink sm:text-2xl">
                {step.name}
              </h3>
              <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-ink/70">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
