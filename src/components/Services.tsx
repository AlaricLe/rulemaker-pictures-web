import { services } from "@/data/services";
import { Reveal } from "@/components/Reveal";

export function Services() {
  return (
    <section id="services" className="border-t border-ink/10 bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-10">
        <Reveal variant="blur">
          <h2 className="max-w-xl font-display text-3xl font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
            One craft, three formats.
          </h2>
        </Reveal>

        <div className="mt-14 divide-y divide-ink/10 border-t border-ink/10">
          {services.map((service, i) => (
            <Reveal key={service.code} delay={i * 0.08} y={16}>
              <div className="group grid grid-cols-1 gap-3 py-10 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-10 md:grid-cols-[8rem_20rem_1fr]">
                <span className="font-sans text-xs font-medium tracking-[0.08em] text-muted uppercase">
                  {service.code}
                </span>
                <h3 className="font-display text-2xl font-medium text-ink transition-colors duration-300 group-hover:text-primary sm:text-3xl">
                  {service.name}
                </h3>
                <p className="max-w-[52ch] text-base leading-relaxed text-ink/70">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
