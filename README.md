# Samir Thapa: portfolio

A multi-page portfolio made with React, React Router, Vite and Tailwind CSS.

    npm install
    npm run dev      # work on it
    npm test         # quick checks of the text and data
    npm run build    # production files in dist/
    npm run preview  # look at the production files

## Update it

- **Contact details and links:** `src/data/site.js`. Fields left as `''` are hidden.
- **Projects:** `src/data/projects.js`. Pictures go in `public/work/`, 1440 x 900.
- **Skills and journey:** `src/data/skills.js` and `src/data/journey.js`.
- **Page titles and descriptions:** `src/data/pages.js`.
- **Longer text:** the page files in `src/pages/`.

The cart demo's items and rules are in `src/features/projects/splitCart.js`. They copy My Clothing's checkout, so change both together.

## Resume PDF and link preview picture

Both are made from the site itself. After changing the resume, projects, skills or the top of the home page, run:

    npm install --no-save playwright-core axe-core sharp
    npm run build
    node tests/browser/make-files.mjs
    npm run build

## Contact form

Copy `.env.example` to `.env.local` and add a Web3Forms key. Without a key the form is hidden and only the contact links show.
On the hosting service, set `VITE_WEB3FORMS_KEY` too.

## Browser checks

These open the built site in Chrome. In Git Bash:

    npm install --no-save playwright-core axe-core sharp
    npm run build
    VITE_WEB3FORMS_KEY=test-key npx vite build --outDir tests/browser/withkey
    mkdir -p tests/browser/shots
    node tests/browser/audit.mjs
    node tests/browser/flows.mjs
    node tests/browser/shots.mjs
