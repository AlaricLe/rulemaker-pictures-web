<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

---
name: RulerMaker Pictures
description: A Hanoi production house for commercials, film, and music video.
---

# Design System: RulerMaker Pictures

## 1. Overview

**Creative North Star: "The Tally Light"**

The set is dark, quiet, professional — until the red light comes on. RulerMaker Pictures' visual system is a near-black cinematic base that stays out of the way, with a single crimson accent (hue ~10°, "recording cue" red) reserved for the moments that matter: the primary CTA, a hover state, the signal that says *we're rolling*. This is a restrained strategy, not a drenched one — the red earns attention by its rarity, the same way a tally light means nothing until it's lit. Serif display type carries the editorial, prestige-film register of the headlines; a clean sans handles body copy so the craft reads as considered, not decorative. Motion is choreographed, not decorative flourish: scroll-driven reveals and hover-to-play previews that make the portfolio feel like footage, not a static brochure. This system explicitly rejects the generic stock-footage corporate production-house look, and rejects reading as a generic AI-templated landing page — no cream/sand backgrounds, no gradient text, no uppercase eyebrow above every section, no identical icon-card grids.

**Key Characteristics:**
- Near-black cinematic base; the surface disappears so the work and the red accent carry the page.
- One accent color, deployed rarely and deliberately — never decorative, always a signal.
- Serif display headlines against clean sans body copy: editorial weight without ornamentation.
- Choreographed motion (scroll reveals, hover-to-play video) — motion as craft, not decoration.

## 2. Colors

**The Tally Light Rule.** The near-black base is chroma-0 (true black/near-black, no hue tint) so the crimson accent is the only saturated color on the page; it never has to compete with a tinted background.

### Primary
- **Recording Red** (crimson, hue ~10°) `[exact OKLCH to be resolved during implementation]`: reserved for the primary CTA (contact/call/email), key hover states, and the one or two "signal" moments per section. Used sparingly — this is a restrained strategy, not a drenched one.

### Neutral
- **Near-Black** `[to be resolved during implementation]`: the dominant background across the page — true black or near-black, zero chroma.
- **Raised Black** `[to be resolved during implementation]`: bg pulled slightly lighter for cards/panels/sections that need to separate from the base without introducing a second color.
- **Paper White** `[to be resolved during implementation]`: primary text color, ≥7:1 contrast against Near-Black.
- **Muted Gray** `[to be resolved during implementation]`: secondary/caption text, ink pulled ~40% toward the background, ≥3.5:1 contrast against Near-Black.

### Named Rules
**The Rarity Rule.** Recording Red should never exceed roughly 10% of any given screen. If it's on more than the CTA, one hover state, and one accent detail per section, pull it back.

## 3. Typography

**Display Font:** Serif `[specific family to be chosen at implementation — editorial, confident, not decorative-script]`
**Body Font:** Sans `[specific family to be chosen at implementation — clean, high-legibility]`

**Character:** Editorial contrast: a serif with enough weight to feel like a film title card, paired with a sans body that reads as considered rather than corporate.

### Hierarchy
- **Display** (serif, large clamp, tight line-height): hero headline and major section titles — the "title card" moments.
- **Headline** (serif, mid-size): sub-section headers (Services, Selected Work, About, Contact).
- **Title** (sans, medium weight): project titles in the portfolio grid, card headers.
- **Body** (sans, regular weight, 65–75ch max line length): descriptive copy, About section, project detail text.
- **Label** (sans, small size, slight letter-spacing): metadata — category tags, dates, contact labels. Used deliberately, not as a default eyebrow on every section.

### Named Rules
**The Title Card Rule.** Display type is reserved for moments that deserve a full pause — the hero and section headers only. Everything else uses Headline, Title, or Body.

## 4. Elevation

Layered, not flat: motion is choreographed, so depth is used to support that — cards and panels lift subtly on hover/focus (e.g. as portfolio items respond to interaction), and the Raised Black surface tier gives sections a sense of physical layering against the Near-Black base. Shadows stay dark and diffuse (never a light drop-shadow on a dark base) — depth reads through subtle lightness shifts and motion more than through visible shadow.

### Named Rules
**The Signal Elevation Rule.** Elevation changes (lift, glow) happen in response to interaction — hover, focus, active state — not as decoration on static elements.

## 5. Components

`[No components exist yet — this is a pre-implementation seed. Re-run /impeccable document once the header/nav, portfolio cards, buttons, and contact form are built to extract real component specs.]`

## 6. Do's and Don'ts

### Do:
- **Do** keep Recording Red rare and deliberate — CTA, hover, one signal moment per section (The Rarity Rule).
- **Do** let the near-black base stay chroma-0; introduce depth through the Raised Black tier and motion, not through a second background color.
- **Do** reserve Display serif type for the hero and section headers only (The Title Card Rule).
- **Do** build motion as choreography that supports the video-first portfolio (scroll reveals, hover-to-play previews), always with a `prefers-reduced-motion` alternative.

### Don't:
- **Don't** build a generic stock-footage corporate production/agency site — no default blue-gradient corporate template feel.
- **Don't** let this read as a generic AI-templated landing page: no cream/sand background, no gradient text, no tiny uppercase eyebrow above every section, no identical icon-card grid repeated across Services/Process/About.
- **Don't** use Recording Red as a general accent color (links, borders, decorative dividers everywhere) — it loses its meaning as a signal the moment it's common.
- **Don't** add a colored `border-left`/`border-right` stripe as a card accent, or gradient-clipped text for emphasis — use weight, size, or the Recording Red signal instead.
