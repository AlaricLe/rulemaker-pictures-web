# RulerMaker Pictures — Landing Page

## Context
RulerMaker Pictures is a Hanoi-based production house (TV commercials, films, music videos). The repo (`rulermaker-web`) is currently empty (just `README.md` + `LICENSE`) — this is a greenfield build. The visual reference is a Behance case study for "Wen Launch," a full-service agency site; Behance's gallery is image-only (no fetchable text/structure), so this plan follows the well-established conventions of that genre — bold cinematic hero, portfolio/work grid with video hover previews, services, process, contact — rather than pixel-matching the reference directly.

**Assumptions made to keep moving** (flag any of these if you want something different, easy to change before build starts):
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion. Good fit for a media-heavy, animation-forward site; deploys cleanly to Vercel.
- **Content:** Built with realistic placeholder copy/media (using the description you gave) and a clearly swappable data layer, since no real reel/photo/logo assets were provided yet.
- **Language:** English only for v1 (matches the description provided). Content is centralized in one data file so a VI translation could be layered in later without restructuring.
- **Contact:** No backend/email service. Phone/email are `tel:`/`mailto:` links; the contact form (if included) submits via `mailto:` — no API keys or third-party form service required for v1.

## Site Structure (single-page landing, sectioned)
1. **Header/Nav** — logo, sticky nav (Work, Services, About, Contact), mobile menu.
2. **Hero** — full-bleed looping showreel video or bold typographic statement + tagline, scroll cue.
3. **Services** — TVCs, Films, Music Videos (+ maybe Post-Production) as a 3–4 card grid.
4. **Selected Work / Portfolio** — grid of project cards (thumbnail → video preview on hover), filterable by category (Commercial/Film/MV); clicking opens a project detail modal or lightbox (not separate pages, to keep v1 scoped).
5. **About** — short studio story tying to the description, based in Hanoi, values (creative/professional/distinctive).
6. **Process/Why Us** (optional, lightweight) — 3–4 step strip (Concept → Production → Post → Delivery).
7. **Contact / CTA** — address, phone (click-to-call), email (click-to-email), embedded map, simple inquiry form (mailto-based).
8. **Footer** — logo, socials placeholder, address/contact repeat, copyright.

## Design Direction
- Dark, cinematic base theme (near-black background, high-contrast type) typical of production-house sites, with one accent color to be chosen.
- Large, confident display typography for hero/section headers; a clean sans for body.
- Video-first: hover-to-play previews on work grid, muted/looping hero reel.
- Subtle scroll-triggered fade/slide-in animations (Framer Motion), cursor-aware hover states on cards.
- Fully responsive: mobile stacks to single column, nav collapses to a drawer.

## Data & Content Layer
- `src/data/site.ts` — studio info: name, tagline, description, address, phone, email (from the brief).
- `src/data/services.ts` — service list (TVC, Film, MV).
- `src/data/projects.ts` — array of placeholder project entries: `{ title, category, thumbnail, videoUrl?, year }`.
- Placeholder media: royalty-free stock stills/looping clips or solid-color/gradient placeholders labeled clearly as such, stored under `public/media/`.

## Implementation Steps
1. Scaffold Next.js + TypeScript + Tailwind project (`create-next-app`), set up ESLint/Prettier.
2. Add Framer Motion, configure Tailwind theme (colors, fonts) and base layout (`layout.tsx`, global fonts via `next/font`).
3. Build data layer files (site info, services, placeholder projects).
4. Build layout shell: Header/Nav + Footer, responsive nav drawer.
5. Build Hero section.
6. Build Services section.
7. Build Work/Portfolio grid + filter + hover-preview + lightbox/modal for project detail.
8. Build About section.
9. Build Process strip (optional, include if time allows).
10. Build Contact section (address/map embed, tel/mailto links, mailto-based form).
11. Wire up scroll animations across sections.
12. Responsive pass (mobile/tablet/desktop breakpoints) + accessibility pass (alt text, focus states, contrast).
13. Add favicon/meta tags/Open Graph basics, `README.md` update with run instructions.

## Verification
- `npm run dev` and manually walk the page: hero loads, nav links scroll to sections, work grid hover-preview and filter work, contact links open `tel:`/`mailto:` correctly, mobile menu opens/closes.
- Resize to mobile/tablet widths to confirm responsive behavior (no horizontal scroll, readable type).
- `npm run build` to confirm a clean production build.
- Run Lighthouse (or `next build` + `next start`) to sanity-check performance/accessibility scores given video-heavy content.
