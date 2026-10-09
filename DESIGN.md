---
name: Sofiat Daud Portfolio
description: Community-centred public health research on warm paper.
colors:
  notion-blue: "#0075de"
  paper-warmth: "#f6f5f4"
  pure-white: "#ffffff"
  ink-black: "#000000"
  charcoal: "#111111"
  graphite: "#615d59"
  sky-tint: "#e6f3fe"
  marigold: "#ffb110"
  midnight-ink: "#02093a"
  line: "rgb(0 0 0 / 10%)"
  line-strong: "rgb(0 0 0 / 18%)"
typography:
  display:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(48px, 4.5vw, 68px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(36px, 3.5vw, 48px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-.035em"
  title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-.03em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
  caption:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
  editorial:
    fontFamily: "Georgia, Times New Roman, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-.02em"
rounded:
  cards: "12px"
  buttons: "8px"
  pills: "9999px"
spacing:
  4: "4px"
  8: "8px"
  12: "12px"
  16: "16px"
  20: "20px"
  24: "24px"
  28: "28px"
  32: "32px"
  36: "36px"
  40: "40px"
  48: "48px"
  56: "56px"
  64: "64px"
  76: "76px"
  88: "88px"
  96: "96px"
  100: "100px"
components:
  button-primary:
    backgroundColor: "{colors.notion-blue}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.buttons}"
    padding: "13px 20px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.midnight-ink}"
  button-secondary:
    backgroundColor: "{colors.sky-tint}"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.buttons}"
    padding: "13px 20px"
  project-card:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.cards}"
    padding: "32px"
  tag-neutral:
    backgroundColor: "{colors.paper-warmth}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.pills}"
    padding: "4px 10px"
  tag-blue:
    backgroundColor: "{colors.sky-tint}"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.pills}"
    padding: "4px 10px"
---

# Design System: Sofiat Daud Portfolio

## Overview

**Creative North Star: “The Community Notebook”**

The accepted Notion-inspired direction uses warm paper, clear ink typography, documentary photography and useful evidence. It feels approachable, orderly and editorial: quiet surfaces let Sofiat’s contribution and community voices lead. This replaces the previous forest-green direction under the user’s explicit replacement request of October 9, 2026.

**Key Characteristics:** warm canvas; white hairline cards; blue actions; restrained amber highlights; midnight research panel; shared components; purposeful Framer Motion interactions.

Implementation sources are `src/app/globals.css`, `src/app/layout.tsx`, `src/components/portfolio.tsx` and `src/components/portfolio/`. Product facts remain governed by `PRODUCT.md` and source content. Independent finish review disposition: ship, with no blocking corrections. Accepted production screenshots: `.impeccable/review/desktop.png`, `mobile.png`, `desktop-hero.png` and `mobile-hero.png`.

## Colors

The palette pairs warm neutral reading surfaces with blue navigation and a small number of confident tonal panels.

### Primary
- **Notion Blue**: primary actions, link hover, progress line and standard keyboard focus.
- **Sky Tint**: secondary actions, active navigation, featured photo caption and blue tags.

### Secondary
- **Marigold**: contact panel, hero phrase highlight and text selection. It is not a general card background.
- **Midnight Ink**: research panel, secondary-action ink and primary-action hover. Focus becomes marigold inside the midnight panel.

### Neutral
- **Paper Warmth**: page, sticky header and neutral tags.
- **Pure White**: document, project and publication cards; reversed action text.
- **Charcoal**: primary text and monogram. **Graphite**: supporting copy and metadata.
- **Ink Black**: selection text and the basis of translucent dividers. Hairlines use `line`; stronger separation uses `line-strong`.

The supplied palette also exists in CSS as available reference colors, without active rendered roles: stone `#757575`, slate `#696969`, coral `#f64932`, saffron `#e89d01`, vermillion `#e32d14`, mocha `#b18164`, signal-blue `#097fe8`, sky-wash `#62aef0`. These are not additional active semantic colors and are deliberately absent from normative frontmatter.

## Typography

**Display and Body Font:** existing self-hosted Manrope, supplied locally at 400, 500 and 700 through `next/font/local`, with system sans fallbacks. **Editorial Font:** Georgia with Times New Roman and serif fallbacks. No proprietary NotionInter or Lyon Text assets were supplied. CSS names `--font-notioninter` and `--font-lyon-text` are reference aliases for these substitutes, not evidence those proprietary fonts are installed.

Manrope provides direct, readable UI typography; Georgia appears in the personal editorial quotation. Body copy remains 16px; metadata never falls below 12px.

### Hierarchy
- **Display:** frontmatter hero ramp; 52px at widths ≤1050px, `clamp(40px, 10.5vw, 62px)` at ≤760px, 72px at ≥1440px. Highlighted phrase intentionally uses `.84em` of the hero size.
- **Headline:** frontmatter section ramp; mobile sections 36px. Contact heading uses `clamp(36px, 3.8vw, 52px)`, 36px on mobile.
- **Titles:** standard project 28px; featured project `clamp(30px, 2.8vw, 40px)`, mobile 28px. Publications 24px/1.35, mobile 22px; education heading 28px/1.3; dissertation 20px/1.5 at weight 500.
- **Evidence:** 24px/1.3 bold tabular numbers, mobile 22px.
- **Body:** 16px/1.6 by default. Hero introduction 18px/1.65 with 490px maximum width, changing to 16px at ≤1050px. Supporting section descriptions remain 16px.
- **Labels:** 14px for actions, navigation, project roles, contributions, disclosure copy and education details; weights 400, 500 or 700 according to role.
- **Metadata:** 12px for captions, tags, dates, location, evidence labels, access disclosure and footer; tags use 1.5 line height. Mobile header action is 12px; mobile wordmark 14px; monogram is 20px desktop/18px mobile.
- **Editorial quotation:** 28px/1.4, mobile 26px.

