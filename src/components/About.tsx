import { Reveal } from "@/components/Reveal";

export function About() {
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
