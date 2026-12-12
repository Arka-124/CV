# Deepak Jaish — Portfolio

Personal portfolio of **Deepak Jaish**, a robotics engineering student (B.Tech, Automation & Robotics, USAR, GGSIPU, Delhi) who works across hardware and software.

The design is a technical drawing sheet: grid paper, a sheet border with zone markers, numbered "sheets" for each section and a title block. A toggle switches between a light **Paper** style and a dark **Blueprint** style, and the choice is remembered.

## Features

- **Fig. 1, an interactive 2-DOF arm.** A line-drawn planar robot arm in the hero solves inverse kinematics to follow the pointer and shows its joint angles live. When idle it traces a slow path. It pauses when off-screen and stays still for visitors who prefer reduced motion.
- **Skills as a bill of materials**, plus a sketch → model → fabricate → program → test workflow diagram.
- **Project register** with Hardware / Software / Hybrid filters. Each card opens a detail "sheet" (problem, approach, specifications, links).
- **Experience as a revision history**, with education and achievements alongside.
- **Redline placeholders.** Anything still to be filled in is marked in red (`TBD` / `SAMPLE`), so it's easy to spot.
- Plain HTML, CSS and JavaScript: no build step, no frameworks, no tracking. Only the fonts are external (Google Fonts).

## Structure

```
index.html              All page content
assets/css/style.css    Design system, layout, both sheet styles
assets/js/projects.js   Project data (edit this to change projects)
assets/js/main.js       Sheet toggle, menu, reveal, project register, arm
assets/img/favicon.svg  Favicon
```

## Editing content

| What | Where |
|---|---|
| Projects (currently samples) | `assets/js/projects.js`: edit an entry and set `sample: false` to remove the SAMPLE stamp. Line drawings are in `ICONS` in `main.js`. |
| Experience placeholders | `index.html`, section `#experience`: rows with `class="is-tbd"` |
| Achievement placeholders | `index.html`, section `#achievements`: cards with `class="ach-card is-tbd"` |
| Photo | `index.html`, `.photo-slot`: replace the placeholder `<svg>` with `<img src="assets/img/deepak.jpg" alt="Deepak Jaish">` |
| Skills | `index.html`, section `#skills` |
| Contact links | `index.html`, section `#contact` |

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

GitHub Pages: in the repository settings, go to Pages, deploy from a branch, and choose the branch and `/ (root)`.
