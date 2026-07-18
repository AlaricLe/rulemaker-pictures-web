import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-bg">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-12 px-6 py-16 sm:px-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-2xl font-semibold text-ink">{site.shortName}</p>
          <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-muted">
            {site.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink/80 transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
              Contact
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
              Studio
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
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
