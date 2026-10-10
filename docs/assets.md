# Assets

Everything shipped to visitors lives in `public/`. Originals live in `assets/source/` and are **not served**. Each shipped JPEG also carries an origin comment inside the file (a JPEG comment segment) so provenance travels with it.

## Shipped files

| File | Size | Origin | Processing | Used for |
| --- | --- | --- | --- | --- |
| `public/photos/speaking.jpg` | 1096×1462 | `assets/source/speaking-event-original.jpg`: Sofiat speaking at a Healthwatch Greenwich community event | Cropped `crop=1096:1462:37:0` to remove baked-in black letterbox bars | Fieldwork lead photograph; social share image |
| `public/photos/workshop-flipchart.jpg` | 1170×760 | `assets/source/workshop-flipchart-original.jpg` | Unaltered copy | WAND UK chapter |
| `public/photos/workshop-table.jpg` | 1170×478 | `assets/source/workshop-table-original.jpg` (1170×611) | Cropped `crop=1170:478:0:0` to remove an Instagram profile icon | Young Mums Support Network chapter |
| `public/photos/hpv-outreach.mp4` | 342×584, 6.4 s, ~480 KB | `assets/source/hpv-outreach-reel-original.mp4`: a screen recording of an Instagram reel from Healthwatch Greenwich | Cropped `crop=342:584:0:90` to remove the app interface; H.264 CRF 22, AAC 96 kbit/s, `faststart` | Healthwatch chapter clip |
| `public/photos/hpv-outreach-poster.jpg` | 342×584 | Frame at 1.5 s of the clip above | `-ss 1.5 -frames:v 1` | Clip poster (shown before play) |
| `public/photos/sofiat-portrait.jpg` | 800×800 | `assets/source/portrait-gemini-enhanced-original.jpg`: Sofiat's own portrait, enhanced by her with Gemini | Cropped square `crop=1170:1170:0:10,scale=800:800` so Gemini's corner mark is not shown | Contact section |
| `public/cv/sofiat-daud-cv-public-health-researcher.pdf` | PDF | Sofiat's research-positioned CV | None | Hero and bar "CV" buttons, Contact; `/resume.pdf` redirects here |
| `public/cv/sofiat-daud-cv-community-engagement.pdf` | PDF | Sofiat's community-engagement CV | None | Contact |

`assets/source/healthwatch-team-original.jpg` is a group photograph that is no longer shown (the lead photograph already covers Healthwatch). It is kept as a source only.

## Rules

- **Real photographs only.** An enhanced version of her own photo is acceptable with its provenance recorded; an image of her generated from scratch is not.
- **Never reuse a file name for a changed image.** Next.js caches optimised images by URL, so a changed file with the same name can briefly (or, for returning visitors, for longer) show the old picture. Give the replacement a new name and update the reference.
- Write real `alt` text and say where Sofiat is in group shots.

## Re-creating a crop

These are the exact commands (requires `ffmpeg`), run from the repository root:

```bash
# Lead photograph: remove the baked-in letterbox bars
ffmpeg -i assets/source/speaking-event-original.jpg -vf "crop=1096:1462:37:0" -q:v 2 public/photos/speaking.jpg

# Young Mums photograph: drop the Instagram profile icon
ffmpeg -i assets/source/workshop-table-original.jpg -vf "crop=1170:478:0:0" -q:v 2 public/photos/workshop-table.jpg

# Outreach clip: crop out the app interface, web-optimise
ffmpeg -i assets/source/hpv-outreach-reel-original.mp4 -vf "crop=342:584:0:90" \
  -c:v libx264 -crf 22 -preset slow -c:a aac -b:a 96k -movflags +faststart public/photos/hpv-outreach.mp4
ffmpeg -ss 1.5 -i public/photos/hpv-outreach.mp4 -frames:v 1 -q:v 3 public/photos/hpv-outreach-poster.jpg

# Portrait: square crop above the corner mark, then scale
ffmpeg -i assets/source/portrait-gemini-enhanced-original.jpg -vf "crop=1170:1170:0:10,scale=800:800:flags=lanczos" -q:v 2 public/photos/sofiat-portrait.jpg
```

## Known gap

The outreach clip's **spoken audio is not captioned**. The on-screen text carries the message and the page says so under the clip. Adding a caption track (`<track kind="captions">`) with a transcript would close the gap.
