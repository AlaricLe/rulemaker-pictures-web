"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import contactPhoto from "@/assets/brand/contact-photo.webp";

const projectTypes = ["TV Commercial", "Film", "Music Video", "Other"] as const;

export function Contact() {
  const { t } = useLanguage();
  const [projectType, setProjectType] = useState<(typeof projectTypes)[number]>(
    projectTypes[0],
  );
  const [submitted, setSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapQuery = encodeURIComponent(site.address.mapQuery);

  useEffect(() => {
    if (!emailCopied) return;
    const timer = window.setTimeout(() => setEmailCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [emailCopied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setEmailCopied(true);
    } catch {
      // Clipboard blocked (insecure context / permissions) — fall back to mailto.
      window.location.href = `mailto:${site.contact.email}`;
    }
  };

  const quickLinkClass =
    "inline-flex min-h-11 items-center rounded-full border border-ink/25 px-5 text-sm text-ink transition-colors duration-200 hover:border-ink/60";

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

          {/* Map facade: the Google Maps embed pulls ~1 MB of third-party JS,
              so it only loads when someone actually asks for it. */}
          <div className="mt-6 h-64 overflow-hidden rounded-sm border border-ink/10">
            {mapLoaded ? (
              <iframe
                title={t.contact.mapTitle}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-full w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-full flex-col items-start justify-end gap-4 bg-surface-1 p-6">
                <PinIcon />
                <p className="text-sm leading-relaxed text-ink/80">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setMapLoaded(true)} className={quickLinkClass}>
                    {t.contact.mapShow}
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={quickLinkClass}
                  >
                    {t.contact.mapOpen}
                  </a>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="max-w-md font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
            {t.contact.heading}
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink/70">
            {t.contact.intro}
          </p>

          {/* Quick channels — for VN clients, a call or Zalo usually beats a form. */}
          <div className="mt-8">
            <p className="text-sm text-ink/80">{t.contact.quick.heading}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              <li>
                <a href={site.contact.phoneHref} className={quickLinkClass}>
                  {t.contact.quick.call} · {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.socials.zalo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={quickLinkClass}
                >
                  {t.contact.quick.zalo}
                </a>
              </li>
              <li>
                <a
                  href={site.socials.messenger}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={quickLinkClass}
                >
                  {t.contact.quick.messenger}
                </a>
              </li>
              <li>
                <button type="button" onClick={copyEmail} className={quickLinkClass}>
                  {emailCopied ? `✓ ${t.contact.quick.copied}` : t.contact.quick.copyEmail}
                </button>
              </li>
            </ul>
            <p role="status" className="sr-only">
              {emailCopied ? t.contact.quick.copied : ""}
            </p>
          </div>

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

function PinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-ink/60">
      <path
        d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
