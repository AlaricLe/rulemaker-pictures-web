# RulerMaker Pictures

Landing page for RulerMaker Pictures, a Hanoi-based production house for TV
commercials, films, and music videos.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and Motion. See
`PRODUCT.md` and `DESIGN.md` for the brand/design brief this build follows,
and `PLAN.md` for the original implementation plan.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## CI / Deployment

- **CI** — `.github/workflows/ci.yml` runs `npm ci`, `npm run lint` and
  `npm run build` on every push to `main` and every pull request. Keep
  `package-lock.json` in sync with `package.json` (commit it after
  `npm install`), otherwise `npm ci` fails.
- **CD** — Vercel's Git integration: merging/pushing to `main` deploys to
  production; every other branch/PR gets a preview deployment whose URL is
  posted on the PR. No Vercel tokens live in this repo.

## Notes

- Portfolio entries in `src/data/projects.ts` are real client work (per the
  2026-07 feedback packet), newest-first — the array order is manual, there
  is no runtime sort. Use the `add-project` skill
  (`.claude/skills/add-project/`) when adding a new one; it's a five-file
  change (asset, `ProjectSlug` type, data entry, EN copy, VI copy).
- Colors are hex values in `src/app/globals.css` (client-specified
  teal-tinted dark neutrals + signal-yellow accent, 2026-07 rebrand); see
  `DESIGN.md` for the palette rationale (the "Tally Light" system) — note
  `DESIGN.md` predates the rebrand and needs a `/impeccable document`
  re-sync.
- The site is bilingual (English/Vietnamese) via `src/i18n/` — copy lives in
  `en.ts`/`vi.ts` against a shared `Dictionary` type, not hardcoded in
  components.
