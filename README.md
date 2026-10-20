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
| `repositories.html` | GitHub Repository Organizer embedded, live GitHub stats |
| `contact.html` | Channels and a form |

## Editing content

Everything that is content lives in `assets/js/data.js`: projects, timeline, skills, tools, social links. Change it there and every page updates.

- Add a project: append an object to `PROJECTS`, then run `python3 tools/gen_covers.py` to draw its cover (add a motif in `MOTIFS` or it falls back to tiles).
- Contact form: paste a Formspree form id into `SITE.formspreeId`. While it is empty the form opens the visitor's email app instead.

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
assets/js/main.js        reveals, counters, portrait scrub, filters, GitHub fetch, form
assets/covers/*.svg      generated project covers
assets/frames/           portrait frame sequence used by the hero
tools/gen_covers.py      cover generator
```
