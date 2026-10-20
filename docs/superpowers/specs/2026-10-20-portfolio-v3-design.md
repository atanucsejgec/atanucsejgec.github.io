# atanu.tech v3 — multi-page portfolio redesign

Date: 2026-10-20. Author: Claude (autonomous session), on Atanu Biswas's request:
"update every page, more screens, professional look, show GitHub Repository Organizer
on a page, components, style and animation, AI-generated imagery".

## Intent
Turn the single-page site into a 7-page portfolio that a recruiter can read in
three minutes and a collaborator can dig into for thirty. Keep the existing brand
(coral #ff4757, lime #d4ff32, midnight navy, the torn-paper portrait) and make it
feel designed rather than assembled.

## Pages
1. `index.html`      Home: hero (portrait scrub), three pillars, featured work, journey teaser, live GitHub strip, contact CTA.
2. `about.html`      Who Atanu is, how he works, education, what he is doing now.
3. `skills.html`     Skill matrix by domain, how one of his apps is wired (Android ↔ Lambda ↔ RDS), tooling.
4. `experience.html` Full timeline: Crontel Technologies, Smart Class Connect, GATE CS 2026, JGEC, Bongaon High School.
5. `projects.html`   Curated, filterable gallery of 16 real repositories with generated cover art.
6. `repositories.html` GitHub Repository Organizer showcase: what it does, live embed, live profile numbers from the GitHub API.
7. `contact.html`    Form (Formspree or mailto fallback), direct channels, availability.
Also `404.html`, refreshed `sitemap.xml`, `robots.txt`, `site.webmanifest`, OG image.

## Design tokens
- Midnight `#0f1628` page, Deep `#161f36` surfaces, hairline `rgba(236,240,255,.09)`.
- Chalk `#f2f3f6` light band (About strip, Journey), ink `#0f1628` on it.
- Coral `#ff4f5e` primary accent (links, CTAs, active states). Lime `#d4ff32` only for "live" signals (GitHub fetch, status dots, counters).
- Type: Bricolage Grotesque for everything (opsz 96 / width 90 / 800 for display; opsz 12 / 400 body). JetBrains Mono only for real code.
- Layout: 12-col grid, max 1240px, 24px gutters, left aligned. Hero 7/5 split.
- Radius encodes hierarchy: 24px feature tiles, 14px cards, 8px controls, pill chips.

## Motion
One orchestrated hero load. Scroll-scrubbed portrait frames. Section reveals only
for headings and grids, once. Count-up on numbers, timeline line draw, magnetic
primary buttons, mouse spotlight on dark tiles, View Transitions between pages.
Everything disabled under `prefers-reduced-motion`.

## Non-goals
No framework, no build step (GitHub Pages serves files as-is). No fabricated
project claims: descriptions come from each repo's README or its visible contents.

## Imagery
No raster image generator is available in this session. Project covers are
code-drawn SVGs (tools/gen_covers.py) themed per project. OG image is drawn with PIL.

## v3.1 addendum (2026-10-20, evening)
Borrowed from portfolios that recruiters remember: a command palette (Rauno
Freiberg, Brittany Chiang style), a contribution heatmap and streaks on the
repositories page, project dialogs with shareable links, a Now page in Derek
Sivers' sense, a printable resume generated from data.js, and a local-time
line in the footer. Constraint kept: the home page's scrolling canvas
background and hero are untouched; the home only gained a search trigger, a
Resume nav link, two explore cards and a footer clock.
