# Anna Martí Estapé · Portfolio

Personal portfolio site for Anna Martí Estapé, graduate consultant in urban sustainability and social impact.

## Stack

- Vite 5 builds a single static page from React 18 and TypeScript.
- Tailwind CSS 3 holds all styling. The colour tokens are in `tailwind.config.ts`.
- Radix UI Dialog runs the PDF viewer in the Projects section.
- The build has no server code. `npm run build` writes plain files to `dist/`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs the packages listed in `package-lock.json`. |
| `npm run dev` | Starts the Vite dev server at http://localhost:8080/anna-marti-portfolio-site/. |
| `npm run build` | Writes the static site to `dist/`. |
| `npm run preview` | Serves `dist/` locally, to check a build. |
| `npm run lint` | Runs ESLint on all TypeScript files. |

## Where the content lives

Each section of the page is one component in `src/components/`. The text and data for a section sit at the top of its file.

| Section | File |
|---|---|
| Hero and profile | `src/components/Hero.tsx` |
| Education | `src/components/Education.tsx` |
| Experience | `src/components/Experience.tsx` |
| Projects, dissertations and conferences | `src/components/Projects.tsx` |
| Skills and languages | `src/components/Skills.tsx` |
| Contact | `src/components/Contact.tsx` |
| Email, LinkedIn and CV links | `src/lib/site.ts` |

Static files are in `public/` and are served from the site root:

- `public/anna-marti-estape-cv.pdf` is the CV behind every "Download CV" button.
- `public/pdfs/` holds the dissertations and project reports.
- `public/images/` holds the portrait and the dissertation maps.

`404.html` in the repo root is the page GitHub Pages shows for an unknown path. Vite builds it next to `index.html`.

To change the CV, replace `public/anna-marti-estape-cv.pdf` and keep the file name.

## Deployment

The site is live at https://annamaes2002.github.io/anna-marti-portfolio-site/.

`.github/workflows/deploy.yml` runs on every push to `main`. It installs the packages with `npm ci`, runs the linter, builds the site, and publishes `dist/` to GitHub Pages. A failed lint or build stops the deployment, and the live site stays on the previous version.

GitHub Pages serves the site from the `/anna-marti-portfolio-site/` subpath, so `base` in `vite.config.ts` is set to that subpath. Link to a file in `public/` through `asset()` from `src/lib/site.ts`, for example `asset('pdfs/msc_thesis.pdf')`. A plain `/pdfs/msc_thesis.pdf` link points outside the subpath and returns 404 on the live site.
