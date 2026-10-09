---
slug: src-app-page-tsx
score: 14
max_score: 32
rating: Poor
method: dual-agent
---

Method: dual-agent (A: /root/design_review; B: /root/evidence_review).

Source-based critique; rendered browser inspection unavailable. Product content is specific, but visual structure is interchangeable: repeated centered headings, icon cards, teal gradients, badges, decorative motion, and duplicated expertise inventories.

Nielsen scores: status 1; real-world match 2; control 2; consistency 2; prevention 2; recognition 3; efficiency n/a; minimalism 1; recovery 1; documentation n/a. Total 14/32, provisional.

Strengths: relevant documentary photos, named organizations and publication links, existing shared primitives, labeled form fields and a real resume file.

Priority findings:
- P1: Contact's Start a Conversation button has no action. Form opens a mailto draft while claiming to send.
- P1: Metrics such as 15% Safer Environment lack definitions and provenance. Testimonials and dissertation publication claims need verification; no fabrication claim is made.
- P1: Work, Research, Skills, Achievements and About repeat content at equal visual weight. Selected work should lead.
- P1: Video modal opener is click-only; mobile menu is unnamed. Fix keyboard access and labels.
- P2: Repeated perpetual motion, no reduced-motion handling, false pointer affordances and generic card treatments obscure the work.

Detector: four side-tab warnings at research.tsx:150, skills.tsx:100, testimonials.tsx:55, work.tsx:110. Thick border-l-4 exists in all four. Three are hover-only. This is stylistic evidence, not proof of AI origin. Valid JSON returned with exit 1.

Personas: first-time visitors face overlapping destinations and generic positioning; trust testers cannot contextualize metrics; mobile visitors face long repeated sections and a 36px unnamed menu target; keyboard users cannot activate the local video opener.

Proposed direction: Public health, in person. Documentary photographs, paper-white and charcoal, a restrained deep-green accent, confident sans-serif typography and readable editorial structure. Introduction, selected work, field footage, publication index, short biography, direct contact. One signature photo-to-case-study scroll handoff; restrained supporting motion. Shared section, case, publication, evidence, caption, link and contact components. Preserve factual content and verify claims before prominent use.

Run notes: target src/app/page.tsx; derived slug src-app-page-tsx; ignore list absent; assessments isolated; CLI completed; browser fresh-tab attempt failed with node_repl kernel/windows sandbox error; no page visibility, overlays, injection or runtime measurements. npm ci was attempted, stalled after npm-path access warning, and cancelled. No live server or temporary report files created. Source and one existing speaking photograph were inspected. No UI edits.

Open decisions: intended audience (hiring, research partners, or community organizations); flagship case; which claims and endorsements have supporting evidence.
