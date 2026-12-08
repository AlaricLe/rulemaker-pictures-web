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
- **Category** — one of `TVC`, `Film`, `Music Video`, `Event` (exact strings, this is a closed union). A new category means adding it to `ProjectCategory` in `types.ts`, `projectCategories` in `projects.ts`, and `work.categories` in both locale files.
- **Date** — ISO `YYYY-MM-DD`. This is the shoot/release date, not "today".
- **Credits** (all optional, include only what's known): `productionHouse`, `director`, `producer`, `dop`.
- **Thumbnail image** — a file path the user provides, or ask them to supply one. Must end up as `.webp`.
- **Videos** (optional, one or more) — Google Drive **share links**. From each `https://drive.google.com/file/d/<FILE_ID>/view?...` URL extract `<FILE_ID>`; that's all `driveEmbedUrl()` needs. Several cuts → the lightbox shows a "Video 1 / Video 2" switcher. A Drive **folder** link isn't embeddable — list its files (Google Drive connector `search_files` with `parentId = '<folderId>'`) and use the video files inside. No video → the lightbox falls back to the still image.
- **Summary** — one sentence, English and Vietnamese (see existing entries for tone: terse, factual, "A TVC produced for X.").
- **Image alt text** — English and Vietnamese, describing the thumbnail.

## 2. Derive the slug

Kebab-case, ending in a category suffix: `-tvc` for TVC, `-mv` for Music Video, `-film` for Film, `-event` for Event. E.g. `client-name-project-tvc`. This slug is used as the filename stem, the `ProjectSlug` union member, and the i18n dictionary key — it must be **identical** in all four places below.

## 3. Add the thumbnail asset

No thumbnail supplied? Pull a frame from the project's own video. Drive serves a poster at `https://drive.google.com/thumbnail?id=<FILE_ID>&sz=w1920`, but it's often an intro/black frame. For a better pick, AVFoundation (`AVURLAsset` + `AVAssetImageGenerator`, run via `swift`) can read frames straight from `https://drive.usercontent.google.com/download?export=download&confirm=t&id=<FILE_ID>` using HTTP range requests — no full multi-GB download; pass `AVURLAssetOverrideMIMETypeKey: "video/quicktime"` for `.mov` files. Prefer frames without burned-in subtitles/titles (the card title sits at the bottom) and crop off letterbox bars.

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
2. Build each video's embed URL with the existing `driveEmbedUrl("<FILE_ID>")` helper — don't hand-write the iframe URL.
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
  videos: [driveEmbedUrl("<FILE_ID>")], // one entry per cut; omit entirely if there's no video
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
- `projectCategories` drives the filter pills in `src/components/Work.tsx`; categories with no projects are hidden automatically.
- The bento layout (`getCardLayout()` in `Work.tsx`) is derived from the item count, so a new card slots in without holes — no manual span assignment needed.
