# Accessibility

The target is WCAG 2.2 AA. This records what is built in, how it was checked, and what is still open.

## Built in

| Area | Implementation |
| --- | --- |
| Structure | One `<h1>`, a logical `h2` → `h3` order, landmarks (`header`, `nav`, `main`, `footer`), `lang="en-GB"` |
| Keyboard | "Skip to content" link; every control is a real link or button; visible 3px focus ring (ink on light fields, turmeric on indigo); touch targets at least 44px |
| Mobile menu | Opens as an overlay; the page behind is made `inert`; focus moves into the menu and is trapped; Escape closes it and returns focus to the toggle; background scroll is locked while open |
| Disclosure | The dissertation uses a native `<details>`/`<summary>`: keyboard and screen-reader support with no script |
| CV menu | A disclosure of plain links (not an ARIA menu): Tab and Enter open and move through it, Escape closes and returns focus to the toggle, focus leaving or an outside click closes it. A download announces "CV downloaded" through a live region |
| Copy buttons | Real buttons with a spoken label ("Copy email address"); copying announces "email address copied" through a live region |
| Timeline | The bars are decorative (`aria-hidden`); each row is a link whose text carries the role, organisation and period, in chronological order |
| Links | External links announce "(opens in a new tab)"; downloads announce "(PDF download)"; the icon always matches the destination (arrow-down for in-page, arrow-up-right for external, download for PDFs) |
| Images | Meaningful `alt` text; captions say where Sofiat is in group shots; decorative cloth is `aria-hidden` |
| Motion | Content is visible without animation. Animation is only enabled when the visitor has not asked for reduced motion, and `prefers-reduced-motion` also zeroes transitions and smooth scrolling |
| Colour and contrast | Body text 4.5:1 or better, large text 3:1 or better, in both themes. Highlighter marks become thin underlines in dark theme so light text never sits on turmeric. Status is never conveyed by colour alone |
| Theme | Light by default; an opt-in dark theme via a labelled toggle (`aria-pressed`); `color-scheme` is declared so native controls match |
| Video | `preload="none"`, a poster, an accessible name; native controls appear only after play so they never cover on-screen text |
| Language and reading | Plain, short copy; line length capped near 60-65 characters |

## How it was checked

During development, with Playwright driving system Chrome:

- No horizontal overflow at 390px (phone) and 1440px (desktop) on the current build
- A script walked every visible text node and computed contrast against its effective background in light and dark, with zero failures
- Keyboard-only: open/close the dissertation, operate the mobile menu, toggle the theme
- Theme persistence across reload; no console errors on desktop or mobile

To repeat a quick check on a new build: run `npm run build && npm start`, then tab through the page from the top, open the mobile menu at 390px width, toggle dark mode and reload, and try a screen reader (NVDA or VoiceOver) over one section.

## Known gaps

- The outreach clip's **spoken audio has no caption track or transcript** (WCAG 1.2.2). The on-screen text carries the message and the page discloses the gap. Fix: add a `<track kind="captions">` and a transcript.
- CV PDFs and any future dissertation PDF should be exported **tagged** from the source document; this has not been verified for the current files.
