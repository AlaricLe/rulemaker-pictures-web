import type { Metadata } from "next";
import { Playfair_Display, Be_Vietnam_Pro } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  // Only the weights the UI uses (font-medium / font-semibold); 700 and italic
  // were downloaded but never rendered.
  weight: ["500", "600"],
  style: ["normal"],
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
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
