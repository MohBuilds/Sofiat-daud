# Content guide

Everything the visitor reads is in `src/content/`. You can change the site without touching a component. After any change run `npm run check`, then commit and push to `main`.

**Ground rules** (from [PRODUCT.md](../PRODUCT.md)): every fact follows the CV. Do not invent endorsements, statistics, qualifications, availability or quotations. The MPH is in progress, never "completed".

## Where things live

| To change… | Edit |
| --- | --- |
| Name, page title, description, keywords, share image | `src/content/site.ts` → `site` |
| Email, phone, LinkedIn, location | `src/content/site.ts` → `contact` |
| The CV download links | `src/content/site.ts` → `cvs` |
| Fieldwork roles, bullets, photos | `src/content/fieldwork.ts` |
| Reports, articles, dissertation summary | `src/content/writing.ts` |
| Skills, education, certifications | `src/content/profile.ts` |
| Hero text, section headings, ledes | the matching file in `src/components/sections/` |

## Highlighted figures

In a fieldwork bullet, wrap the phrase in square brackets and it is rendered as a turmeric highlighter mark:

```ts
"Conducted a qualitative study, running [12 focus groups] and [30+ individual interviews]."
```

Highlight only figures she reports in her CV. Quote the CV's own wording.

## Add or edit a fieldwork chapter

Add an object to `chapters` in `src/content/fieldwork.ts`:

```ts
{
  id: "short-slug",                  // used for the CSS class and aria-labelledby
  role: "Job title",
  organisation: "Organisation name",
  period: "Month YYYY – Month YYYY",   // copy the CV dates exactly; use "present" only for a current role
  place: "London",
  line: "One plain, CV-true line under the title.",
  points: ["Three bullets, from the CV. Wrap [figures] in brackets."],
  photo: {                           // optional
    src: "/photos/your-file.jpg",
    alt: "What is in the photo, concretely",
    caption: "Where it was taken. Say where Sofiat is in group shots.",
    width: 1170, height: 760,        // the real pixel size: sets the aspect ratio
    position: "50% 45%",             // optional focal point for cropping
  },
}
```

Order in the array is the order on the page. Roles without a photo stay text-only.

## Add a photograph

1. Put the original in `assets/source/` (it is not served).
2. Crop or resize it to a web-ready file and save it in `public/photos/` (aim for 1170px wide, JPEG, under 600 KB).
3. Add the file to the table in [assets.md](assets.md) with its origin, and embed provenance in the JPEG (see that document).
4. Reference it from the content file. Always write real `alt` text and a caption.

## Replace a CV

Overwrite the PDF in `public/cv/` **keeping the file name**, so existing links keep working. If you rename it, update `cvs` in `src/content/site.ts` and the `/resume.pdf` redirect in `next.config.ts`. Export from the source document with a text layer and tags so it is readable by screen readers.

## Edit the dissertation summary

`dissertation` in `src/content/writing.ts` holds the question, method, findings, recommendation and limits. Every statement must come from the dissertation itself; the file notes which sections. The full PDF is deliberately not hosted (it carries a student number and a personal acknowledgements page); the summary offers "Request the full text" by email instead. If you decide to host a version, export one without those pages and add it to `public/cv/`.

## Add a section

1. Create `src/components/sections/<name>.tsx` using the shared grid: wrap content in `<div className="split">` with a `col-rail` title and a `col-main` body.
2. Add its CSS to `src/styles/sections.css`.
3. Render it in `src/app/page.tsx`; add a nav link in `src/components/layout/navigation.tsx` if it should be reachable from the bar.

## Before you push

```bash
npm run check      # lint + type-check + production build
```

Then open the deployed preview and walk the [post-deploy checklist](deployment.md#post-deploy-checklist).
