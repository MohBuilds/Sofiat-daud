# Decisions

A short log of the choices that shape the site, why they were made, and how to revisit them. Newest first within each theme is not required; read it top to bottom.

## Direction and look

**Field Notes replaced the Notion-style design (October 2026).**
A critique of the previous Notion-style design scored it 4/10 on aesthetics: a competent Notion reskin that could belong to anyone, with the main font not even loading. The replacement is built around her actual work: adire indigo fields, washed-cotton reading pages and turmeric "codes" on her CV figures. Revisit by changing tokens in `src/styles/tokens.css`; [DESIGN.md](../DESIGN.md) records the rules.

**The hero has no photograph.**
The event photo that used to fill half the hero was busy (a stone wall and unrelated banners), she was a tenth of the frame, and it was the weakest image on the page. The hero is type and cloth; the first photograph opens the Fieldwork section, cropped to the speakers and captioned. The portrait lives in the Contact section by choice.

**Light by default, with an opt-in dark theme.**
Light is the designed look. A quiet toggle switches to dark, which deepens the cotton pages and the indigo fields together so the whole page visibly responds (an earlier version left the indigo bands identical, which made the toggle look half-finished). The switch fades. The site never follows the operating-system setting on its own, so a recruiter always sees the intended design first.

**Dates have one source.**
After the CV audit showed the site calling two ended roles "present", each role now stores `start` and `end` months. The displayed period and the timeline are both derived from them (`src/lib/dates.ts`), so a date cannot disagree with itself.

**A CV menu, not a single CV button.**
She keeps more than one CV. The bar and hero buttons are a split button: one click downloads the default (research) CV, and the chevron lists every CV with its size. File sizes are read from the PDFs at build time so the labels never go stale. The third CV (Health Equity & Involvement) is deliberately not published until she says so.

**A generated share card instead of a photo.**
LinkedIn and WhatsApp cropped the tall event photo badly. `opengraph-image.tsx` renders a typographic 1200x630 card (name, role, domain on the cloth) at build time. It cannot go out of date or crop wrongly.

**Buttons are one family with a quiet motion.**
A fill wipes in on hover, the icon sits in a square cap and a click presses 1px. It is CSS only, applies only where hover exists, and is zeroed for reduced motion. Gimmicks (custom cursor, parallax, typing effects) were considered and rejected as cheapening a research profile.

**Education, skills and certifications are one section.**
They were three stacked sections, each with a big title in the left rail and a short list on the right, which left a third of the page empty. They are now one "Education & skills" block in two balanced columns, and the whole page's vertical rhythm was tightened (the page is about 650px shorter). The timeline is full width for the same reason.

**One last pass for duplication and lines.**
A text audit found the same thing said twice in several places: each chapter had a slogan line that repeated its first bullet (and the role title in the rail), the Fieldwork lede repeated the hero sentence, the timeline repeated every date, the CV list was offered three times (bar, hero, contact), the footer repeated "London · Nigeria", and WAND captions repeated "WAND". All were removed or shortened, and the role is now the chapter heading. The page also had 35 hairline rules, which made it feel ruled like a form; it now has 18, used only for chapter breaks, the writing index and sub-title starts. Bullets moved from long dashes to small squares, and certifications follow the CV's own three groups.

**Contact is indigo, and the portrait is a circle.**
The Contact section used to be a full-bleed turmeric field. It was bright against the indigo hero and the cotton pages and fought both. It is now the same indigo as the hero, so the page opens and closes in the same cloth, and turmeric becomes an accent (the email, the copy buttons, a ring round the portrait). The portrait is a circle, the one round shape on a page of squares, so it reads as a person rather than another photo frame.

**One grid for every section.**
Titles and metadata sit in a left rail; all reading text starts at the same x position. This removed the "text all over the page" feeling. New sections should reuse `.split`, `.col-rail` and `.col-main`.

## Content and truth

**Every fact follows her CV; the copy is plain.**
Slogan-style headlines that claimed more than the CV says were replaced with CV-true lines. An unsourced quotation that had been carried over from the old site was removed. Figures are highlighted only when they come from the CV.

**Her name is "Sofiat Daud", as on her CV.**
The dissertation title page, her email handle and her LinkedIn address use the spelling "Soffiyah"; the website, CVs and domain use "Sofiat". The site follows the CV. If the name ever changes, update `src/content/site.ts`, the hero text, the CV PDFs and the domain.

**The dissertation is summarised, not hosted.**
The PDF supplied appears to be a draft (its file name mentions supervisor comments) with known errors; it shows a student number and includes an acknowledgements page about family and friends. The site shows a structured summary (question, method, findings, limits) taken from the document and offers the full text on request. Background statistics from its introduction are deliberately left out: they are second-hand citations that have not been verified.

**Portrait provenance is recorded.**
The portrait is her own photograph, enhanced by her with Gemini and cropped square so the tool's corner mark is not shown. Provenance is embedded in the file and listed in [assets.md](assets.md). The rule: her own photograph (enhanced is acceptable); never an image generated from scratch. An earlier fully generated portrait was removed.

## Engineering

**Plain CSS, no framework.**
Tailwind, shadcn/ui, Radix, Framer Motion, GSAP and next-themes were removed (15 packages). The page's JavaScript fell from about 55 kB to about 8 kB. Styling is custom properties plus nine small files in cascade order (see [architecture.md](architecture.md)).

**Content is separate from components.**
All words and facts are typed objects in `src/content/`, so the site can be updated without touching markup.

**One config, no host-specific files.**
`vercel.json` (which duplicated the security headers) and a leftover `netlify.toml` were deleted. Headers and redirects live in `next.config.ts`; `/resume.pdf` now redirects to the current research CV instead of shipping a duplicate file.

**Fonts are bundled from `src/fonts/`, not `public/`.**
They are consumed by `next/font/local`, so there is no reason to serve the raw TTFs. The licence sits next to them.

**Originals are kept out of `public/`.**
Raw photos and the source reel live in `assets/source/` and are never served. `public/` holds only what ships.

**The favicon is a drawn mark, not the template icon.**
`src/app/icon.svg` is an indigo square with a chalk ring and a turmeric dot, taken from the cloth motif. The stock Vercel triangle was removed.

**The design brief is not shipped in the page source.**
It used to be embedded as an HTML comment in every response. It now lives in [design/direction.md](design/direction.md).

**`DESIGN.md` and `PRODUCT.md` stay at the repository root.**
The design tooling reads them from there; moving them into `docs/` would break it. They are linked from the README and the docs index.

**Both workshop photographs belong to WAND UK.**
Confirmed by Sofiat. They sit under the WAND chapter (a chapter can show any number of photographs), and the Young Mums chapter is text-only. Captions name WAND.

## Open questions

- Add captions and a transcript to the outreach clip (see [accessibility.md](accessibility.md)).
- Decide whether to host a redacted dissertation PDF.
- Replace the CV PDFs when the CV changes; keep the file names (see [content-guide.md](content-guide.md)).
- Optional: publish the Health Equity & Involvement CV as a third entry in the CV menu (one line in `src/content/site.ts`).
