"use client";

import Image from "next/image";
import { navLinks, site } from "@/data/site";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/i18n/LanguageProvider";
import logo from "@/assets/brand/logo-transparent.webp";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-ink/10 bg-bg">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-12 px-6 py-16 sm:px-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <Image src={logo} alt={site.shortName} sizes="338px" className="h-16 w-auto" />
          <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-muted">
            {t.footer.tagline}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t.footer.socialAria.facebook}
              className="text-ink/70 transition-colors duration-200 hover:text-primary"
            >
              <FacebookIcon />
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t.footer.socialAria.instagram}
              className="text-ink/70 transition-colors duration-200 hover:text-primary"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.socials.zalo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t.footer.socialAria.zalo}
              className="text-ink/70 transition-colors duration-200 hover:text-primary"
            >
              <ZaloIcon />
            </a>
            <a
              href={site.socials.vimeo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t.footer.socialAria.vimeo}
              className="text-ink/70 transition-colors duration-200 hover:text-primary"
            >
              <VimeoIcon />
            </a>
          </div>
          <LanguageSwitcher className="mt-6" />
        </div>

        <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
              {t.footer.navigate}
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink/80 transition-colors duration-200 hover:text-ink"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
              {t.footer.contact}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="transition-colors duration-200 hover:text-ink"
                >
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors duration-200 hover:text-ink break-all"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
              {t.footer.studio}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10 px-6 py-6 sm:px-10">
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. {t.footer.rightsReserved}
        </p>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 8.5H16.5V5.3C16.16 5.26 15 5.17 13.65 5.17C10.82 5.17 8.89 6.91 8.89 10.08V12.7H5.75V16.28H8.89V22H12.58V16.28H15.6L16.08 12.7H12.58V10.44C12.58 9.4 12.86 8.5 14.5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ZaloIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5C6.75 3.5 2.5 7.14 2.5 11.62C2.5 14.5 4.27 17.03 7 18.53C6.82 19.2 6.42 20.4 6.32 20.75C6.19 21.19 6.5 21.24 6.7 21.11C6.86 21 8.86 19.66 9.75 19.06C10.47 19.19 11.22 19.25 12 19.25C17.25 19.25 21.5 15.61 21.5 11.13C21.5 6.65 17.25 3.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 9.6H11.4L8.2 13.6H11.6M13 9.6V13.6M14 9.6H16.3L14 13.6H16.4"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VimeoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 7.4C21.9 9.3 20.55 11.85 17.97 15.04C15.3 18.38 13.05 20.05 11.22 20.05C10.1 20.05 9.16 19.02 8.4 16.95C7.9 15.15 7.4 13.36 6.9 11.56C6.35 9.5 5.76 8.46 5.13 8.46C4.99 8.46 4.51 8.75 3.7 9.33L2.83 8.2C3.72 7.42 4.6 6.63 5.46 5.85C6.65 4.81 7.54 4.26 8.13 4.21C9.53 4.08 10.39 5.04 10.71 7.09C11.06 9.31 11.3 10.7 11.43 11.25C11.82 13.03 12.25 13.92 12.72 13.92C13.08 13.92 13.63 13.34 14.35 12.18C15.07 11.02 15.46 10.14 15.52 9.53C15.63 8.51 15.24 8 14.35 8C13.93 8 13.5 8.1 13.05 8.29C13.91 5.48 15.56 4.12 17.98 4.2C19.79 4.25 22.05 5.36 22 7.4Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
