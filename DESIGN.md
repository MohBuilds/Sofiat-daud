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

Density is editorial and generous. Fields are full-bleed bands of flat colour (indigo, cotton) that the reader moves through in sequence: indigo hero, cotton fieldwork (opening on its lead photograph), indigo writing, cotton education and skills, indigo contact and footer. The page begins and ends in the same cloth. Real documentary photographs are captioned. Roles without photographs remain text-only; the internship has no placeholder cloth or invented image.

Motion is a reveal grammar, not decoration: the adire squares draw themselves in, the name rises line by line, photographs unmask, highlighter codes sweep under their phrases as they enter view. All of it is gated on `html.motion` (set only when the reader has no reduced-motion preference), and content is fully visible without it.

**Key Characteristics:**
- Flat layered colour fields; depth comes from field changes and 1–2px rules, never shadow.
- Square corners on every surface, button and frame, with one exception: the contact portrait is a circle.
- Bricolage Grotesque display (tight, heavy, negative tracking) over self-hosted Manrope text.
- Turmeric is the one accent and never a background field: highlighter codes, the primary action, the CV button, the contact email, copy buttons and the portrait ring.
- Adire cloth as the recurring signature, drawn as SVG line work in chalk on indigo.
- Every fact is CV-sourced; captions name who is in each photograph.

**Source map.** Tokens: `src/styles/tokens.css`. Cascade: `src/app/globals.css` imports `src/styles/*.css` in order. Components: `src/components/{layout,sections,ui}/`. Copy and facts: `src/content/`. How it fits together: [docs/architecture.md](docs/architecture.md).

## Colors

A two-field palette, deep adire indigo against cool washed cotton, with a single turmeric accent and indigo-tinted inks.

### Primary
- **Adire Indigo** (`indigo`): the dyed field. Hero, the Writing section, the footer, the open mobile menu, the bar while it sits over any `[data-field="indigo"]` region, and video backgrounds. Also the browser `theme-color`.

### Secondary
- **Turmeric** (`turmeric`): the code colour. The highlighter band under coded phrases (`mark.code`), the solid primary action, the bar's CV button, the clip play button, the skip link, text selection, the active/hover underline in the bar, the mobile menu's CV link, and the whole Contact field. Also the focus-ring colour on indigo.

### Neutral
- **Washed Cotton** (`cotton`): the reading page; `body` background and the bar over light fields.
- **Chalk** (`chalk`): primary text on indigo; hover fill for actions on indigo.
- **Chalk Line** (`chalk-line`): the stroke colour of every rendered adire motif (hero, writing band, footer band), with hero opacity .36 desktop/.2 mobile and established reduced opacity in Writing/footer.
- **Faded Chalk** (`chalk-2`): secondary text on indigo: role line, "now" line, figcaptions on indigo, writing kind/source, footer text.
- **Indigo Ink** (`ink`): body text on cotton; the 1px rule above each sub-title; bullet squares; focus ring on light fields.
- **Faded Ink** (`ink-2`): secondary text on cotton: captions, dates, notes.
- **Cotton Rule** (`line`): 1px hairlines between rows and under the bar on cotton.
- **Indigo Rule** (`line-indigo`): 1px hairlines on indigo (writing list, menu items, bar border).

### Named Rules
**The One Code Rule.** Turmeric marks the reader's next action, the figures coded from her CV, and the few things worth finding on the contact page (email, copy buttons, portrait ring). It never becomes a background field, a tag colour or a decorative stripe. (It briefly filled the whole Contact section; on a full-bleed field it fought the indigo, so the field is now indigo and the yellow is the accent.)

**The Field Follows The Field Rule.** Any chrome over a surface takes that surface's colours. Mark every indigo region `data-field="indigo"` so the bar switches to indigo/chalk over it and focus rings turn turmeric inside it.

## Typography

**Display Font:** Bricolage Grotesque (Google, `opsz` and `wdth` axes; fallback Arial Narrow, sans-serif), exposed as `--font-display`.
**Body Font:** Manrope, self-hosted at 400/500/700 (fallback ui-sans-serif, system-ui), exposed as `--font-text`.