The entire intentionally rendered size set is 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 36, 40, 48, 52, 62, 68 and 72px, plus the fluid ramps and `.84em` above. This is an intentional role-based scale, not a remnant of the old design. Reference-only CSS theme sizes 54px and 96px are available but currently unused; the theme’s 4px radius is likewise not an active portfolio shape.

## Layout

Content is centred at a 1280px maximum with 48px side gutters, 32px at ≤1050px and 20px at ≤760px. Section rhythm is 96px desktop and 64px mobile. Sticky header height is 88px desktop/76px mobile; anchor scroll offsets are 110px/96px.

Desktop hero uses 1.1fr/1fr columns and a fluid 32–72px gap. Selected work has two columns with 28px gap and a full-width featured card split .95fr/1.05fr. Research publications use two columns with 24px gap. About is two columns with 100px gap (56px at ≤1050px); contact uses 1.1fr/1fr with 64px gap. At ≤760px these layouts become single-column, headings stack and navigation becomes an expandable menu. Card padding is 32px desktop, 28px at ≤1050px, 24px mobile. Research padding is 48/36/24px; contact 56/40px, then 32px vertical and 24px horizontal on mobile.

Photography fills intentional crops with `object-fit: cover`; preserve source images and meaningful alt text. Mobile hero uses a 1.15 aspect ratio. Avoid forcing desktop crops into mobile without the established responsive treatment.

## Elevation & Depth

No shadows or gradients. Depth comes from paper/white contrast, 1px translucent borders, midnight and amber panels, and documentary imagery. Publication links move upward 4px on hover without acquiring a shadow. Focus outlines are accessibility states: 3px with 5px offset, blue normally, amber in the midnight section, charcoal in the amber panel.

## Shapes

Cards and panels use 12px corners; actions, monogram and video use 8px. Tags and the hero highlight use pill corners. Cards clip their photos to their bounds. Dividers remain thin and restrained; avoid ornamental borders or floating glass surfaces.

## Components

### Buttons
`ActionLink` shares primary, secondary and text variants, 14px bold labels, 18px icons, 12px gap and 44px minimum height. Filled variants use 13px 20px padding. Primary blue turns midnight on hover; secondary sky turns white; text links turn blue. Icons move 2px right and 2px up. Press feedback scales to .98. External links disclose their new-tab behavior to assistive technology.

### Chips
`Tag` is noninteractive metadata, 12px with 4px 10px padding. Neutral uses paper/graphite; blue uses sky/midnight. Do not imply filter behavior.

### Cards / Containers
`ProjectCard` shares organization, title, description, role/date, evidence, contribution, method tags and expandable detail. White background, 12px corners, hairline border and responsive padding; featured photography has sky-tinted backing. Publication cards are white links inside midnight, using 28px desktop/24px mobile padding. Hero document uses a toolbar, photo and caption in the same flat card language.

### Navigation
Sticky paper header, compact monogram, subdued 14px desktop links; active section uses sky/midnight. Mobile toggle is 44px square and controls an inert collapsed navigation region. Escape closes it and restores toggle focus. A 2px blue progress line uses a spring and disappears with reduced motion.

### Disclosure and motion
`Disclosure` uses a 52px minimum-height trigger, 14px bold label and plus rotating 45 degrees. The collapsed region is hidden from assistive technology and inert. Height/opacity animate for .25s; rotation .2s. `Reveal` rises 18px or settles from scale .985 over .65s using `[.16, 1, .3, 1]`; hero card settles from 16px with a clip reveal over .8s. Shared `MotionConfig` respects the user’s reduced-motion setting; disclosure/menu durations become zero and CSS transitions/smooth scrolling are suppressed.

There are no input fields in the accepted portfolio. The original video explicitly discloses that captions and a transcript are unavailable; do not describe it as captioned. CV downloads preserve the existing PDF, whose older source facts can differ from the updated website.

## Do's and Don'ts

### Do:
- **Do** reuse `ActionLink`, `Tag`, `SectionHeading`, `Disclosure`, `Reveal`, `Navigation` and `ProjectCard`.
- **Do** preserve focus visibility, keyboard access, mobile reflow and reduced motion.
- **Do** retain real photographs, contact details, source links and honest attribution. Activity counts describe participation and delivery, not measured health outcomes.
- **Do** preserve ongoing Keele master's study since September 2026 without inventing a course title; associate the 2025 dissertation with the Greenwich BSc.

### Don't:
- **Don't** reintroduce forest-green styling, shadows or gradients.
- **Don't** claim NotionInter or Lyon Text are installed or supplied.
- **Don't** shrink body copy below 16px or metadata below 12px.
- **Don't** invent qualifications, endorsements, health outcomes, availability or video captions/transcripts.
