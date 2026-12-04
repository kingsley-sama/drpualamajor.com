# Dr. Paul Amajor — Design System

A white-first, editorial design system for the personal-brand website of **Dr. Paul Amajor, MD, FACHE** — healthcare leader, executive strategist, philanthropist, mentor/coach and faith-driven speaker — and his nonprofit **Ignite Minds Foundation** (Nigerian youth education & empowerment).

## Context

Dr. Paul's current WordPress/Elementor site is functional but thin: duplicated sections, broken anchors (e.g. the foundation page's "Impact" nav item links to an unrelated church page), stats that render as "0+", mailto-only CTAs, emoji used as icons, and a dark-navy-heavy look. The brief:

- **Light, simplified, mostly-white backgrounds** (Dr. Paul liked the clean white treatment of the Delphi Education Hub site).
- **Keep the current navy as the primary colour**, with accents pulled from the site.
- **Good typography and consistent alignment.**
- Follow the patterns of strong **personal / "autobiography" sites of prominent U.S. figures** — reference: Steven Bartlett (stevenbartlett.com/doac): oversized confident headlines, generous whitespace, one idea per section, photo-led storytelling, a clear "Enquiries/Book" path, social proof (logos, press), and episode/insight grids.
- Add the pages a speaker/coach/philanthropist site needs: About (story + credentials), Speaking (topics + booking form), Coaching (format + request form), Ignite Minds Foundation, Insights (blog), Contact.

### Sources
- Current site: https://drpaulamajor.com/ (home) and https://drpaulamajor.com/ignite-minds-foundation/
- Inspiration: https://stevenbartlett.com/doac
- "Delphi website" mentioned in the brief — no URL was provided; only its logo (partner strip) was available.
- No Figma, codebase, brand guide, or font files were provided. Colours were sampled from site assets; Elementor CSS was not reachable.

### Products
1. **Personal website** (drpaulamajor.com) — UI kit in `ui_kits/website/`.
2. **Ignite Minds Foundation** — currently a page on the same site; covered as a screen in the same kit, sharing the system.

---

## CONTENT FUNDAMENTALS

**Voice.** Warm authority. A physician-executive who is also a minister and mentor: clear, purposeful, encouraging, never hype. Faith is present but not preachy.

**Person.** About/intro copy is **first person** ("As a healthcare leader… I have the privilege of empowering…"). Service and CTA copy refers to him in **third person by short name** — "Book Dr. Paul", "Work directly with Dr. Paul". Readers are addressed as **you** ("Consider this your invitation to journey with me"). The foundation speaks as **we**.

