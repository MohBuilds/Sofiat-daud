---
name: Sofiat Daud — Field Notes
description: A public health researcher's field notebook dyed in adire indigo; evidence coded out of community voices.
colors:
  indigo: "#172a6e"
  chalk-line: "#dfe6f7"
  chalk: "#eef1f8"
  chalk-2: "#b8c2e2"
  cotton: "#f3f5fa"
  ink: "#0c1330"
  ink-2: "#48526f"
  turmeric: "#f0b429"
  line: "rgb(12 19 48 / 14%)"
  line-indigo: "rgb(238 241 248 / 20%)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "96px"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 100, \"opsz\" 96"
  headline:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(40px, 5vw, 68px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 66px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 50px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 34px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  lede:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(22px, 1.9vw, 28px)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.2
  caption:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0px"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  section: "clamp(96px, 10vw, 152px)"
  column-gap: "24px"
  bar: "72px"
  bar-compact: "64px"
components:
  action-solid:
    backgroundColor: "{colors.turmeric}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  action-solid-hover:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
  action-line:
    textColor: "{colors.chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  action-line-hover:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.indigo}"
  bar-cv:
    backgroundColor: "{colors.turmeric}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  bar-cv-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chalk}"
  clip-play:
    backgroundColor: "{colors.turmeric}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  bar-on-indigo:
    backgroundColor: "{colors.indigo}"
    textColor: "{colors.chalk}"
    height: "{spacing.bar}"
  bar-on-cotton:
    backgroundColor: "{colors.cotton}"
    textColor: "{colors.ink}"
    height: "{spacing.bar}"
---

# Design System: Sofiat Daud — Field Notes

## Overview

**Creative North Star: "The Field Notebook, Dyed in Indigo"**

Sofiat's work is listening, so the page is her field notebook: adire eleko indigo fields carrying chalk resist motifs in framed squares, alternating with cool washed-cotton reading pages where her fieldwork is set out as evidence. The figures she reports in her CV are coded the way a transcript is coded in thematic analysis: a turmeric highlighter band laid under the phrase. The world refuses the card-grid portfolio and the Notion paper look; there are no cards, no tiles, no shadows and no rounded corners anywhere in the build.

Density is editorial and generous. Fields are full-bleed bands of flat colour (indigo, cotton, turmeric) that the reader moves through in sequence: indigo hero, cotton voice and ledger, cotton fieldwork chapters, indigo writing, cotton education, turmeric contact, indigo footer. Real photographs only, always captioned; where a chapter has no photograph, the cloth stands in for it rather than a stock or generated image.

Motion is a reveal grammar, not decoration: the adire squares draw themselves in, the name rises line by line, photographs unmask, highlighter codes sweep under their phrases as they enter view. All of it is gated on `html.motion` (set only when the reader has no reduced-motion preference), and content is fully visible without it.

**Key Characteristics:**
- Flat layered colour fields; depth comes from field changes and 1–2px rules, never shadow.
- Square corners on every surface, button and frame.
- Bricolage Grotesque display (tight, heavy, negative tracking) over self-hosted Manrope text.
- Turmeric is the one accent: highlighter codes, the primary action, the CV button, the contact field.
- Adire cloth as the recurring signature, drawn as SVG line work in chalk on indigo.
- Every fact is CV-sourced; captions name who is in each photograph.

## Colors

A two-field palette, deep adire indigo against cool washed cotton, with a single turmeric accent and indigo-tinted inks.

### Primary
- **Adire Indigo** (`indigo`): the dyed field. Hero, the photo-less chapter cloth, the Writing section, the footer, the open mobile menu, the bar while it sits over any `[data-field="indigo"]` region, video backgrounds and the hero figcaption plate. Also the browser `theme-color`.

### Secondary
- **Turmeric** (`turmeric`): the code colour. The highlighter band under coded phrases (`mark.code`), the solid primary action, the bar's CV button, the clip play button, the skip link, text selection, the active/hover underline in the bar, the mobile menu's CV link, and the whole Contact field. Also the focus-ring colour on indigo.

### Neutral
- **Washed Cotton** (`cotton`): the reading page; `body` background and the bar over light fields.
- **Chalk** (`chalk`): primary text on indigo; hover fill for actions on indigo.
- **Chalk Line** (`chalk-line`): the stroke colour of every rendered adire motif (hero, chapter cloth, writing band, footer band), always set at reduced opacity (.28–.34).
- **Faded Chalk** (`chalk-2`): secondary text on indigo: role line, "now" line, figcaptions on indigo, writing kind/source, footer text.
- **Indigo Ink** (`ink`): body text on cotton and turmeric; 2px structural rules (ledger, study list, chapter meta, contact grid); bullet dashes; focus ring on light fields.
- **Faded Ink** (`ink-2`): secondary text on cotton: summaries, captions, methods lines, dates, notes.
- **Cotton Rule** (`line`): 1px hairlines between rows and under the bar on cotton.
- **Indigo Rule** (`line-indigo`): 1px hairlines on indigo (writing list, hero "now" rule, menu items, bar border).

### Named Rules
**The One Code Rule.** Turmeric marks only two things: the reader's next action and the figures coded from her CV. It never becomes a background tint, a tag colour or a decorative stripe; the Contact field is the single place it fills a section.

**The Field Follows The Field Rule.** Any chrome over a surface takes that surface's colours. Mark every indigo region `data-field="indigo"` so the bar switches to indigo/chalk over it and focus rings turn turmeric inside it.

## Typography

**Display Font:** Bricolage Grotesque (Google, `opsz` and `wdth` axes; fallback Arial Narrow, sans-serif), exposed as `--font-display`.
**Body Font:** Manrope, self-hosted at 400/500/700 (fallback ui-sans-serif, system-ui), exposed as `--font-text`.

**Character:** A heavy, slightly quirky grotesque set tight for names, statements and headings, over a calm, open humanist sans for the evidence. The display face carries voice; Manrope carries fact.

### Hierarchy
- **Display** (800, 96px / .92, -.035em, `opsz` 96): the hero name in two lines, and "Write to me." in Contact. Narrow screens: hero `clamp(52px, 15vw, 72px)`, contact `clamp(56px, 17vw, 96px)`. The chapter-cloth place line uses the same face and weight at `clamp(48px, 7vw, 96px)`.
- **Headline** (700, clamp(40px, 5vw, 68px) / 1, -.035em): every section title (At a glance, Fieldwork, Writing & research, Education).
- **Statement** (600, clamp(34px, 4.6vw, 66px) / 1.06, -.035em, balanced): the Voice quote. The contact email uses a sibling setting (600, clamp(26px, 5vw, 76px) / 1.05, -.03em).
- **Title** (600, clamp(30px, 3.4vw, 50px) / 1.06, -.03em, balanced): chapter lines.
- **Title Small** (600, clamp(24px, 2.4vw, 34px) / 1.12, -.025em): education awards and the clip report title (capped at 32px). Writing-list titles sit at 500, clamp(24px, 2.5vw, 36px) / 1.15.
- **Lede** (400 display, clamp(22px, 1.9vw, 28px) / 1.3, max 30ch): the hero mission line; 19px on narrow screens.
- **Body** (400, 18px / 1.6; 17px under 860px): reading copy. Chapter bullets 19px (17px narrow), max 62ch; voice summary 20px, max 60ch; contact lede 20px, max 46ch.
- **Label** (700 or 500, 15–16px): action text (700 16px), bar links (500 15px), CV button, contact labels, ledger terms (700 16px), metadata lines (15px).
- **Caption** (400, 14px / 1.45–1.5, `ink-2` or `chalk-2`): figcaptions under every photograph and the clip.

### Named Rules
**The Sentence Case Rule.** No uppercase labels, no letter-spaced small caps, no kickers above headings. Hierarchy comes from the display/text split and from size, never from tracking or case.

**The Tabular Dates Rule.** Dates in chapter meta and the study list use `font-variant-numeric: tabular-nums`.

## Layout

A 12-column grid (`gap 24px`) inside a fluid gutter (`clamp(20px, 5vw, 72px)`); sections are separated by `clamp(96px, 10vw, 152px)` of vertical space or by a change of field. The fixed bar is 72px (64px under 860px) and `scroll-padding-top` is bar + 16px.

- **Hero:** full-viewport (`max(100svh, 720px)`) two-column field, 56fr copy / 44fr photograph. Copy is bottom-aligned; the photograph fills the right column full height, bleeding off the edge, with its caption on an indigo plate at bottom-left. The adire covers the copy column only, masked to recede behind the text (28% strength until 58%, full by 92%).
- **Voice:** quote spans columns 1–10; summary offset to columns 6–12.
- **Ledger / Study:** definition rows on a `3fr / 9fr` split under a 2px ink rule, 1px hairlines between rows.
- **Fieldwork chapters:** a full-width media band (photograph or indigo cloth), then meta in columns 1–3 (1–4 under 1100px), sticky below the bar, and text in columns 5–12. Photographs are placed asymmetrically per chapter: inset to the gutter (Healthwatch, max 1170px), pushed right by a third (WAND), pulled left with a quarter-width right margin (Young Mums).
- **Writing:** rows on a `3fr / 7fr / 2fr` grid (kind, title, source).
- **Contact:** four-column detail grid under a 2px ink rule.

**Breakpoints:** 1100px (bar links tighten to 20px, chapter meta widens), 860px (single column everywhere; bar collapses to the menu toggle; hero photograph moves first at 16:9 with its caption static below; body to 17px; contact grid to two columns), 520px (contact grid to one column).

## Elevation & Depth

Flat. There is no `box-shadow` anywhere in the build. Depth is conveyed by layered fields of flat colour (indigo over cotton over turmeric), by the photograph sitting above the hero cloth (`z-index: 1`), and by rules: a 2px `ink` rule opens a structured list, 1px `line` / `line-indigo` hairlines divide its rows.

### Named Rules
**The Flat Cloth Rule.** No shadows, glows, blurs or gradients-as-depth. The only gradients in the system are the hero cloth's mask and the highlighter band, both functional.

## Shapes

Square corners throughout (`0px`): actions, CV button, play button, photo frames, video, menu, skip link. Borders are 2px `currentColor` on line actions and 1–2px rules elsewhere. Photographs crop with `object-fit: cover` and a per-image `object-position` that keeps faces in frame. The recurring geometry is the adire square: 92-unit framed cells on a 100-unit grid.

## Components

### ActionLink (buttons)
Tactile and plain-spoken: one link component whose icon always tells the truth about where it goes.
- **Shape:** square (0px), min-height 48px, padding 0 22px, gap 10px, Manrope 700 16px, 2px border in `currentColor`.
- **Kinds (icon is chosen by kind, never by taste):** `anchor` → ArrowDown (in-page jump); `external` → ArrowUpRight, adds `target="_blank"`, `rel="noopener noreferrer"` and sr-only "(opens in a new tab)"; `download` → Download, adds `download` and sr-only "(PDF download)"; `mail` → Mail. Icons are 18px, stroke 2, `aria-hidden`.
- **Variants:** `solid` (turmeric fill, ink text; hover to chalk), `line` (transparent, 2px border; hover fills chalk with indigo text), `text` (no border or padding, min-height 44px, 2px underline offset 6px; hover thickens to 4px).
- **Hover motion:** the icon nudges 2px toward its destination (down-right for in-page and downloads, up-right for external links).

### Coded marks (signature)
Content strings in `content.ts` wrap CV figures in square brackets, e.g. `"[12 focus groups]"`; `Coded` renders each bracketed span as `<mark class="code" data-reveal>`. The mark is a turmeric band covering the lower half-em of the phrase (`background-position 0 92%`, size `100% .5em`, clone across line breaks), text colour inherited. With motion, the band sweeps from 0% to full width over 1s when the phrase enters view. Only figures and phrases that appear in the CV are coded.

### Adire cloth (signature)
An SVG of framed squares (`cols × rows`, each cell a 92-unit square with one motif) rotating through six motifs: olókun rings, stitched dots, ladder, river waves, crossed square with a seed, leaf spine. Motif choice is `(col*2 + row*3 + seed) % 6`. Stroke 1.25 non-scaling, squares at 55% stroke opacity, dots filled. Always `aria-hidden`, coloured `chalk-line` at .28–.34 opacity on indigo. Used as: the hero field (9×10), the photo-less chapter cloth (12×4, with the place and year set in display type), the Writing band (14×1) and the footer band (16×1). With motion, hero strokes draw in (`stroke-dashoffset` 1 → 0 over 1.8s, staggered 14ms per cell) and dots settle.

### Navigation
- **Bar:** fixed, 72px, name in display 700 21px at left, four section links (Manrope 500 15px), turmeric CV download button (40px). Over cotton it is cotton/ink with a 1px `line` border; over any indigo field it switches to indigo/chalk (probe 36px from the top), with a .3s colour transition.
- **Current section:** the link whose section top has passed 35% of the viewport gets `aria-current="location"` and a 2px turmeric underline offset 8px (same as hover).
- **Mobile (≤860px):** links and CV collapse to a 44px Menu/X toggle (`aria-expanded`, `aria-controls`). The menu is a full-screen indigo sheet below the bar, links in display 600 40px with indigo hairlines, CV link last in turmeric. It is `inert` when closed, locks body scroll when open, closes on Escape (returning focus to the toggle), on link click, and on resize past 860px.

### Clip player
A clean poster with one turmeric "Play clip" button (Manrope 700 15px, 44px, top-left inset 12px). Native controls appear only after play starts, so they never cover the reel's own on-screen text; focus moves to the video. Video is 342:584 on an indigo background, `preload="none"`, labelled and described by its figcaption, which states that the spoken audio is not captioned. Max 260px wide under 860px.

### Ledger rows and lists
Definition-list rows (`dt` 700 16px, `dd` items wrapped with 32px gaps) under a 2px ink rule with 1px hairlines; chapter bullets use a 16×2px ink dash instead of a dot.

### Figures
Every photograph is a `<figure>` with a figcaption naming the setting and, where people appear, where Sofiat is in the frame. Alt text describes the scene concretely.

### Portrait

`public/photos/portrait.jpg` is the user-supplied 400×400 portrait. It appears only as an unframed square, never larger than its source: 132px above the hero name (96px, pinned top-right beside the name, at ≤860px) and 200px beside "Write to me." (104px on narrow screens, decorative `alt=""` there because the hero already names it). It never replaces the documentary photographs.

### Motion grammar

All motion uses `--ease: cubic-bezier(.16, 1, .3, 1)` and is gated on `html.motion`, which an inline head script adds only when `prefers-reduced-motion: no-preference`. Without it, everything is visible and static; under `reduce`, transitions are zeroed and smooth scrolling is off. Reveal-on-scroll uses `[data-reveal]` + `data-in` set by an IntersectionObserver (threshold .2, bottom margin -12%), which also reveals anything already scrolled past so nothing stays hidden above the reader. Grammar: hero name lines rise from below a clip (1.1s, second line +.12s); supporting hero copy settles up 12px (.9s, .45s delay); the hero photograph unmasks right-to-left (1.5s) while scaling from 1.14; chapter photographs open from a 6% inset clip (1.3s) and, where `animation-timeline: view()` is supported, drift subtly with scroll.

## Do's and Don'ts

### Do:
- **Do** set CV figures in content as `[bracketed phrases]` and let `Coded` render them; quote the CV's own wording.
- **Do** use `ActionLink` for every action and pick its `kind` by destination: ArrowDown for in-page anchors, ArrowUpRight for external (new tab), Download for PDFs, Mail for email.
- **Do** mark every indigo region with `data-field="indigo"` so the bar and focus rings adapt.
- **Do** caption every photograph and state where Sofiat is in group shots.
- **Do** gate every animation on `.motion` and keep content visible by default.
- **Do** keep focus visible: 3px outline offset 3px, `ink` on light fields, `turmeric` on indigo and in the menu; keep touch targets at least 44px.
- **Do** use the adire cloth, not a placeholder image, where a chapter has no real photograph.

### Don't:
- **Don't** use shadows, rounded corners, cards or tiled grids of projects.
- **Don't** spread turmeric beyond codes, primary actions and the Contact field.
- **Don't** invent quotations, endorsements, statistics or qualifications; first-person words shown as hers must come from the CV, and the MPH is in progress, not completed.
- **Don't** publish the AI-generated portrait or any generated image of Sofiat; real photographs only.
- **Don't** add uppercase kickers or eyebrow labels above headings.
- **Don't** let native video controls or overlays cover the clip's own on-screen text before play.
