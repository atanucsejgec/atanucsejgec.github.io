# atanu.tech

Portfolio of Atanu Biswas. Static HTML, CSS and JavaScript, served by GitHub Pages at https://atanu.tech.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: original canvas hero and background, upgraded sections (pillars, skill bars, cover-art projects, live repo folders, page cards). Uses its own `style.css` and `script.js` |
| `about.html` | Bio, how I work, education |
| `skills.html` | Skill matrix, architecture diagram, tools |
| `experience.html` | Full timeline |
| `projects.html` | Sixteen projects with filters |
| `repositories.html` | GitHub Repository Organizer embedded, live GitHub stats, contribution heatmap with streaks |
| `now.html` | What I am building, learning and looking for this month, plus the tools I use |
| `resume.html` | One-page resume generated from the data file; print or save as PDF |
| `contact.html` | Channels and a form |

Every page has a command palette: press Ctrl K (⌘ K on a Mac) or `/`, or type `g` then a page letter (`g p` for Projects).

## Editing content

Everything that is content lives in `assets/js/data.js`: projects, timeline, skills, tools, social links. Change it there and every page updates.

- Add a project: append an object to `PROJECTS`, then run `python3 tools/gen_covers.py` to draw its cover (add a motif in `MOTIFS` or it falls back to tiles).
- Contact form: paste a Formspree form id into `SITE.formspreeId`. While it is empty the form opens the visitor's email app instead.
- Now page: edit `NOW` (building, learning, looking, uses) and bump `NOW.updated`.
- Resume: it reads `TIMELINE`, `SKILLS`, `TOOLS` and the featured `PROJECTS`; the summary sentence is in `renderResume()` in `assets/js/main.js`.

## Running locally

```
node server.js
```

then open http://localhost:3000. No build step and no dependencies.

## Structure

```
assets/css/main.css      one stylesheet: tokens, layout, components, motion
assets/js/data.js        content
assets/js/components.js  <site-header>, <site-footer>, <project-card>, <cta-band>, <tech-marquee>
assets/js/main.js        reveals, counters, portrait scrub, filters, GitHub fetch, heatmap, project dialog, now, resume, form
assets/js/palette.js     command palette and keyboard shortcuts (loaded on every page, including the home)
assets/css/palette.css   palette styles, self-contained so the home page can use them too
assets/js/heatmap.js     contribution heatmap (home spotlight and repositories page), with heatmap.css
assets/js/project-dialog.js  project details dialog with ?p=slug links (home and projects page), with dialog.css
assets/js/home-extras.js Now snapshot card and heatmap call on the home page
assets/covers/*.svg      generated project covers
assets/frames/           portrait frame sequence used by the hero
tools/gen_covers.py      cover generator
```
