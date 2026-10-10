# Architecture

A single statically rendered page. Words live in `src/content/`, sections render them, and a small set of CSS files styles the result. There is no database, no API and no form: the contact path is a `mailto:` link, a phone link and two CV downloads.

## Request path

```text
src/content/*.ts  ──►  src/components/sections/*.tsx  ──►  src/app/page.tsx  ──►  static HTML
   (the words)              (markup per section)            (order of sections)
                                      ▲
                       src/components/ui/*  (shared pieces)
                       src/styles/*.css     (all styling)
```

`src/app/layout.tsx` sets the fonts, the page metadata and an early inline script (see _Motion_ and _Theme_). `src/app/page.tsx` only decides the order of the sections.

## Folders

| Path | Purpose |
| --- | --- |
| `src/app/` | Routes and metadata: `layout.tsx`, `page.tsx`, `robots.ts`, `sitemap.ts`, `icon.svg` (the favicon), `globals.css` |
| `src/components/sections/` | One file per page section. Server components. |
| `src/components/layout/` | Page chrome: `navigation.tsx`, `theme-toggle.tsx` (both client), `site-footer.tsx` |
| `src/components/ui/` | Reusable pieces: `action-link`, `adire`, `coded`, `cv-menu` (client), `copy-button` (client), `clip` (client), `reveal-observer` (client) |
| `src/content/` | All copy and facts, typed. `site.ts` (name, metadata, contact, CVs), `fieldwork.ts`, `writing.ts`, `profile.ts` (skills, education, credentials) |
| `src/styles/` | The stylesheet, split by concern (below) |
| `src/fonts/` | Manrope TTFs and their licence, bundled by `next/font/local` (not served from `public/`) |
| `src/lib/site-url.ts` | Resolves the public origin once, for canonical links, social images, robots and the sitemap |
| `src/lib/dates.ts` | Turns `start`/`end` months into the displayed period and the timeline positions, so a date has one source |
| `src/lib/cv-files.ts` | Reads each CV PDF's size at build time (server only) for the CV menu |

Only six components run in the browser: `Navigation` (mobile menu, active section, bar colour), `ThemeToggle`, `CvMenu` (split download button), `CopyButton`, `Clip` (play button, then native controls) and `RevealObserver`. Everything else is rendered at build time.

## Styling

Plain CSS with custom properties. `src/app/globals.css` imports the files in `src/styles/` in cascade order:

1. `tokens.css`: colour, type and spacing tokens, and the dark-theme overrides
2. `base.css`: reset, document defaults, focus ring, skip link
3. `components.css`: the action/button family, copy button, highlighter marks, adire cloth, top bar and scroll-progress line
4. `cv-menu.css`: the CV split button and its list
5. `hero.css`: the hero and its entrance motion
6. `layout.css`: the page grid
7. `sections.css`: Fieldwork, Writing, Education and skills, Contact, Footer
8. `timeline.css`: the roles-over-time chart
9. `responsive.css`: breakpoints at 1100px, 860px and 520px
10. `reduced-motion.css`
11. `dark.css`: dark-theme refinements

Keep that order when adding files: later files win.

### The page grid

Every section below the hero shares one two-zone layout (`.split`): a **title rail** (`.col-rail`, columns 1-4) and a **reading column** (`.col-main`, columns 5-12) on a 12-column grid. Titles and metadata sit in the rail, and all reading text starts at the same x position in every section. Below 860px the zones stack. This is what keeps the page from feeling scattered; reuse it for any new section.

### Tokens

Defined in `tokens.css`: `--indigo`, `--chalk*`, `--cotton`, `--ink`, `--ink-2`, `--turmeric`, `--on-turmeric`, `--line*`, type families, `--gutter`, `--space-section`, `--bar`. Turmeric is the only accent and is used for primary actions, highlighter marks and the Contact block. [DESIGN.md](../DESIGN.md) records the rules.

## Motion

Content is visible by default. Motion is an enhancement gated on a class:

- An inline script in `layout.tsx` adds `html.motion` before first paint only when the visitor has not asked for reduced motion; `RevealObserver` keeps the class in sync if the preference changes mid-visit.
- All animation CSS is written as `.motion …`. Without the class everything is static.
- `reduced-motion.css` additionally zeroes transitions and animations.
- `[data-reveal]` elements get `data-in` from an `IntersectionObserver` as they enter view (anything already scrolled past is revealed too, so nothing stays hidden).

## Theme

Light is the designed default. The `ThemeToggle` button sets `data-theme="dark"` on `<html>` and stores `localStorage.theme`. The same inline script in `layout.tsx` restores it before first paint, so there is no flash. The site never follows the operating-system setting on its own. Dark deepens the cotton pages and the indigo fields together (`--indigo` goes from #172a6e to #0f1e5c), so the whole page responds; turmeric is unchanged. The switch fades for half a second through a temporary `theme-fading` class, unless the visitor prefers reduced motion.

## Content conventions

- **Highlighted figures**: in `fieldwork.ts`, wrap a phrase in square brackets, e.g. `"[12 focus groups]"`. `Coded` renders it as a highlighter mark.
- **Empty strings** are allowed where a field is optional (a date, a credential detail, an education note) and the UI omits them.
- Content files are plain typed objects. Add a field to the type first, then to the data, then to the section.

## Buttons and download

Every action goes through one family (`ActionLink`, `CvMenu`, `CopyButton`): a fill wipes in from the left on hover (only on devices that can hover), a 1px press on click, and the icon sits in a square cap on solid and outline buttons. The wipe colour comes from two custom properties, `--wipe` and `--wipe-text`, set per context (indigo fields use chalk, light pages use ink).

`CvMenu` is a split button: the main part downloads the default CV (the first entry in `cvs`) in one click; the chevron opens a list of every CV with its type and size. It is a plain disclosure (not an ARIA menu), so Tab, Enter and Escape behave as expected. After a download the icon becomes a tick and a live region announces it. `CopyButton` does the same for the email address and phone number.

## Timeline

`Timeline` draws roles over time from the same `start`/`end` months as the chapters. Bars are decorative; each row is a real link to its chapter (`#role-<id>`) and carries the role, organisation and period as text. The chart runs from the earliest role to the month of the build.

## Share card and icons

`src/app/opengraph-image.tsx` generates the 1200x630 link-preview card at build time (name, role and domain over the adire cloth, set in Manrope). `src/app/apple-icon.tsx` generates the home-screen icon, and `src/app/icon.svg` is the favicon. There is no static share image to maintain.

## Metadata and SEO

`layout.tsx` builds metadata from `src/content/site.ts` and `src/lib/site-url.ts`. If `NEXT_PUBLIC_SITE_URL` (or Vercel's production URL) is set, the page gets a canonical link, absolute Open Graph/Twitter image URLs and a sitemap; otherwise `robots.txt` and the sitemap omit the site URL rather than advertise a placeholder.

## Images, video and fonts

- Photographs use `next/image` with explicit `sizes`. Aspect ratios for chapter photos come from the content (`width`/`height`), so there is no layout shift.
- The outreach clip is `preload="none"` with a poster; native controls appear only after the play button is pressed so they never cover the reel's own text.
- Fonts: Manrope is bundled from `src/fonts/`; Bricolage Grotesque is requested through `next/font/google` and self-hosted by Next at build time (no runtime request to Google).

## Configuration

`next.config.ts` holds image settings, security headers (`nosniff`, frame denial, referrer and permissions policies) and redirects (`/home` → `/`, `/resume.pdf` → the current research CV). There is deliberately no `vercel.json` or `netlify.toml`: one config, one place.