**Casing.** Headlines in **sentence case** ("Break limitations, build confidence, and rise into purpose" — the current site's Title Case should be retired). Eyebrows are UPPERCASE with wide tracking. Buttons are sentence case, verb-first: "Book Dr. Paul", "Request a coaching session", "Partner with us", "Read more".

**Rhythm.** Short declarative headline + one-sentence lead. The foundation page does this well: "From aspiration to achievement." / "Empower potential." / "Bridge the opportunity gap." / "A spark. A pathway. A ripple of change." Use triads and parallelism.

**Vocabulary.** purpose, clarity, limitations, confidence, emerging leaders, calling, excellence, integrity, health equity, empower, opportunity, next generation.

**Credentials.** Always "Dr. Paul Amajor, MD, FACHE" on first formal mention; "Dr. Paul" thereafter. "2023 White House Lifetime Achievement Award" is the lead honour.

**Numbers.** Only verified figures. Never ship counters that render "0+". Use ₦ / $ explicitly.

**Emoji.** None. The current foundation page uses ⚡ 🏛 🌐 🎓 📘 as bullets — replace with Lucide icons or nothing. The "✦" eyebrow prefix is replaced by a short gold rule.

**Examples**
- Hero: "Break limitations. Build confidence. *Rise into purpose.*"
- Lead: "For emerging leaders and vision-driven organizations ready to grow."
- CTA band: "Have an event, vision, or question? I would love to hear from you."

---

## VISUAL FOUNDATIONS

**Colour.** White is the canvas (~85%). **Navy `#0C2340`** (sampled from the live site) carries headlines, primary buttons, and the footer band (~12%). **Gold `#C8963E`** is the "ignite" spark — eyebrow rules, stat units, quote marks, hover underlines, and at most one accent button per screen (~3%). Paper `#FAFAF7` alternates sections; stone `#F3F2EE` for placeholders. No gradients (except a subtle bottom scrim on photos when text overlays them). The gold accent is an **interpretation** — the site's exact accent hex could not be extracted.

**Type.** Archivo (variable grotesk; bold, slightly tight) for display, headings, UI and body — echoes the heavy caps of the "PAUL AMAJOR" wordmark. Newsreader italic for pull quotes, testimonials and a single accent word in headlines ("Rise into *purpose.*"). Display tracking −0.035em; body 17px/1.65; eyebrows 12px, 600, 0.16em uppercase. Both are Google Fonts substitutes (see Caveats).

**Spacing & layout.** 4px base. Sections breathe: `--section-y` clamps 72→136px. 1240px container, 12-col grid, fluid gutter 20–40px. Content columns cap at ~760px for reading. Alignment is **left** by default; centre only for quotes and closing CTAs. Generous asymmetric splits (5/7, 7/5) for image + text.

**Backgrounds.** Flat white and paper. One full-bleed navy band per page maximum (footer, or a closing CTA that merges into the footer). Photography is the only imagery — no illustrations, textures, or patterns. Placeholders use a faint 135° hairline hatch on stone.

**Imagery.** Real documentary photography — roundtables, classrooms, stages, community. Warm, natural colour; no filters, duotones, or grain. Portraits of Dr. Paul should be bright, eye-level, on light or environmental backgrounds. Cropped with 16px radius; large hero/portrait images use 4:5, cards 3:2.

**Corners.** Buttons, tags, badges: full pill. Inputs 10px. Cards and images 16px. Dialogs 24px. No sharp-corner cards.

**Cards.** White, 1px `--stone-200` hairline, no shadow at rest; on hover `--shadow-2` and a 3px lift. One "dark" (navy) card allowed in a row to signal emphasis. Never coloured left-border accents.

**Borders.** Hairlines (1px stone-200) separate; 1.5px navy rules top numbered pillars. Dividers in footers use 16% white.

**Shadows.** Soft, navy-tinted (`rgba(12,35,64,…)`). Three levels; used for hover lift, dropdowns, dialogs, toasts. Elevation is otherwise expressed with hairlines.

**Motion.** Ease-out `cubic-bezier(.2,.7,.2,1)`; 140ms (colour), 220ms (transform), 420ms (image zoom, accordion), 700ms (scroll reveal: fade + 16px rise). No bounces, no parallax, no auto-advancing carousels (the current site's duplicate sliders are retired).

**Hover.** Buttons darken one step (navy-900 → 800; gold-500 → 400); arrow icons nudge 3px. Links: gold underline draws in left-to-right. Images zoom 3% inside their frame. Cards lift.

**Press.** Buttons scale to 0.98. No colour flash.

**Focus.** 2px white + 2px gold ring (`--focus-ring`). Inputs: navy border + 4px navy-100 halo.

**Transparency & blur.** Only the sticky header: 86% white + 14px backdrop blur. Dialog overlay: 55% navy-950 + 4px blur.

**Fixed elements.** Sticky header (76px). Nothing else fixed — no floating chat bubbles or sticky donate bars.

---

## ICONOGRAPHY

- **System:** [Lucide](https://lucide.dev) (ISC), 24px grid, 2px stroke, round caps/joins — matches Archivo's open, even stroke. The live site has **no icon system** (it uses emoji and unicode ✦ ★ ↗ →); Lucide is an **intentional substitution**.
- **Files:** 32 SVGs copied from `lucide-static@0.460.0` into `assets/icons/`; the same markup is embedded in `components/core/icon-data.js` and rendered by `<Icon name="…">`.
- **Usage:** 18–24px in UI; 24px inside 52px gold-50 tiles on ServiceCards. Icons inherit `currentColor` (navy, or gold-700 in tiles). Arrows (`arrow-right`, `arrow-up-right`) are the most common glyph — on CTAs and numbered pillars.
- **No emoji. No unicode icons.** Social glyphs use Lucide's linkedin/instagram/youtube/facebook/twitter.
- **Logo:** `assets/logo-white.png` is the supplied wordmark (white, from the site header). `assets/logo-navy.png` is the same PNG recoloured to navy for light backgrounds — **no vector logo was available**. Favicon/bullet ellipse: `assets/bullet-ellipse.png`.

---

## INDEX

- `styles.css` — entry point (imports only)
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `base.css`
- `fonts/` — Archivo + Newsreader variable woff2 (latin)
- `assets/` — logos, `icons/` (Lucide), `partners/` (trust marks), `photos/`
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand)
- `components/` — React primitives (below)
- `ui_kits/website/` — click-through recreation/redesign of drpaulamajor.com
- `thumbnail.html`, `SKILL.md`

### Components
- **core/** — Icon, Button, IconButton, TextLink, Eyebrow, Badge, Tag
- **forms/** — Input, Textarea, Select, Checkbox, Radio, Switch
- **content/** — Card, Photo, SectionHeader, ArticleCard, ServiceCard, PillarCard, StatBlock, Quote, Accordion, LogoStrip
- **navigation/** — SiteHeader, SiteFooter, Tabs
- **feedback/** — Dialog, Toast, Tooltip

No source component library existed; this is an authored standard set sized to a speaker/coach/nonprofit website.

**Intentional additions:** Icon (wrapper for the Lucide set), Photo (consistent crops + placeholder while real photography is gathered), Eyebrow/SectionHeader/PillarCard/StatBlock (codify patterns already present on the foundation page).

### UI kit
`ui_kits/website/index.html` — Home, About, Speaking (booking form), Coaching (request form), Ignite Minds Foundation, Insights (list + article), Contact.

## Caveats
- **Fonts are substitutes** (Archivo, Newsreader from Google Fonts). The live site's fonts couldn't be read.
- **Gold accent is inferred**, not sampled. Navy `#0C2340` is sampled.
- Many site photos (`.webp`) could not be downloaded; screens use the two that could plus labelled placeholders.
- Stats shown in the kit are sample values pending verified figures.
