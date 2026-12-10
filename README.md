<p align="center">
  <img src="docs/hero.svg" alt="atanu.tech: Atanu Biswas beside a phone running Photo Sorter, with objects from the other projects" width="100%">
</p>

<div align="center">

![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=gsap&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

**The portfolio of Atanu Biswas: Android apps and small tools that fix everyday problems**

<a href="https://atanu.tech"><img src="docs/visit.svg" alt="Visit atanu.tech" width="222"></a>

[🌐 Visit Website](https://atanu.tech) • [🐛 Report Bug](https://github.com/atanucsejgec/atanucsejgec.github.io/issues/new) • [💬 Telegram](https://t.me/Atanucse)

</div>

---

## ✨ Features

<p align="center"><img src="docs/releases.svg" alt="A new GitHub release drops onto the home page's shelf by itself" width="100%"></p>

* **Just released**: new GitHub releases appear on the home page without editing it
* **30 projects as objects**: each one opens into a panel with its story, code and download
* **App story**: scroll through real app screens inside one phone
* **Light and dark theme**: follows your device, or press the sun/moon button
* **Skills keyboard**: press a key to see what was made with it
* **Made for phones**: bottom tab bar, swipe cards, large buttons
* **Command palette**: Ctrl K (⌘ K on a Mac) or `/`, or `g` then a letter (`g p` for projects)
* **Live GitHub page**: stats, a year of commits and the Repository Organizer
* **Printable résumé**, made from the same data as the site
* Works with reduced motion turned on, and has no trackers

## 🌐 Use it online

Open **[atanu.tech](https://atanu.tech)**. Nothing to install.

| Page | What it is |
|---|---|
| `index.html` | Home |
| `projects.html` | All projects, with filters |
| `repositories.html` | Live GitHub account, commits, Repository Organizer |
| `about.html`, `skills.html`, `experience.html` | Who, what with, where |
| `now.html` | What is in progress this month |
| `resume.html` | Résumé to print or save as PDF |
| `contact.html` | Channels, and a form that opens Telegram |

## 🛠️ Build from Source

No build step and nothing to install except Node.js:

```bash
git clone https://github.com/atanucsejgec/atanucsejgec.github.io.git
cd atanucsejgec.github.io
node server.js
```

Then open http://localhost:3000.

## 🧰 Tech Stack

| Part | Used |
|---|---|
| Pages | HTML, CSS, JavaScript, web components |
| Motion | GSAP and ScrollTrigger, Web Animations API |
| Data | GitHub REST API, one content file |
| Type | Funnel Display and Funnel Sans, self-hosted |
| Hosting | GitHub Pages |

## 🏗️ Architecture

```mermaid
flowchart LR
  D[assets/js/data.js] --> C[components.js]
  C --> P[Pages]
  G[GitHub API] --> R[releases.js] --> P
  G --> H[heatmap and stats] --> P
```

## 📂 Project Structure

```
index.html, *.html        pages
assets/js/data.js         all content: projects, timeline, skills, links, releases
assets/js/components.js   header, footer, project card, tab bar
assets/js/home.js         home page motion
assets/js/releases.js     "Just released" shelf
assets/js/palette.js      command palette
assets/css/main.css       shared styles (home.css for the home page)
assets/obj/               project objects
assets/me/                portraits
```

## 📖 How to Use

<p align="center"><img src="docs/content.svg" alt="Editing data.js updates the project, resume, now and home pages" width="100%"></p>

* **Add a project**: append an object to `PROJECTS` in `assets/js/data.js`. `img` names a picture in `assets/obj/`, `bg` picks the tile colour.
* **Contact form**: opens Telegram. To receive messages by form instead, paste a Formspree id into `SITE.formspreeId`.
* **Now page**: edit `NOW` and its `updated` date.

## ❓ FAQ

**Does a new release need an edit?** No. The home page finds it through the GitHub API. Adding it to `data.js` gives it its own picture.

**Why is the shelf sometimes shorter?** GitHub limits visitors without an account; then the saved list is shown.

## 👨‍💻 Developer

**Atanu Biswas** — [atanu.tech](https://atanu.tech) • [GitHub](https://github.com/atanucsejgec) • [LinkedIn](https://www.linkedin.com/in/atanucsejgec)

## 🙏 Acknowledgements

* [GSAP](https://gsap.com) for the motion, under its own standard license
* [Funnel](https://github.com/Dicotype/Funnel) typeface, SIL Open Font License
* The Android robot is reproduced or modified from work created and shared by Google, under the Creative Commons 3.0 Attribution License. Other logos belong to their owners and only show which tools I use
* Object pictures made with Gemini, portraits with ChatGPT

<div align="center">

[🌐 Visit Website](https://atanu.tech) • [🐛 Report Bug](https://github.com/atanucsejgec/atanucsejgec.github.io/issues/new) • [💬 Telegram](https://t.me/Atanucse)

<img src="https://capsule-render.vercel.app/api?type=waving&color=7d9bff&height=90&section=footer" width="100%" alt="">

</div>