**Character:** A heavy, slightly quirky grotesque set tight for names, statements and headings, over a calm, open humanist sans for the evidence. The display face carries voice; Manrope carries fact.

### Hierarchy
- **Display** (800, 96px / .92, -.035em, `opsz` 96): the hero name in two lines, and "Write to me." in Contact. Narrow screens: hero `clamp(52px, 15vw, 72px)`, contact `clamp(56px, 17vw, 96px)`.
- **Headline** (700, clamp(40px, 5vw, 68px) / 1, -.035em): every section title (Fieldwork, Writing & research, Education & skills).
- **Contact email:** 600, clamp(26px, 5vw, 76px) / 1.05, -.03em. The former Voice statement is not rendered.
- **Title** (600, clamp(28px, 2.8vw, 40px) / 1.08, -.03em, balanced): the chapter heading, which is the role itself.
- **Title Small** (600, clamp(24px, 2.4vw, 34px) / 1.12, -.025em): education awards and the clip report title (capped at 32px). Writing-list titles sit at 500, clamp(24px, 2.5vw, 36px) / 1.15.
- **Lede** (400 display, clamp(22px, 1.9vw, 28px) / 1.3, max 30ch): the hero mission line; 19px on narrow screens.
- **Body** (400, 18px / 1.6; 17px under 860px): reading copy. Chapter bullets 18px (17px narrow), max 60ch; contact lede 20px, max 46ch.
- **Label** (700 or 500, 15–16px): action text (700 16px), bar links (500 15px), CV button, contact labels, ledger terms (700 16px), metadata lines (15px).
- **Caption** (400, 14px / 1.45–1.5, `ink-2` or `chalk-2`): figcaptions under every photograph and the clip.

### Named Rules
**The Sentence Case Rule.** No uppercase labels, no letter-spaced small caps, no kickers above headings. Hierarchy comes from the display/text split and from size, never from tracking or case.

**The Tabular Dates Rule.** Dates in chapter meta and the study list use `font-variant-numeric: tabular-nums`.

## Layout

One spine runs down the page. A 12-column grid (`gap 24px`) sits inside a fluid gutter (`clamp(20px, 5vw, 72px)`), and every section below the hero uses the same two zones, `.split`: a **title rail** (columns 1-4) and a **reading column** (columns 5-12). Titles, labels and metadata live in the rail; all reading text starts at the same x position in every section. Sections are separated by `clamp(96px, 10vw, 152px)` of space or by a change of field. The fixed bar is 72px (64px under 860px).

- **Hero:** type-led, `max(88svh, 680px)`, outside the spine. Full-bleed adire cloth (16×9) at .36 opacity, softened by a radial mask only behind the copy; the name in two lines at 96px, a 20px bold role line ("Public health researcher · MPH student at Keele University"), the mission lede and two actions at bottom-left. No photograph.
- **Fieldwork:** the title in the rail, then the opener photograph (Sofiat speaking, cropped 16:9, 4:3 on narrow screens, caption beneath) in the reading column, then the full-width timeline. Each of the five chapters repeats one pattern: organisation (bold) and dates in the rail (sticky), then the **role as the heading**, the contribution bullets and any media in the column, separated by one 1px hairline. The Healthwatch bullets sit beside the outreach clip (220px); WAND shows its two workshop photographs under the bullets; the other chapters are text only. There is deliberately no slogan line: it repeated the first bullet.
- **Writing & research (indigo):** the sticky title in the rail; each item is a title with one metadata line beneath and an icon at the right, separated by hairlines. The dissertation is the last item and opens as a native disclosure in place.
- **Education & skills:** one compact section outside the rail: the title on its own line, then two balanced columns. Left: the three study entries (award, then institution and period, then the MPH modules). Right: Skills (a 96px label column and the items), then Certifications & memberships as a hairline-separated list with the detail inline. Sub-titles are 22px with a 1px ink rule above. The columns stack below 860px.
- **Contact (indigo):** a full-width indigo field that mirrors the hero. The display title in chalk, the lede in `chalk-2`, the email in turmeric at display size with a copy button, and a three-column detail grid (Phone with copy button, Based in, LinkedIn) under a 1px chalk hairline. The CVs are not repeated here: the bar and hero already offer them. The portrait is a **circle** (200px, 104px on narrow screens) with a 3px turmeric ring offset 8px.

