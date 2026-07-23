---
name: Rulemaker Pictures
description: A Hanoi production house for TV commercials, films, and music videos.
colors:
  bg: "#0c1011"
  surface-1: "#1e292a"
  surface-2: "#3d5154"
  surface-3: "#557072"
  ink: "#def1ff"
  muted: "#99b0b8"
  primary: "#fce205"
  primary-hover: "#fdea33"
  primary-active: "#d9c400"
  on-primary: "#0c1011"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 4vw + 1rem, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.8125rem, 3vw + 1.5rem, 3.375rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(1.25rem, 1vw + 1rem, 1.875rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
  body:
    fontFamily: "Be Vietnam Pro, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Be Vietnam Pro, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  sm: "0.125rem"
  md: "0.375rem"
  full: "9999px"
spacing:
  section-y: "6rem"
  section-y-sm: "8rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  filter-pill-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
  filter-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
---

# Design System: Rulemaker Pictures

## 1. Overview

**Creative North Star: "The Tally Light"**

The set is dark, quiet, professional — until the signal light comes on. Rulemaker Pictures' visual system is a near-black cinematic base that stays out of the way, with a single accent color reserved for the moments that matter: the primary CTA, a hover state, the signal that says *we're rolling*. This is a restrained strategy, not a drenched one — the accent earns attention by its rarity, the same way a tally light means nothing until it's lit. **2026-07 rebrand:** per the client's exact palette, the base shifted from chroma-0 black to a teal-tinted near-black, and the signal shifted from crimson to signal yellow — the metaphor and the rarity discipline carried through unchanged; only the hue did not. Serif display type carries the editorial, prestige-film register of the headlines; a clean sans handles body copy so the craft reads as considered, not decorative. Motion is choreographed, not decorative flourish: scroll-driven reveals, a pulsing CTA, and a blinking "recording" cue in the hero that make the page feel like it's live, not a static brochure. This system explicitly rejects the generic stock-footage corporate production-house look, and rejects reading as a generic AI-templated landing page — no cream/sand backgrounds, no gradient text, no uppercase eyebrow above every section, no identical icon-card grids.

**Key Characteristics:**
- Teal-tinted near-black cinematic base; the surface stays out of the way so the work and the yellow accent carry the page.
- One accent color, deployed rarely and deliberately — never decorative, always a signal.
- Serif display headlines against clean sans body copy: editorial weight without ornamentation.
- Choreographed motion (scroll reveals, a live "recording" cue, a pulsing CTA) — motion as craft, not decoration.

## 2. Colors

**The Tally Light Rule.** The base stays a near-black, teal-tinted neutral scale so Signal Yellow is the only saturated color on the page; it never has to compete with a second hue.

### Primary
- **Signal Yellow** (`#fce205`): reserved for the primary CTA (contact/call/email), the active filter/category state, focus rings, and the one or two "signal" moments per section (the hero CTA's pulse glow, the Process section's progress rule). Used sparingly — this is a restrained strategy, not a drenched one.
  - **Hover** (`#fdea33`): lighter step, used on `:hover` for primary buttons.
  - **Active** (`#d9c400`): darker step, used on `:active`/pressed state.

### Neutral
- **Deep Teal Black** (`#0c1011`): the dominant background across the page (`bg`) — near-black with a faint teal tint, not chroma-0.
- **Raised Teal** (`#1e292a`): one step up (`surface-1`) — used for sections that need to separate from the base without introducing a second hue (About, Process, Partners, the Work lightbox panel).
- **Mid Teal** (`#3d5154`) / **Bright Teal** (`#557072`): reserved deeper elevation tiers (`surface-2`/`surface-3`) defined in the token scale but not yet consumed by a component — available for a third layering step before a new tier is introduced.
- **Paper Ice** (`#def1ff`): primary text color (`ink`), a cool near-white with a faint blue cast that echoes the teal base — ≥7:1 contrast against Deep Teal Black.
- **Muted Teal-Gray** (`#99b0b8`): secondary/caption text (`muted`) — labels, timestamps, footer copy, placeholder text.
- **On-Primary** (`#0c1011`): text/icon color placed directly on Signal Yellow (buttons, active pills) — reuses the base black so the accent never needs a second dedicated ink.

### Named Rules
**The Rarity Rule.** Signal Yellow should never exceed roughly 10% of any given screen. If it's on more than the CTA, one hover/active state, and one accent detail per section, pull it back.

## 3. Typography

**Display Font:** Playfair Display (with Georgia, serif fallback)
**Body Font:** Be Vietnam Pro (with -apple-system, Segoe UI, sans-serif fallback)

**Character:** Editorial contrast: a serif with enough weight to feel like a film title card, paired with a sans body that reads as considered rather than corporate.

### Hierarchy
- **Display** (semibold 600, `clamp(2.25rem, 4vw + 1rem, 3.75rem)`, line-height 1.05, tracking -0.02em): the hero headline only — the one "title card" moment per page.
- **Headline** (semibold 600, `clamp(2.8125rem, 3vw + 1.5rem, 3.375rem)`, line-height 1.15, tracking -0.01em): section headers (Our Services, Our Projects, Get in touch) — larger than the hero on desktop, deliberately, since these repeat down the page and need to hold their own without the hero's supporting video.
- **Title** (medium 500, `clamp(1.25rem, 1vw + 1rem, 1.875rem)`, line-height 1.2): service names, project-card titles, process-step names.
- **Body** (regular 400, 0.875rem–1rem, line-height 1.6, max 46–65ch): descriptive copy — About paragraphs, service/process descriptions, project summaries, form labels.
- **Label** (medium 500, 0.75rem, tracking 0.08em, uppercase): metadata — hero eyebrow, project category + year, footer column headers. Used deliberately (three places total), not as a default eyebrow on every section.

### Named Rules
**The Title Card Rule.** Display type is reserved for the hero headline alone — even section headers use the (larger, but not-quite-Display) Headline role, so the hero's single "pause" moment stays singular.

## 4. Elevation

Flat by default, layered through tone rather than shadow: there is no card-drop-shadow anywhere in the system. Depth is conveyed by the Raised Teal (`surface-1`) tier sitting one step above Deep Teal Black, by `border-t border-ink/10` hairlines separating sections, and by motion (scale-up on hover, clip-path reveals). The one true shadow in the system is a glow, not a drop-shadow: the hero's primary CTA pulses with a soft `box-shadow` bloom in Signal Yellow at 30% opacity, reinforcing the "recording" motif rather than lifting the button off the page.

### Shadow Vocabulary
- **Signal Glow** (`box-shadow: 0 0 18px 4px rgba(252, 226, 5, 0.3)`, paired with a `scale(1.035)` pulse): the hero primary CTA only (`animate-cta-pulse`) — a live, breathing accent, not a static elevation cue.

### Named Rules
**The Signal Elevation Rule.** Elevation changes happen in response to interaction (hover scale on portfolio cards, the CTA's pulse) or as a structural tier (Raised Teal sections), never as decoration on a static element.

## 5. Components

### Buttons
- **Shape:** rounded-sm (`2px`), `min-height: 44px` for tap-target size.
- **Primary:** Signal Yellow background, On-Primary text, `12px 24px` padding, `font-medium`, tracking-wide, uppercase in CTA contexts. Hover → Signal Yellow Hover; active → Signal Yellow Active; focus-visible → 2px outline in Signal Yellow Hover, 2px offset.
- **Ghost:** transparent background, `1px` border in `ink` at 25% opacity, Ink text. Hover brightens the border to 60% opacity. Used for secondary CTAs (hero's "watch the work" action) so Signal Yellow stays reserved for the primary path.
- Both variants share a single `<Button>` component with `variant="primary" | "ghost"` — no separate danger/warning/success variants exist.

### Filter / Toggle Pills
- **Style:** fully rounded (`rounded-full`), `1px` border.
- **Active state:** Signal Yellow background + border, On-Primary text (Contact form's project-type picker).
- **Alternate (text-only) style:** the Work section's category filter uses the same active/inactive logic but as plain text (Signal Yellow when active, Ink/60 → Ink on hover when not) rather than a pill — same interaction contract, lighter visual weight for a denser control cluster.

### Cards (Portfolio Grid)
- **Corner Style:** rounded-sm.
- **Background:** the project thumbnail itself; a `bg-gradient-to-t from-bg via-bg/10 to-transparent` scrim rises on hover to carry the category/title overlay.
- **Shadow Strategy:** none — depth comes from the `scale-105` image zoom and the scrim opacity shift on hover (see Elevation).
- **Layout:** asymmetric bento grid (one 4×2 span "hero" card, five 2×1 cards), index-driven so any number of filtered results still fills the rhythm.

### Inputs / Fields
- **Style:** no border box — a single `border-b` (bottom rule only) in `ink` at 25% opacity, transparent background, generous `min-height: 44px`.
- **Focus:** the bottom rule shifts to Signal Yellow (`focus:border-primary`); no glow or box-shadow.
- **Placeholder:** Muted Teal-Gray.
- This is a deliberately unboxed, editorial form style — it reads as a signature sheet, not a SaaS form.

### Navigation
- **Style:** transparent over the hero, gaining a translucent `bg-bg/90` + backdrop-blur once scrolled past 64px. Links are `ink/80`, brightening to full `ink` on hover — no active-route underline.
- **Mobile:** full-screen overlay panel in Deep Teal Black, nav links promoted to Display-scale serif type, staggered entrance.
- **Language switcher:** a bare `EN / VI` text toggle (no flags, no dropdown) — the active locale is full Ink, the inactive one is `ink/70` brightening on hover.

### Lightbox (signature component)
`Work.tsx`'s project detail view: a native `<dialog>` at `max-width: 64rem` on a Raised Teal (`surface-1`) panel, backdrop in `bg/85` with blur. Opens with a `<video>`/Google-Drive-iframe or the still image at the top (16:9), credits rendered as a definition list below. This is the one place in the system a secondary surface tier and a modal pattern both appear — reserved for this single, high-intent moment (someone about to evaluate a full case study).

## 6. Do's and Don'ts

### Do:
- **Do** keep Signal Yellow rare and deliberate — CTA, one hover/active state, one signal moment per section (The Rarity Rule).
- **Do** let the teal-tinted near-black base carry the page; introduce depth through the Raised Teal (`surface-1`) tier and motion, not through a second accent color.
- **Do** reserve Display serif type for the hero headline only (The Title Card Rule); section headers use the (larger) Headline role instead.
- **Do** build motion as choreography that supports the video-first portfolio (scroll reveals, hover-to-scale cards, the pulsing CTA), always with a `prefers-reduced-motion` alternative — every `animate-*` keyframe in `globals.css` has one.
- **Do** keep form fields unboxed (bottom-rule only) rather than defaulting to bordered input boxes.

### Don't:
- **Don't** build a generic stock-footage corporate production/agency site — no default blue-gradient corporate template feel.
- **Don't** let this read as a generic AI-templated landing page: no cream/sand background, no gradient text, no tiny uppercase eyebrow above every section, no identical icon-card grid repeated across Services/Process/About.
- **Don't** use Signal Yellow as a general accent color (links, borders, decorative dividers everywhere) — it loses its meaning as a signal the moment it's common.
- **Don't** add a colored `border-left`/`border-right` stripe as a card accent, or gradient-clipped text for emphasis — use weight, size, or the Signal Yellow signal instead.
- **Don't** add a drop-shadow to cards or panels to fake elevation — this system conveys depth through the Raised Teal tier and motion, not shadow (The Signal Elevation Rule).
