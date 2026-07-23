---
name: add-project
description: Use when the user wants to add, insert, or register a new portfolio entry in the "Our Projects" / Work section of this site (a new TVC, Film, or Music Video case study) — e.g. "add this project to Our Projects", "we shot a new TVC, put it on the site", "add a new case study". Not for editing an existing project's copy/credits (just edit the files directly) or for changes to the Work section's layout/behavior.
user-invocable: true
argument-hint: "[project name or slug]"
---

Adds one new portfolio card to the Work ("Our Projects") section. A single project is wired across **five files** that must stay in sync — this skill is the checklist so none get missed.

## 1. Gather what you need before editing

Ask the user for anything missing:

- **Title** — display name, English and Vietnamese (can differ; see existing entries like `bao-tin-minh-chau-tet-tvc` for bilingual-title style).
- **Category** — one of `TVC`, `Film`, `Music Video` (exact strings, this is a closed union).
- **Date** — ISO `YYYY-MM-DD`. This is the shoot/release date, not "today".
- **Credits** (all optional, include only what's known): `productionHouse`, `director`, `producer`, `dop`.
- **Thumbnail image** — a file path the user provides, or ask them to supply one. Must end up as `.webp`.
- **Video** (optional) — a Google Drive **share link**. If given a normal `https://drive.google.com/file/d/<FILE_ID>/view?...` URL, extract `<FILE_ID>`; that's all `driveEmbedUrl()` needs. If no video, the lightbox falls back to the still image automatically — that's fine and already the default for most current entries.
- **Summary** — one sentence, English and Vietnamese (see existing entries for tone: terse, factual, "A TVC produced for X.").
- **Image alt text** — English and Vietnamese, describing the thumbnail.

## 2. Derive the slug

Kebab-case, ending in a category suffix: `-tvc` for TVC, `-mv` for Music Video, `-film` for Film (no existing Film example yet, but stay consistent). E.g. `client-name-project-tvc`. This slug is used as the filename stem, the `ProjectSlug` union member, and the i18n dictionary key — it must be **identical** in all four places below.

## 3. Add the thumbnail asset

Place the image at `src/assets/work/<slug>.webp`. If the source file isn't already `.webp`, convert it (e.g. `cwebp -q 80 input.jpg -o src/assets/work/<slug>.webp`). Match the rough file size of siblings in that folder (~30–370 KB) — don't ship an unoptimized multi-MB file.

## 4. Register the slug type — `src/i18n/types.ts`

Add the new slug as a member of the `ProjectSlug` union:

```ts
export type ProjectSlug =
  | "sun-phuquoc-airways-tvc"
  | ...
  | "the-cassette-tua-dem-nay-mv"
  | "<new-slug>";
```

Skip this and TypeScript will fail on the next two steps (the `projects` array and both i18n dictionaries are typed against this union).

## 5. Add the project data — `src/data/projects.ts`

1. Import the thumbnail at the top with the other `@/assets/work/*` imports.
2. If there's a video, build its embed URL with the existing `driveEmbedUrl("<FILE_ID>")` helper — don't hand-write the iframe URL.
3. Insert a new entry into the `projects` array.

**Important — insert in date order, don't just append.** There is no runtime sort (`grep -rn "\.sort(" src/` returns nothing); the array's literal order *is* the display/newest-first order. Find the correct position by comparing `date` against neighboring entries and insert there, even though the misleading part is that the field-level comment claims ordering is "driven" by `date` — in practice you are responsible for keeping the array sorted.

```ts
{
  slug: "<new-slug>",
  category: "TVC", // or "Film" / "Music Video"
  date: "YYYY-MM-DD",
  credits: {
    productionHouse: "Rulemakerpicturesvn", // omit any credit field that's unknown
    director: "...",
    producer: "...",
    dop: "...",
  },
  image: newSlugThumb,
  video: driveEmbedUrl("<FILE_ID>"), // omit entirely if there's no video
},
```

## 6. Add English copy — `src/i18n/en.ts`

Under `work.projects`, add (matching insertion position isn't required here, dictionary key order is cosmetic):

```ts
"<new-slug>": {
  title: "...",
  summary: "...",
  imageAlt: "...",
},
```

## 7. Add Vietnamese copy — `src/i18n/vi.ts`

Same shape, under that file's `work.projects`, with Vietnamese `title`/`summary`/`imageAlt`. Do not skip this — `Dictionary["work"]["projects"]` is `Record<ProjectSlug, ...>`, so both locale files must have every slug or the build fails type-checking.

## 8. Verify

Run `npm run lint` and `npm run build` (or at minimum let `tsc` run as part of `next build`) to confirm:
- No missing-key errors on either `Dictionary` implementation.
- No unused-import or missing-import errors on the thumbnail.

Then start `npm run dev` and check the new card renders in the Work grid, filters correctly under its category, and opens in the lightbox with the right copy/credits/video (or falls back to the still image if no video was provided).

## Reference: current shape (for context, don't hardcode against it)

- `Project` type and `driveEmbedUrl()` live in `src/data/projects.ts`.
- `projectCategories` (`["TVC", "Film", "Music Video"]`) drives the filter pills in `src/components/Work.tsx` — no change needed there for a new project, only for a new category.
- The bento grid span pattern (`spanPattern` in `Work.tsx`) is index-based (`i % spanPattern.length`), so a new card just slots into the existing rhythm — no manual span assignment needed.
