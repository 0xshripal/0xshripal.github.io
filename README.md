# Shripal Singh

Source for [0xshripal.github.io](https://0xshripal.github.io/). The portfolio keeps the light, dark and system themes. A visitor can read the page, navigate to projects and open contact links without JavaScript.

## Development

Use Node.js 22 and run `npm install` followed by `npm run dev`. Run `npm run check` for TypeScript and `npm run build` for production. Run `node scripts/inline-build.mjs` once after the build to reproduce the single HTML bundle published by Pages, then use `npm run preview`.

- `src/App.tsx` contains the biography, projects, tools and public links. Vite renders these components to HTML at build time.
- `src/index.css` contains both palettes and selects a single landscape by viewport and color mode. The build copies the local fonts and their licenses.
- `src/main.tsx` handles theme preference and email copying. Discord presence connects when the contact section approaches the viewport and disconnects when the tab is hidden or the section leaves view.
- `public/prayog-lab/` is an independent project served unchanged.

## Publishing

The Pages workflow builds and deploys pushes to `main`. It caches public Discord profile images when available, otherwise the bundled avatar is used. For a project site, set `PAGES_BASE` to the path including both slashes, for example `/portfolio/`.

The original site was adapted from Rai Minimal Portfolio. The supplied template did not include a license. Check permissions before reusing any original template artwork.
