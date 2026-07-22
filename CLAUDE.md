# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Design Context

See `PRODUCT.md` and `DESIGN.md` for full detail; managed via the `impeccable` skill.

- **Register:** brand (marketing/landing site — design IS the product) · **Platform:** web
- **Product:** landing page for RulerMaker Pictures, a Hanoi production house (TV commercials, films, music videos). Primary goal: drive direct inquiries (call/email/message). Primary audience: brand/agency marketers; secondary: artists, labels, filmmakers.
- **Creative North Star: "The Tally Light"** — near-black cinematic base, one accent color used rarely and deliberately (CTA, hover, signal moments only — see The Rarity Rule in DESIGN.md), serif display + sans body, choreographed scroll/hover motion. **2026-07 client feedback pivot:** the accent was changed from crimson to signal yellow, and the near-black base was retinted teal per the client's exact hex palette (see `globals.css`) — `DESIGN.md` still describes the original crimson/chroma-0 version and needs a re-sync.
- **Anti-references:** must not read as a generic stock-footage corporate production/agency site, and must not read as a generic AI-templated landing page (cream/sand backgrounds, gradient text, uppercase eyebrows on every section, identical icon-card grids).
- `DESIGN.md` is currently a **seed** (pre-implementation placeholders for exact colors/fonts) and is now also stale against the yellow/teal repaint above. Re-run `/impeccable document` to lock in the real tokens and components.
- Typography direction confirmed for build: display = Playfair Display, body = Be Vietnam Pro.

## Commands

```bash
npm run dev     # start dev server (Next.js/Turbopack, http://localhost:3000)
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint (flat config, eslint-config-next)
```

No test suite is configured.

## Architecture

Single-page marketing site (Next.js App Router). `src/app/page.tsx` is the only route and simply composes every section in scroll order: `Header`/`ScrollProgress` → `Hero` → `About` → `Services` → `Process` → `Work` → `Partners` → `Contact` → `Footer`. Nav labels (`site.ts`) intentionally diverge from component names — "About us" → `About`, "Our Services" → `Services`, "Our project" → `Work`.

- **`src/components/`** — one file per section/primitive.
  - `Reveal.tsx` is the shared scroll-reveal wrapper (built on `motion/react`, used by nearly every section). It has three variants: `"rise"` (opacity+y, default), `"blur"` (opacity+y+filter blur, used on section headings), and `"clip"` (clip-path wipe, used on images/portfolio cards). Its `whileInView` viewport margin is intentionally asymmetric (`"0px 0px -120px 0px"`) so content sitting at the very top of a freshly-scrolled-to section still triggers.
  - `ScrollProgress.tsx` is the thin top-of-viewport progress bar tied to page scroll (`useScroll`/`useSpring`).
  - `Work.tsx` owns the portfolio grid (category filter + asymmetric bento span pattern) and its `<dialog>`-based lightbox. Each `Project` can optionally carry a `video` URL (`src/data/projects.ts`) — when set, the card previews it on hover and the lightbox plays it instead of the still; no real reel footage is wired up yet, so every current entry falls back to its image.
  - `Partners.tsx` renders the logo-grid section (`src/data/partners.ts`) over the `wall-texture` background asset, each logo grayscale-by-default with a color reveal on hover.
- **`src/data/`** — all copy/content as typed data, not hardcoded in components: `site.ts` (studio info, nav links, socials — the social URLs are placeholders pending the client's real profile links), `services.ts`, `partners.ts`, `projects.ts` (portfolio entries — currently placeholders with verified stock imagery; swap in real case studies/reel footage as they become available).
- **`src/assets/brand/`** — real brand imagery (transparent logo lockup, glass monogram, contact BTS photo); **`src/assets/icons/`** — TVC/Film/MV service icons; **`src/assets/partners/`** — the 14 partner logos; **`src/assets/textures/`** — the wall-texture background. All imported into components via static `next/image` imports rather than a public-folder path.
- **Styling**: Tailwind v4 with a CSS-based theme in `src/app/globals.css` (`@theme inline`). Colors are set to the client's exact hex palette (teal-tinted near-black neutrals + signal-yellow accent) rather than the original OKLCH crimson scale — see the note under Design Context above. **Do not add custom `--spacing-{key}` theme tokens using keys that collide with Tailwind's `max-w-*`/`w-*` size scale** (`xs`/`sm`/`md`/`lg`/`xl`/`2xl`/etc.) — Tailwind v4 shares the spacing namespace across all sizing utilities, and doing this previously caused every `max-w-md`/`max-w-xl` heading site-wide to collapse to one-word-per-line.
- **Fonts**: loaded via `next/font/google` in `src/app/layout.tsx` (Playfair Display for display, Be Vietnam Pro for body), exposed as CSS variables consumed by the `--font-display`/`--font-sans` theme tokens.
- **Icons/social image**: `src/app/icon.png` and `apple-icon.png` are static files cropped from the brand logo; `opengraph-image.tsx` is a dynamically generated (`next/og`) share image.
- **Contact form** (`Contact.tsx`) has no backend — it builds and navigates to a `mailto:` link client-side rather than submitting anywhere.
