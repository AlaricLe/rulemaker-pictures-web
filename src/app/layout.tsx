import type { Metadata } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

// Self-hosted (OFL, src/assets/fonts/OFL.txt) instead of next/font/google:
// Turbopack's Google font loader intermittently failed builds on Vercel with
// "next/font/google queries have exactly one entry" (reproduced locally when
// its font cache is shared/stale). Local files take the network and that
// loader out of the build entirely.
//
// Files are subset to Google's `latin` + `vietnamese` ranges from the
// google/fonts originals. Playfair is the variable font clamped to wght
// 500–600 — the only weights the UI uses (font-medium / font-semibold).
const playfairDisplay = localFont({
  variable: "--font-playfair-display",
  src: "../assets/fonts/PlayfairDisplay-latin-vi-wght500-600.woff2",
  weight: "500 600",
  style: "normal",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const beVietnamPro = localFont({
  variable: "--font-be-vietnam-pro",
  src: [
    { path: "../assets/fonts/BeVietnamPro-Regular-latin-vi.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/BeVietnamPro-Medium-latin-vi.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/BeVietnamPro-SemiBold-latin-vi.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  fallback: ["-apple-system", "Segoe UI", "sans-serif"],
});

const siteUrl = "https://rulemakerpictures.vn";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rulemaker Pictures — Hanoi Production House",
    template: "%s — Rulemaker Pictures",
  },
  description:
    "A Hanoi-based production house specializing in TV commercials, films, and music videos. We bring creative, professional, and distinctive ideas to life through high-quality visual storytelling.",
  openGraph: {
    title: "Rulemaker Pictures — Hanoi Production House",
    description:
      "TV commercials, films, and music videos that don't look like everyone else's. Hanoi-based, professionally produced, distinctively told.",
    url: siteUrl,
    siteName: "Rulemaker Pictures",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rulemaker Pictures — Hanoi Production House",
    description:
      "TV commercials, films, and music videos that don't look like everyone else's.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${beVietnamPro.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[var(--z-toast)] focus-visible:rounded focus-visible:bg-primary focus-visible:px-4 focus-visible:py-2 focus-visible:text-on-primary"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
