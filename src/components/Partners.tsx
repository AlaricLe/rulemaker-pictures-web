"use client";

import Image from "next/image";
import { partners } from "@/data/partners";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import wallTexture from "@/assets/textures/wall-texture.png";

export function Partners() {
  const { t } = useLanguage();

  return (
    <section id="partners" className="relative border-t border-ink/10 py-24 sm:py-32">
      <div className="absolute inset-0">
        <Image src={wallTexture} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-surface-1/85" />
      </div>

      <div className="relative mx-auto max-w-[90rem] px-6 sm:px-10">
        <Reveal variant="blur">
          <h2 className="max-w-xl font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
            {t.partners.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1} y={16}>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="group flex aspect-[3/2] items-center justify-center rounded-sm bg-ink p-6"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  className="h-full w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
