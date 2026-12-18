# Thangavelu S, portfolio

Static site: HTML, CSS and JavaScript. No build step. Fonts and icons are bundled in `assets/`, so it works offline.

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Structure
- `css/tokens.css`: global colour and text styles. Change the forest or cream values here and the whole site updates.
- `css/main.css`: layout and components.
- `js/content.js`: all content (projects, experience, skills, education). This is the "CMS".
- `js/components.js`: reusable components (header, rows, project artwork, hero name effect, scroll text, hover preview).
- `index.html`: home page. `case-study.html?p=<slug>`: one template for every project.

## Add a project
Copy one object in `projects` inside `js/content.js`, change its fields (`slug`, `title`, `summary`, `flow`, `points`, `stack`, `live`, `github`), and pick `plate`: `heart`, `travel` or `homespace`. It appears in the work list and gets its own case-study page automatically.

## Before you publish
- Homespace Essentials has no live link yet. Set `live` and `github` for it in `js/content.js`. The GitHub links on all three projects currently point to your profile.
- Replace `assets/Thangavelu_S_Software_Developer_Resume.pdf` when your resume changes.

## Deploy (Vercel)
Push this folder to GitHub, import it in Vercel, leave the build command empty and the output directory as `.`.