**Type scale:** 68px section titles, 40px chapter headings, 28px item titles (writing), 20px study titles, 18px body and bullets, 16px meta, 14px captions.

**Breakpoints:** 1100px (bar links tighten), 860px (the spine collapses to a single column with the title above its content; the bar becomes the menu toggle; the clip stacks under the bullets; body 17px; contact grid to two columns), 520px (contact grid to one column).

## Elevation & Depth

Flat. There is no `box-shadow` anywhere in the build. Depth is conveyed by layered fields of flat colour (indigo over cotton over turmeric), and by rules: a 2px `ink` rule opens a structured list, 1px `line` / `line-indigo` hairlines divide its rows.

### Named Rules
**The Flat Cloth Rule.** No shadows, glows, blurs or gradients-as-depth. The only gradients in the system are the hero cloth's mask and the highlighter band, both functional.

## Shapes

Square corners throughout (`0px`): actions, CV button, play button, photo frames, video, menu, skip link. The single exception is the contact portrait, a circle, so it reads as a person rather than another photo frame. Borders are 2px `currentColor` on line actions and 1–2px rules elsewhere. Photographs crop with `object-fit: cover` and a per-image focal point.

## Components

### ActionLink (buttons)
Tactile and plain-spoken: one link component whose icon always tells the truth about where it goes.
- **Shape:** square (0px), min-height 48px, Manrope 700 16px, 2px border in `currentColor`. Solid and line buttons carry the icon in a **square cap**: a 48px cell on the right, separated by a 1px divider (30% of the text colour), with the label at 22px from the left edge.
- **Kinds (icon is chosen by kind, never by taste):** `anchor` → ArrowDown (in-page jump); `external` → ArrowUpRight, adds `target="_blank"`, `rel="noopener noreferrer"` and sr-only "(opens in a new tab)"; `download` → Download, adds `download` and sr-only "(PDF download)"; `mail` → Mail. Icons are 18px, stroke 2, `aria-hidden`.
- **Variants:** `solid` (turmeric fill, ink text), `line` (transparent, 2px border) and `text` (no border or padding, min-height 44px, 2px underline offset 6px; hover thickens to 4px).
- **Hover:** a fill **wipes in from the left** (0.5s, `--ease`), only where hover exists. `solid` wipes to chalk; `line` wipes to ink on light pages and to chalk on indigo, flipping the text to match (`--wipe`, `--wipe-text`). The icon moves 3px down (in-page and downloads), 2px up-right (external) or scales slightly (mail). A click presses the button down 1px.

### CvMenu (split download button)
The main part downloads the default CV; the chevron opens a list of every CV with type and size and "Updated October 2026". Two variants: `bar` (solid turmeric, 40px, list opens down and right-aligned) and `hero` (outline, 48px, same icon cap as the other hero button, list opens up). The list is a solid cotton surface with a 1px `line-strong` border (no shadow); items invert to ink on hover and focus. After a download the main button fills and the icon becomes a tick for 2.4s. On narrow screens the bar button is replaced by both CVs in the mobile menu.

### CopyButton
A 44px square outline button (56px beside the email) with a copy icon. It wipes to ink and shows a tick for 2s after copying. Used for the email address and phone number in Contact.

### Timeline
Roles over time under the lead photograph, **full width** (not in the reading column): a label column (26% of the width, 300-360px; role bold, organisation beneath) and a track, with a year axis (first month, each January, "now"). The period is carried by the bar and the axis, and by screen-reader-only text, so it is not repeated as visible words. Bars are 10px high ink rectangles (16px on hover); the current role ends in a 6px turmeric tip. Rows have no rules; rows link to their chapters. Stacked on narrow screens.

