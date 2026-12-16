# Aditya Gupta — Proof of Work & Developer Portfolio

Minimalist, developer-focused portfolio and proof-of-work site built with React, TypeScript, and Vite, configured for automated deployment to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## GitHub Pages Deployment

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`:

1. Create a GitHub repository (either `agnt17.github.io` for a root user site, or a project repo such as `portfolio` — `vite.config.ts` uses `base: './'` so both work out of the box).
2. Push the `main` branch to GitHub.
3. In your repository settings, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Every push to `main` automatically builds `dist/` and deploys to GitHub Pages.
