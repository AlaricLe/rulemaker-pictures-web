import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import logoGlassMonogram from "@/assets/brand/logo-glass-monogram.png";

export function About() {
  return (
    <section id="about" className="border-t border-ink/10 bg-bg py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-12 px-6 sm:px-10 md:grid-cols-2 md:gap-16 lg:grid-cols-[1fr_1.2fr]">
        <Reveal variant="clip" className="order-2 overflow-hidden rounded-sm md:order-1">
          <div className="relative aspect-[4/5] w-full">
            <Image
              src={logoGlassMonogram}
              alt="The RulerMaker Pictures monogram, rendered in polished glass and lit across a shadowed wall."
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} variant="blur" className="order-1 flex flex-col justify-center md:order-2">
          <h2 className="max-w-md font-display text-3xl font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
            Based in Hanoi. Built to not look like the shelf.
          </h2>

          <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-ink/80">
            <p>
              RulerMaker Pictures started with a simple frustration: too much
              commercial work in Vietnam looked like it came off the same
              shelf. We set out to make TV commercials, films, and music
              videos that a brand — or an artist — could actually claim as
              theirs.
            </p>
            <p>
              Every project runs through the same crew and the same
              standards, whether it&rsquo;s a national campaign or a single
              performer in front of a smoke machine.{" "}
              <span className="font-display text-ink">
                Professional enough to trust with a broadcast budget;
                distinctive enough that you&rsquo;d recognize it without the
                logo.
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
