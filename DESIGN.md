---
name: Sofiat Daud portfolio
description: Public health, in person
colors:
  paper: "#f7f8f4"
  ink: "#1c302a"
  green: "#203f35"
  lime: "#d6e99d"
  muted: "#53635c"
  line: "#d7ded5"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(64px,7.3vw,104px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(36px,4vw,55px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-.04em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(29px,3.1vw,43px)"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-.035em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.9
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "12px"
    fontWeight: 600
rounded:
  pill: "30px"
spacing:
  compact: "12px"
  standard: "20px"
  row: "28px"
  generous: "48px"
components:
  text-link:
    typography: "{typography.label}"
    padding: "12px 0"
  detail-toggle:
    padding: "12px 0"
  nav-contact:
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  image-label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "8px 12px"
---

# Design System: Sofiat Daud portfolio

## Overview

**Creative North Star: "Public health, in person"**

The approved documentary direction pairs community photography with a restrained paper-and-green interface. Large, plainspoken headlines establish the subject; photographs, readable descriptions and contribution disclosures supply the detail. This document records the implemented code, not a pre-build concept or generated composition.

The visual system stays close to people and their work. It uses open editorial rows, fine rules and a single self-hosted type family rather than ornamental containers. Preserve the product's commitment to keyboard access, mobile layouts and reduced motion.

**Key Characteristics:**
- Documentary photographs with restrained captions.
- Paper surfaces, forest-green anchors and selective lime emphasis.
- Manrope throughout, with large medium-weight headings.
- Flat editorial rows and direct text actions.

## Colors

The palette combines quiet paper neutrals with forest-green framing and pale lime emphasis; the frontmatter owns the reusable values.

### Primary
- **Forest green:** hero, contact surface and media background; establishes the strongest visual anchors.
- **Pale lime:** selected headline words, contact action and text selection within the green-and-paper palette.

### Neutral
- **Paper:** page ground, navigation and image labels.
- **Deep ink:** primary reading text on light surfaces.
- **Muted green-gray:** descriptions and subordinate metadata.
- **Soft rule:** borders, publication rows, disclosures and practice lists.

### Named Rules
**The Anchor Rule.** Use green for the major framing surfaces and lime for selected emphasis within them; keep reading sections on paper.

## Typography

**Display Font:** Manrope, with sans-serif fallback.
**Body Font:** Manrope, with sans-serif fallback.

Self-hosted regular, medium and bold files are loaded through Next.js local fonts with swap behavior. CSS also requests weight 600 for action labels and navigation; no separate 600 file is declared. The family is shared across the interface rather than paired with a second display or mono face.

### Hierarchy
- **Display:** the frontmatter's fluid hero role, with tight leading and tracking. Mobile uses `clamp(60px,12.5vw,92px)`; the intermediate layout uses 76px.
- **Headline:** section titles; the mobile section heading is 39px.
- **Title:** case-study headings; mobile case titles are 33px.
- **Body:** recurring descriptions, with relaxed leading and typically 300–510px measures; smaller supporting copy uses 13px.
- **Label:** direct actions; contextual metadata commonly uses 10–12px in sentence case.

### Named Rules
**The Shared Voice Rule.** Keep Manrope across headings, prose and controls; establish hierarchy through size, weight, spacing and color.

## Layout

The reading container is capped at 1280px with 56px desktop gutters. At 1050px and below the gutters become 32px; at 760px and below they become 20px. Major desktop sections use asymmetric or equal two-column grids, while mobile stacks their content. Section spacing is generous, commonly 90–112px on desktop and 55–65px on mobile; compact control spacing remains distinct from section spacing.

Case studies use an image-and-copy row with a top rule, repeated at 48px intervals on desktop. Case titles precede descriptions; topic metadata follows the description. Publication rows align source, title, date and arrow on desktop and reflow to a title-led stack with an adjacent arrow on mobile. At 1500px and above the hero receives more vertical room and a taller photograph.

## Elevation & Depth

The interface is predominantly flat. Borders, tonal surface changes and documentary image crops establish separation. The mobile navigation alone uses a soft overlay shadow (`0 14px 24px #1c302a14`). The hero photo's slight rotation expresses a photographic print; it does not establish a general card treatment.

**The Flat Reading Rule.** Keep case studies and publication rows on the page ground, separated by fine rules rather than raised cards.

## Shapes

Photographs, editorial surfaces and disclosures use square corners. The contact navigation link is a restrained pill; small circular marks and the contact arrow circle are accents. Preserve the contrast between rectangular documentary imagery and the few rounded navigation details.

## Components

### Buttons
Contribution disclosures are text controls with a plus/minus SVG, a bottom rule and expanded state conveyed through `aria-expanded` and `aria-controls`. They reveal role and contribution copy in place. Shared text links pair a label with an arrow; external links include accessible new-tab context. The interface has no filled primary-button family or input fields.

All links, buttons and the video receive a visible focus outline (3px, offset 6px). Text-link arrows move slightly on hover; disclosure text changes color. The skip link becomes visible when focused.

### Chips
Image labels are paper rectangles with compact padding and 10px text. They identify context rather than filter content. The unconfirmed third photograph is captioned “Community work”; do not imply a verified organizational attribution from its placement.

### Cards / Containers
Case studies are shared image-and-copy articles, not enclosed cards. Their image crop scales subtly on hover, and role details appear below the actions. Shared section headings combine a heading with optional supporting copy; they stack on mobile.

### Navigation
The desktop navigation uses small semibold links with a bordered contact pill. At 760px it changes to an accessible menu toggle and a paper overlay with ruled link rows. Escape closes the menu; choosing a destination closes it as well.

### Publication Rows
Each publication is a whole linked row with a fine divider. Hover underlines the title and shifts its SVG arrow. Keep publisher metadata and date subordinate to the title.

### Education and role context
Education uses flat, ruled definition-list rows inside the biography. Institution names use 14px semibold text; qualification, dates and study status use 12px secondary text. Ongoing study must be labeled explicitly. Project roles and dates sit below descriptions, ahead of topic metadata, without competing with the project heading. Contact includes a direct phone link with a minimum 44px target.

### Motion
Content starts visible. Shared reveals run once with a 0.65s eased rise and opacity change. Desktop scroll effects are restricted to widths of at least 900px and users without a reduced-motion preference. Reduced motion disables CSS animation and transitions, smooth scrolling and the Framer Motion/GSAP effects. The video uses native controls and does not autoplay.

## Do's and Don'ts

### Do:
- **Do** preserve the paper, green and lime roles and the shared Manrope hierarchy.
- **Do** reuse editorial rows, section headings, text links and contribution disclosures.
- **Do** keep case-topic metadata below its description and photograph captions grounded in known context.
- **Do** preserve visible focus, mobile stacking and reduced-motion behavior.

### Don't:
- **Don't** turn the isolated rotated hero photograph into a universal card treatment.
- **Don't** hide initial content behind an animation or enable desktop scroll effects for reduced-motion users.
- **Don't** introduce claims, image attribution or outcome statistics unsupported by the supplied material.
