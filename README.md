# Samir Thapa: Developer Portfolio

React, Tailwind CSS, Framer Motion and Lucide, built with Vite. Single page, so no router.

## Run locally
    npm install
    cp .env.example .env.local   # then add your email
    npm run dev

## Finish these before sharing
- `.env.local` and Vercel Environment Variables: `VITE_CONTACT_EMAIL`, `VITE_LINKEDIN_URL`, and optionally `VITE_WEB3FORMS_KEY`
- `src/data/site.js`: `photo`, `cv`, and each project's `screenshot`, `github`, `live`, `tech`
- Check that project descriptions and skill levels are accurate
- `index.html`: use the full URL for `og:image` once deployed

Put images and your CV in `public/` and reference them as `/filename`.

## Contact form
Without a Web3Forms key, the form opens the visitor's email app. With a free key from
https://web3forms.com, messages are delivered to your inbox. Redeploy after changing variables.

## Deploy to Vercel
Push this folder to GitHub, import it at https://vercel.com/new (Vite is detected), add the variables, deploy.

`lucide-react` is pinned to 0.460.0 for its GitHub and LinkedIn icons.
