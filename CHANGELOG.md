# Changelog

All notable changes to the atanu.tech portfolio. Times are IST (UTC+5:30).

## [4.0.0] — 2026-12-11

Complete redesign.

### Added
- Light and dark theme on every page: follows the device, sun/moon button in the header, choice remembered.
- Terminal mouse pointer: green arrow with a blinking cursor and a light trail of code characters, `</>` over links and buttons (computers only).
- New home page: portrait hero on a background of code that types itself, with 3D skill logos. Each logo opens the repositories made with it (parallax, like the kit's Travel page), project objects, "Just released" shelf, pinned app story, skills keyboard.
- New GitHub releases appear on the home page by themselves.
- 14 more projects (30 in all). Every project has its own object picture.
- Phone layout: bottom tab bar, swipe cards, bottom-sheet project panel.

### Changed
- Light design, self-hosted fonts, colour tiles.
- The contact form opens Telegram. The email address was removed from the site.

### Removed
- Scroll-scrubbed background, old portrait frames, generated covers.

## [3.2.0] — 2026-10-20 20:10 IST

Home page gets the v3.1 components too, and the first review pass is applied. Scrolling background and hero untouched.

### Added (home page)
- A "Right now" snapshot card under the About pillars: first item of Building, Learning and Looking for from `NOW`, with the updated date and a link to the Now page.
- The contribution heatmap and streak stats inside the Repository Organizer spotlight.
- Details on every project card opens the shared project dialog; `index.html?p=slug` deep links work on the home too.
- A résumé icon button in the hero's social row and a "Résumé (print or PDF)" chip in Contact.
- Search trigger in the mobile drawer; the footer hint is now a button and reads Ctrl K on non-Mac machines.

### Changed
- Heatmap and project dialog are shared modules (`assets/js/heatmap.js` + `assets/css/heatmap.css`, `assets/js/project-dialog.js` + `assets/css/dialog.css`) used by the home and the inner pages. The dialog manages focus, Left/Right arrows keep working after a change, Back closes it, and the palette closes it before opening.
- Heatmap API values are validated and clamped before rendering.
- Muted grey raised for WCAG AA contrast on dark, chalk and white; the closed mobile drawer is out of the tab order and closes on Escape; the hidden home navbar becomes visible when a keyboard user tabs into it; the palette reports the active option to screen readers.
- `?cat=` on the projects page no longer breaks the page on odd values; the boot sequence tolerates one failing module.
- Copy corrected: three apps have APKs (was "six"), final year of B.Tech (was "third"), résumé pointers go to `resume.html`, résumé summary derives its counts from the data file; résumé copy says two A4 pages.
- Contact form validates before opening the mail app. Home `style.css`/`script.js` cache-busters bumped. Dev server survives malformed URLs.

## [3.1.0] — 2026-10-20 18:50 IST

Ideas borrowed from the best developer portfolios, added without touching the home page's scrolling background or hero.

### Added
- Command palette on every page (`assets/js/palette.js`, `assets/css/palette.css`): Ctrl/⌘ K or `/` opens it; search pages, all sixteen projects and quick actions (copy email, write an email, print resume, GitHub, LinkedIn, Telegram, the organizer). `g` then a letter jumps to a page. Trigger buttons in both headers, the mobile drawer and the footers; the key label reads Ctrl K on non-Mac machines.
- `repositories.html`: a GitHub contribution heatmap for the last year (public contributions API, cached an hour) with total, active days, longest and current streak, busiest day and a legend.
- `projects.html`: a Details button on every card opens a project dialog with cover, summary, stack, code and live links, previous/next, and a shareable `?p=slug` link that reopens it.
- `now.html`: a Now page (Building, Learning, Looking for) with a last-updated date, plus a "What I use" section. Content lives in `NOW` in `assets/js/data.js`.
- `resume.html`: a one-page resume rendered from the data file with a print stylesheet tuned for A4; the button prints or saves as PDF. `resume.html?print=1` opens the print dialog directly.
- Footers: a live Kolkata clock and availability line. The contact page's location card shows the local time too.
- Home page: Resume link in the nav and drawer, a search trigger beside Contact, two more "Go deeper" cards (Now, Resume) in a four-column grid, and the clock in the footer. Canvas background, hero and credentials card untouched.
- `sitemap.xml` lists the two new pages; nav in `SITE.nav` has nine entries.

## [3.0.0] — 2026-10-20 13:30 IST

Multi-page rebuild. One page became seven, with shared web components and a single stylesheet.

### Added
- Pages: `about.html`, `skills.html`, `experience.html`, `projects.html`, `repositories.html`, `contact.html`, `404.html`.
- `repositories.html` embeds GitHub Repository Organizer live, plus profile numbers, language counts and recent pushes read from the GitHub API on load.
- Vanilla web components in `assets/js/components.js`: `<site-header>`, `<site-footer>`, `<project-card>`, `<cta-band>`, `<tech-marquee>`.
- All content (projects, timeline, skills, tools, links) lives in `assets/js/data.js`; every page reads from it.
- Sixteen project covers drawn as SVG by `tools/gen_covers.py`, one motif per project. Open Graph image at `assets/img/og-image.png`.
- Motion: hero line reveal, scroll-scrubbed torn-paper portrait inside a card, mouse spotlight on tiles, magnetic primary buttons, timeline fill, count-up stats, skill bars, View Transitions between pages. All off under `prefers-reduced-motion`.
- Design spec in `docs/superpowers/specs/2026-10-20-portfolio-v3-design.md`.

### Changed
- Typeface: Outfit replaced by Bricolage Grotesque (variable optical size and width).
- Palette re-weighted: coral is the primary accent, lime is reserved for live or status signals, and a chalk light band alternates with the midnight base.
- SEO: per-page titles, descriptions, canonicals and Open Graph; sitemap lists all seven pages.

### Home page (background and hero kept, components upgraded)
- Canvas background, hero, credentials card, navbar and dot nav are unchanged. Nav and drawer gain a Repositories link.
- About: three pillar cards (Native Android, Cloud and data, Algorithms and ML) that link to the Skills and Experience pages. "More about me" button beside the existing one.
- Skills: tiles are now links to the Skills page, each with a confidence bar and level that animate on reveal.
- Projects: nine cards generated from `assets/js/data.js` with the SVG cover art (adds VoiceStock, Repository Organizer, Telegram Drive, Local Share). A live spotlight card shows the repository count and organizer-style language folders read from the GitHub API, linking to the Repositories page.
- New "Go deeper" section: six page cards with tilt and accent rails. Replaces the plain link strip. Added to the dot nav.
- Contact: "Full contact page" chip.

### Removed
- The dev grid overlay. The new pages use `assets/css/main.css` and `assets/js/*.js`; the home keeps its own files.

## [2.1.0] — 2026-09-15 21:45 IST

Favicon suite, PWA manifest, and structured assets folder.

### Added
- Multi-format favicon and browser tab icon suite (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, Android Chrome icons).
- Web application manifest (`site.webmanifest`).
- Dedicated `assets/` structure: `assets/icons/` for brand icons and `assets/frames/` for canvas animation frames.

### Changed
- Reorganized image assets into `assets/frames/` and `assets/icons/`.
- Updated asset paths across `index.html`, `script.js`, and `site.webmanifest`.

## [2.0.0] — 2026-09-15 20:45 IST

Design and animation overhaul, new sections, real project data.

### Fixed
- Skill tiles and project cards never appeared: both grids were `kinetic-group`s with no `scroll-in-out-trigger`, so their children stayed at opacity 0.
- Footer never revealed (it sat inside the observer's bottom dead-zone); reveal removed from the footer.
- Dev-only grid inspector (`grid-overlay.js` / `grid-overlay.css`) was shipping on the live site; no longer loaded.
- Hero CTA read "Découvrir mon CV / Projects"; now "See my projects".
- Unused Plus Jakarta Sans font request removed.
- Navbar only appeared while scrolling up; it now shows whenever you are past the hero.
- Hero text was unreadable on phones where the photo's dark cutout sat behind it; hero blocks now get a frosted white panel under 960px.

### Added
- Reading progress bar (lime → coral) fixed to the top of the page.
- Section dot navigation on the right edge (desktop) with hover labels and active state.
- Back-to-top button (appears after one viewport of scroll).
- Stats strip under About with scroll-triggered count-up: 2+ years, 278 GATE score, 57 public repos, 6 core domains.
- `#experience` timeline section: scroll-filled line, alternating cards on desktop, single left rail on mobile. Five entries: Crontel Technologies, Smart Class Connect, GATE CS 2026, JGEC, Bongaon High School.
- Two-row tech marquee scrolling in opposite directions (pauses on hover), replacing the static badge strip.
- Projects section rebuilt with six real repositories from github.com/atanucsejgec: NetPulse, YouTube Downloader, NotiSync (Sender + Receiver), Markdown to Printable, LinkedIn Banner Designer, AutoPilot. Each card has Code/Live links, language colour, and a filter bar (All / Android / Web / Python) with an empty state.
- "See all 57 repositories on GitHub" link below the projects grid.
- Hamburger menu and slide-down drawer under 640px.
- Contact form now submits via Formspree (`fetch`) with inline validation, sending/success/error states and a honeypot field. Falls back to a `mailto:` link until `FORMSPREE_ID` is set in `script.js`.
- Scroll hint at the bottom of the hero.
- `#experience` anchor added to `sitemap.xml`.
- `theme-color` meta and preload hint for the first canvas frame.

### Changed
- Section headings are large display type ending in a coral period (e.g. "Who am I**.**"), echoing the hero's "Atanu Biswas." to tie the light hero and dark sections together. Pill backgrounds and all-caps removed.
- Palette bridged: coral now appears in dark sections (GATE stat tile, timeline node, "Disciplines" label, Live button); lime remains the primary action colour. Tokens renamed to `--lime` / `--coral` with legacy aliases kept.
- Hero arrow draws itself on load (`stroke-dasharray` animation); magnetic hover on the CTA and social buttons; skill icons tip on hover.
- Project cards have a subtle 3D tilt on hover, driven by CSS variables.
- Reveal system moved from per-frame `getBoundingClientRect` over every element to an `IntersectionObserver` (same in/out choreography, far cheaper on mobile).
- Hover lifts compose through `--lift` / `--grow` variables instead of `!important` transform overrides.
- Credentials tab filter and project filter toggle a class instead of writing inline styles.
- Skill tiles gained a one-line sub-label (e.g. "Jetpack Compose, Room, Coroutines").
- `prefers-reduced-motion` now also disables the marquee, tilt, magnetic hover, count-up and arrow animation.
- CSS and JS links carry a `?v=` cache-buster; bump it when deploying.
- Footer copy updated.

### Removed
- Static "Infrastructure & Ecosystem" badge list (replaced by the marquee).
- Placeholder project cards (PulseFit, CloudScale, NeuralInference).
- `alert()` on contact form submit.

## [1.1.0] — 2026-09-12

- Added technical SEO: JSON-LD Person/WebSite schema, Open Graph and Twitter meta, `robots.txt`, `sitemap.xml`.
- Grid inspector overlay set to off by default.
- `CNAME` for atanu.tech.

## [1.0.0] — 2026-09-11

- Initial portfolio: scroll-scrubbed 50-frame canvas background, editorial hero with credentials hub, About, Skills, Projects and Contact sections, kinetic typography and scroll in/out reveals.
