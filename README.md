# timolung.github.io

Personal landing page at the root of my GitHub Pages user site. Links out to every project site I run.

Stack: Vite + React + TypeScript + Tailwind v4. No backend, no analytics.

Design: uses the [Lung Family Design System](src/design-tokens.README.md) (sage + warm cream, Fraunces display, Inter body). Light variant.

## Add a new site

Edit `src/sites.ts`:

```ts
{
  slug: "new-site",
  title: "New Site",
  description: "One sentence.",
  href: "https://timolung.github.io/new-site/",
  image: "/sites/new-site.jpg", // drop the file into public/sites/
  // imageFit: "contain", // optional, default is "cover"
},
```

Add `public/sites/new-site.jpg` (or `.png` / `.svg` / `.webp`) and push. The GH Actions workflow deploys on push to `main`.

Missing image = the grid renders a placeholder tile with the title's initial. Name the eventual asset `<slug>-placeholder.<ext>` in `public/sites/` so I know it's a temporary replace-me.

## Dev

```sh
npm install
npm run dev
npm run build
npm run typecheck
```

## Deploy

GitHub Pages is configured to deploy from the Actions workflow at `.github/workflows/deploy.yml`. Push to `main` and the site rebuilds.

First-time setup: in the repo's GitHub Settings → Pages, set Source to "GitHub Actions".
