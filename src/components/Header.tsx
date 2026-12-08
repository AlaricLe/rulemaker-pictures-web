"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, site } from "@/data/site";
import { Button } from "@/components/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/i18n/LanguageProvider";
import logo from "@/assets/brand/logo-transparent.webp";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const focusableSelector = 'a[href], button:not([disabled])';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const toggleButton = toggleButtonRef.current;
    const mainEl = document.getElementById("main-content");
    const footerEl = document.querySelector("footer");
    mainEl?.setAttribute("inert", "");
    footerEl?.setAttribute("inert", "");

    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>(focusableSelector);
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab" || !first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      mainEl?.removeAttribute("inert");
      footerEl?.removeAttribute("inert");
      toggleButton?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[var(--z-sticky)] transition-colors duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          scrolled ? "bg-bg/90 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-6 py-3 sm:px-10">
          <a href="#top" className="flex items-center" aria-label={site.shortName}>
            <Image
              src={logo}
              alt={site.shortName}
              priority
              sizes="(min-width: 640px) 254px, 190px"
              className="h-9 w-auto sm:h-12"
            />
          </a>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-base text-ink/80 transition-colors duration-200 hover:text-ink"
              >
                {t.nav[link.key]}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-6 md:flex">
            <LanguageSwitcher />
            <Button href="#contact" variant="primary" className="text-xs uppercase">
              {t.common.startProject}
            </Button>
          </div>

          <button
            ref={toggleButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center text-ink md:hidden"
            aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={panelRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[var(--z-modal)] flex flex-col bg-bg md:hidden"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Image src={logo} alt={site.shortName} sizes="190px" className="h-9 w-auto" />
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center text-ink"
                aria-label={t.common.closeMenu}
                onClick={() => setMenuOpen(false)}
              >
                <MenuIcon open={true} />
              </button>
            </div>

            <nav
              className="flex flex-1 flex-col justify-center gap-2 px-8"
              aria-label="Mobile"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display py-3 text-4xl font-medium text-ink"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.05, ease: [0.25, 1, 0.5, 1] }}
                >
                  {t.nav[link.key]}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-ink/10 px-8 py-8">
              <LanguageSwitcher />
              <Button
                href="#contact"
                variant="primary"
                className="uppercase"
                onClick={() => setMenuOpen(false)}
              >
                {t.common.startProject}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M5 5L17 17M17 5L5 17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 6H19M3 11H19M3 16H19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