### Scroll progress
A 2px turmeric line under the top bar that scales with page scroll. CSS only (`animation-timeline: scroll()`), enabled only with `html.motion`, so it disappears for reduced motion and in browsers without support.

### Coded marks (signature)
Content strings in `src/content/fieldwork.ts` wrap CV figures in square brackets, e.g. `"[12 focus groups]"`; `Coded` renders each bracketed span as `<mark class="code" data-reveal>`. The mark is a turmeric band covering the lower half-em of the phrase (`background-position 0 92%`, size `100% .5em`, clone across line breaks), text colour inherited. With motion, the band sweeps from 0% to full width over 1s when the phrase enters view. Only figures and phrases that appear in the CV are coded.

### Adire cloth (signature)
An SVG of framed squares (`cols × rows`, each cell a 92-unit square with one motif) rotating through six motifs: olókun rings, stitched dots, ladder, river waves, crossed square with a seed, leaf spine. Motif choice is `(col*2 + row*3 + seed) % 6`. Stroke 1.25 non-scaling, squares at 55% stroke opacity, dots filled. Always `aria-hidden`, coloured `chalk-line` on indigo at role-specific opacity. Used as: hero field (16×9, .36 desktop/.2 mobile), Writing band (14×1) and footer band (16×1). No placeholder is rendered for the internship. With motion, hero strokes draw in (`stroke-dashoffset` 1 → 0 over 1.8s, staggered 14ms per cell) and dots settle.

### Navigation
- **Bar:** fixed, 72px, name in display 700 21px at left, four section links (Manrope 500 15px), turmeric CV download button (40px). Over cotton it is cotton/ink with a 1px `line` border; over any indigo field it switches to indigo/chalk (probe 36px from the top), with a .3s colour transition.
- **Current section:** the link whose section top has passed 35% of the viewport gets `aria-current="location"` and a 2px turmeric underline offset 8px (same as hover).
- **Mobile (≤860px):** links and CV collapse to a 44px Menu/X toggle (`aria-expanded`, `aria-controls`). The menu is a full-screen indigo sheet below the bar, links in display 600 40px with indigo hairlines, CV link last in turmeric. It is inert when closed. Opening focuses the first link, makes main/footer inert and locks body scrolling. Tab/Shift+Tab cycle through the toggle and menu links. Closing restores prior inert/overflow values. Escape returns toggle focus; link click and resize past 860px also close it. Vertical scrolling and overscroll containment keep the menu usable on short viewports.

### Clip player
A clean poster with one turmeric "Play clip" button (Manrope 700 15px, 44px, top-left inset 12px). Native controls appear only after play starts, so they never cover the reel's own on-screen text; focus moves to the video. Video is 342:584 on an indigo background, `preload="none"`, labelled and described by its figcaption, which states that the spoken audio is not captioned. Max 260px wide under 860px.

