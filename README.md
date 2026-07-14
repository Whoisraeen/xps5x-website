# xps5x-website

Marketing and download site for [XPS5X](https://github.com/Whoisraeen/XPS5X) — a
clean-room, open-source PS5 compatibility layer for Windows, written in Rust.

Live site: **https://whoisraeen.github.io/xps5x-website/**

## Stack

- [Next.js](https://nextjs.org) (App Router, static export via `output: "export"`)
- [Tailwind CSS v4](https://tailwindcss.com)
- Deployed to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
npm run lint
```

`basePath`/`assetPrefix` are set to `/xps5x-website` for production builds only,
so the dev server serves from the root while GitHub Pages serves from the
project subpath.

## Deployment

Every push to `main` builds the site and deploys `out/` to GitHub Pages
(source: GitHub Actions). A `.nojekyll` file is included so Pages serves the
`_next/` asset directory as-is.

## Content policy

This site uses only original text and CSS visuals. It contains no Sony or
PlayStation logos, trade dress, or game artwork, and links only to the XPS5X
open-source repository and its release assets.
