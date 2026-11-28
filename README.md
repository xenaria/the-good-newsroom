# The Good Newsroom

A 10-day prayer and fasting devotional built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build is written to `dist/`.

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages whenever `main` is pushed.

1. In the GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
4. The site will be available at:

   **https://xenaria.github.io/the-good-newsroom/**

The workflow sets `BASE_PATH=/the-good-newsroom/` while building so that the CSS, JavaScript, and images resolve under the project page path. If the repository is renamed or a custom domain is added, update that value in the workflow and the `base` setting in `vite.config.js`.
