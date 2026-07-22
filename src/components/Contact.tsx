"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import contactPhoto from "@/assets/brand/contact-photo.png";

const projectTypes = ["TV Commercial", "Film", "Music Video", "Other"] as const;

export function Contact() {
  const { t } = useLanguage();
  const [projectType, setProjectType] = useState<(typeof projectTypes)[number]>(
    projectTypes[0],
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const phone = String(form.get("phone") ?? "");
    const message = String(form.get("message") ?? "");

    const subject = `New inquiry: ${projectType} — ${name}`;
    const body = [
      `${t.contact.emailFields.name}: ${name}`,
      `${t.contact.emailFields.email}: ${email}`,
      `${t.contact.emailFields.phone}: ${phone}`,
      `${t.contact.emailFields.projectType}: ${projectType}`,
      "",
      message,
    ].join("\n");

    const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="border-t border-ink/10 bg-bg py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-2">
        <Reveal variant="clip">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
            <Image
              src={contactPhoto}
              alt={t.contact.photoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="mt-6 overflow-hidden rounded-sm border border-ink/10">
            <iframe
              title={t.contact.mapTitle}
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                site.address.mapQuery,
              )}&output=embed`}
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="max-w-md font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
            {t.contact.heading}
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink/70">
            {t.contact.intro}
          </p>

          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm text-ink/80">
                {t.contact.labels.name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="min-h-11 border-b border-ink/25 bg-transparent py-2 text-base text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-primary"
                placeholder={t.contact.placeholders.name}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm text-ink/80">
                {t.contact.labels.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="min-h-11 border-b border-ink/25 bg-transparent py-2 text-base text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-primary"
                placeholder={t.contact.placeholders.email}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-sm text-ink/80">
                {t.contact.labels.phone}
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                className="min-h-11 border-b border-ink/25 bg-transparent py-2 text-base text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-primary"
                placeholder={t.contact.placeholders.phone}
              />
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm text-ink/80">{t.contact.labels.projectType}</legend>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProjectType(type)}
                    aria-pressed={projectType === type}
                    className={`min-h-11 rounded-full border px-4 text-sm transition-colors duration-200 ${
                      projectType === type
                        ? "border-primary bg-primary text-on-primary"
                        : "border-ink/25 text-ink/70 hover:border-ink/60"
                    }`}
                  >
                    {t.contact.projectTypeLabels[type]}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-ink/80">
                {t.contact.labels.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="border-b border-ink/25 bg-transparent py-2 text-base text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-primary"
                placeholder={t.contact.placeholders.message}
              />
            </div>

            <Button type="submit" variant="primary" className="mt-2 self-start uppercase">
              {t.contact.submit}
            </Button>

            <p role="status" className="text-sm text-muted">
              {submitted
                ? t.contact.statusOpening
                : `${t.contact.statusSubmitted} ${site.contact.email}.`}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
