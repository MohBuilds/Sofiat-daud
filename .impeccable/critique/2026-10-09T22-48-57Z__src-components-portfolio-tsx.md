---
target: current portfolio
total_score: 21
max_score: 36
na_heuristics: 10
p0_count: 2
p1_count: 3
timestamp: 2026-10-09T22-48-57Z
slug: src-components-portfolio-tsx
---
# Critique: Sofiat portfolio (src/components/portfolio.tsx)
Method: dual-agent. Aesthetic 4/10. Heuristics 21/36 (H10 n/a).
H1 3, H2 2, H3 3, H4 1, H5 3, H6 2, H7 2, H8 2, H9 3, H10 n/a.
## Specificity
Generic Notion reskin; tokens named notion-blue/notioninter; fake document chrome on hero photo.
## Priority issues
- [P0] No authored identity; replace with documentary editorial concept ("Field Notes").
- [P0] Manrope never renders: --font-notioninter at :root references --font-manrope defined only on body (globals.css:58, :84). System font fallback everywhere.
- [P1] CV content gaps: NPHCDA Nigeria, 25% HPV inquiry rise, 500+ materials/3 campaigns, 2,000+ reach, 15% safety outcomes, SPSS, Safeguarding L3, Johns Hopkins, FPH membership, Yoruba, MPH title/modules.
- [P1] Imagery: letterbox bars in sofiat_speaking.jpg, subject unidentified in group shots, ungraded, boxed in cards; AI headshot with Gemini watermark must not ship.
- [P1] Video hidden in disclosure with captions apology; defensive evidence disclaimer.
- [P2] Motion token-level, one section only; initial={false} keyframe snap.
## Detector
CLI: 4 side-tab in unused legacy files research/skills/testimonials/work.tsx (dead code). 15 off-ramp font sizes in globals.css. Browser: line-length 87/130ch; nav occlusion likely false positive; no overflow; 12 rendered font sizes; contrast passes.
## Note
Three .impeccable/review screenshots show the old green design.