### Ledger rows and lists
Definition-list rows (`dt` 700 15px in a 96px column, `dd` items wrapped with 20px gaps) separated by spacing, not rules. Bullets are a 6px solid square (the cloth's own shape) hung 22px from the text; they replaced a 14px dash that read heavy and ate the measure. Certifications follow the CV's three groups (membership, Johns Hopkins, certificates): a bold lead line and a muted detail line, no rules.

### Figures
Every photograph is a `<figure>` with a figcaption naming the setting and, where people appear, where Sofiat is in the frame. Alt text describes the scene concretely.

### Portrait

`public/photos/sofiat-portrait.jpg` is Sofiat's own portrait photograph (800×800), enhanced by her with Gemini and cropped square to remove Gemini's corner mark; provenance is embedded in the file. It appears only in the Contact section, as a circle with a turmeric ring, with descriptive alt text. It was kept out of the hero by choice.

### Motion grammar

All motion uses `--ease: cubic-bezier(.16, 1, .3, 1)` and is gated on `html.motion`, which the initial head script enables for `prefers-reduced-motion: no-preference`; RevealObserver listens for preference changes and dynamically toggles the class. Without it, everything is visible and static; under `reduce`, transitions are zeroed and smooth scrolling is off. Reveal-on-scroll uses `[data-reveal]` + `data-in` set by an IntersectionObserver (threshold .2, bottom margin -12%), which also reveals anything already scrolled past so nothing stays hidden above the reader. Grammar: hero name lines rise from below a clip (1.1s, second line +.12s); supporting hero copy settles up 12px (.9s, .45s delay); chapter photographs open from a 6% inset clip (1.3s) and, where `animation-timeline: view()` is supported, drift subtly with scroll.

## Theme

Light is the designed default. A quiet sun/moon button in the bar (`ThemeToggle`, 18px icon, 70% opacity until hover, `aria-pressed`, label "Dark mode") switches to dark by setting `data-theme="dark"` on `<html>`. The choice is stored in `localStorage` (`theme`) and applied by an inline head script before first paint, so there is no flash. It never follows `prefers-color-scheme` on its own. The change **fades** (0.45s) through a temporary `theme-fading` class, and snaps instantly for visitors who prefer reduced motion.

Dark changes the whole page, not just the reading pages: `cotton` becomes `#0b1230`, `indigo` deepens from `#172a6e` to `#0f1e5c`, `ink` `#e8ecf8`, `ink-2` `#a9b3d3`, `line` 16% chalk. Because the indigo fields deepen too, the hero, Writing, Contact and footer visibly respond when you toggle, instead of staying identical while only the cotton sections change. Turmeric is the same in both themes. Anything printed on turmeric (primary action, bar CV button, Play clip, skip link, text selection) uses `on-turmeric`, never `ink`. In dark the highlighter band becomes a thin underline so chalk text never sits on turmeric, photographs dim slightly (`brightness(.9)`), and `color-scheme: dark` themes native controls and the scrollbar. Measured text contrast passes 4.5:1 (3:1 large) on every text node in both themes.

## Do's and Don'ts

### Do:
- **Do** set CV figures in content as `[bracketed phrases]` and let `Coded` render them; quote the CV's own wording.
- **Do** use `ActionLink` for every action and pick its `kind` by destination: ArrowDown for in-page anchors, ArrowUpRight for external (new tab), Download for PDFs, Mail for email.
- **Do** mark every indigo region with `data-field="indigo"` so the bar and focus rings adapt.
- **Do** caption every photograph and state where Sofiat is in group shots.
- **Do** gate every animation on `.motion` and keep content visible by default.
- **Do** keep focus visible: 3px outline offset 3px, `ink` on light fields, `turmeric` on indigo and in the menu; keep touch targets at least 44px.
- **Do** keep photo-less roles text-only and share compact supporting entries.
- **Do** keep the hero free of photographs; the first photograph opens the Fieldwork section.
- **Do** keep the dissertation as a native `<details>` disclosure inside Writing: the row stays visible (kind, title, "Summary"), the body holds question, method, findings, recommendation and limits taken from the dissertation itself, and the full text is offered on request rather than hosted.

### Don't:
- **Don't** use shadows, rounded corners (the contact portrait is the one exception), cards or tiled grids of projects.
- **Don't** use turmeric as a background field or spread it beyond codes, primary actions, the contact email and the portrait ring.
- **Don't** invent quotations, endorsements, statistics or qualifications; first-person words shown as hers must come from the CV, and the MPH is in progress, not completed.
- **Don't** publish an image of Sofiat generated from scratch; portraits must be her own photograph (an enhanced version is acceptable, with its provenance recorded).
- **Don't** add uppercase kickers or eyebrow labels above headings.
- **Don't** let native video controls or overlays cover the clip's own on-screen text before play.
- **Don't** follow the system colour setting automatically: light is the designed default, and dark is opt-in.
