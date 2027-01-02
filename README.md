# FijoWeb

Free, step-by-step guide for university students in Colombia looking for their first tech internship or job. University project for "Informática y Convergencia Tecnológica" (CUN). Visitor-facing text is in Spanish.

Live site: https://baxx1199.github.io/fijoWeb/

Plain HTML, CSS and JavaScript: no build step, backend or database.

## Replace the placeholders

Edit `js/config.js`: YouTube video ID, podcast file, Google Forms link and team names.

## Edit content

| Content | File |
|---|---|
| Courses | `js/courses-data.js` |
| Job portals | `js/portals-data.js` |
| Everything else | the matching `.html` file |

The header and footer are repeated in each HTML file. The course and portal counts also appear in `index.html`, `courses.html` and `portals.html`.

## Run locally

Open `index.html` in a browser, or use any static server.

## Publish

GitHub repository → Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Documents

`docs/` holds the survey, the feedback form text, the podcast and video scripts, and the project facts (all in Spanish).
