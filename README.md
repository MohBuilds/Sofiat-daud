# Sofiat Daud · Portfolio

The portfolio website of **Sofiat Daud**, public health researcher (qualitative research, health inequalities, community engagement; MPH student at Keele University).

Live site: **[www.sofiatdaud.online](https://www.sofiatdaud.online)**

The design idea is a field notebook dyed in adire indigo: her fieldwork is set out as evidence, and the figures she reports in her CV are highlighted the way a transcript is coded in thematic analysis. See [DESIGN.md](DESIGN.md).

## Stack

| | |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Plain CSS with custom properties, split by concern in `src/styles/` (no CSS framework) |
| Icons | `lucide-react` |
| Fonts | Manrope (self-hosted, `src/fonts/`) and Bricolage Grotesque (`next/font/google`, self-hosted at build time) |
| Hosting | Vercel |
| Runtime | Node 24 (`.nvmrc`, `engines`) |

The page is statically rendered. Only six small components run in the browser: the navigation, the theme toggle, the CV menu, the copy button, the video player and the scroll-reveal observer.

## Getting started

```bash
nvm use            # Node 24, or install it from nodejs.org
npm ci             # install exact dependencies
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run type-check` | TypeScript, no emit |
| `npm run check` | Lint, type-check and build in one go (what CI runs) |

Optional environment variables are described in [`.env.example`](.env.example).

## Project structure

```text
.
├── src/
│   ├── app/               # Routes and metadata: layout, page, robots, sitemap, icon, share card, globals.css
│   ├── components/
│   │   ├── layout/        # Navigation, theme toggle, footer
│   │   ├── sections/      # Hero, Fieldwork, Writing, Education (with skills), Contact
│   │   └── ui/            # ActionLink, CvMenu, CopyButton, Adire cloth, Coded marks, Clip player, reveal observer
│   ├── content/           # All words and facts: site, fieldwork, writing, profile
│   ├── fonts/             # Self-hosted Manrope + its licence
│   ├── lib/               # site-url (public origin), dates (periods from the CV), cv-files (sizes at build)
│   └── styles/            # tokens, base, components, hero, layout, sections, responsive, dark
├── public/                # Only what ships: cv/ (PDFs) and photos/ (web-ready images, video)
├── assets/source/         # Original, unprocessed photos and video (not served)
├── docs/                  # Architecture, content guide, deployment, assets, accessibility, decisions
├── DESIGN.md              # The visual system (read by the design tooling, so it stays at the root)
├── PRODUCT.md             # Product truth: audience, constraints, what must never be invented
└── .github/workflows/     # CI: lint, type-check, build
```

## Updating the site

Almost everything is a text edit in `src/content/`. See the **[content guide](docs/content-guide.md)** for how to:

- change a figure, a role or a caption (figures in `[square brackets]` become highlighted codes)
- add a fieldwork chapter or a photograph
- replace a CV PDF
- edit the dissertation summary

Rule of thumb from [PRODUCT.md](PRODUCT.md): every fact must follow her CV. Nothing is invented, no quotations are made up, and the MPH is shown as in progress.

## Deploying

Pushing to `main` deploys to Vercel. Setup, the domain and DNS records, the one environment variable and a post-deploy checklist are in **[docs/deployment.md](docs/deployment.md)**.

## Documentation

| | |
| --- | --- |
| [docs/architecture.md](docs/architecture.md) | How the code is organised and why |
| [docs/content-guide.md](docs/content-guide.md) | How to edit content and swap files |
| [docs/deployment.md](docs/deployment.md) | Vercel, domain, environment, release checklist |
| [docs/assets.md](docs/assets.md) | Every shipped photo, video and PDF, where it came from, and how it was processed |
| [docs/accessibility.md](docs/accessibility.md) | What is implemented, how it was checked, known gaps |
| [docs/decisions.md](docs/decisions.md) | Why the site is the way it is |
| [docs/design/direction.md](docs/design/direction.md) | The original design brief for the Field Notes direction |
| [DESIGN.md](DESIGN.md) · [PRODUCT.md](PRODUCT.md) | Design system and product context |

## Licence and usage

The code is the property of the site owner. The photographs, CVs, dissertation summary and written content are © Sofiat Daud and are not licensed for reuse. Fonts are open source under the SIL Open Font License (Manrope: `src/fonts/OFL.txt`; Bricolage Grotesque via Google Fonts).
