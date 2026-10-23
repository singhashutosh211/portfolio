# Ashutosh Singh — Portfolio

A static personal site built with React, Vite, Tailwind CSS, and Framer Motion. Dark by default, with a light mode that sticks. Content lives in one file so it is easy to make it yours.

## Customize

Edit `src/data/content.js` for your name, bio, skills, projects, experience, and social links.

Also update the title, description, and JSON-LD in `index.html`.

- Resume: replace `public/resume.pdf`
- Portrait: add an image to `public/` and set `profile.photo` to the filename, for example `'portrait.jpg'`

## Run locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

Other scripts:

```bash
npm run build    # static site in dist/
npm run preview  # serve the production build
npm run lint
```

## Deploy to GitHub Pages

The Vite `base` is `./`, so the same build works for a user site (`username.github.io`) and a project site (`username.github.io/repository`).

### Option A — GitHub Actions

1. Push this project to a GitHub repository. The workflow deploys from the `main` branch. If your default branch has another name, change it in `.github/workflows/deploy.yml`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main`. The **Deploy to GitHub Pages** workflow builds the site and publishes it.
5. The live URL appears on the workflow run and under **Settings → Pages**.

### Option B — `gh-pages` branch

```bash
npm run build
npx gh-pages -d dist
```

Then in **Settings → Pages**, set **Source** to **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`.

## Wire up the contact form

The form validates in the browser and does not send mail yet. To deliver messages, point the submit handler in `src/sections/Contact.jsx` at [Formspree](https://formspree.io), Resend, or your own API.
