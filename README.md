# Shripal Singh

Source for [0xshripal.github.io](https://0xshripal.github.io/). The portfolio keeps the light, dark and system themes. A visitor can read the page, navigate to projects and open contact links without JavaScript.

## Development

Use Node.js 22 and run `npm install` followed by `npm run dev`. Run `npm run check` for TypeScript and `npm run build` for production. Run `node scripts/inline-build.mjs` once after the build to reproduce the self-contained HTML pages published by Pages, then use `npm run preview`.

- `src/App.tsx` contains the biography, projects, tools and public links. Vite renders these components to HTML at build time.
- `src/index.css` contains both palettes and selects a single landscape by viewport and color mode. The build copies the local fonts and their licenses.
- `src/main.tsx` handles theme preference and email copying. Discord presence connects when the contact section approaches the viewport and disconnects when the tab is hidden or the section leaves view.
- `public/prayog-lab/` is an independent project served unchanged.

## Publishing

The Pages workflow builds and deploys pushes to `main`. It caches public Discord profile images when available, otherwise the bundled avatar is used. For a project site, set `PAGES_BASE` to the path including both slashes, for example `/portfolio/`.

The original site was adapted from Rai Minimal Portfolio. The supplied template did not include a license. Check permissions before reusing any original template artwork.

## Project journey

The homepage cover links to `/journey/`. Vite generates both pages. Scroll or swipe vertically through seven full-screen chapters. The artwork follows the scroll position. Arrow keys and chapter buttons also navigate, and Close or Escape returns to `/#journey`. Reduced motion disables the animated transitions. All seven chapters are readable without JavaScript.

## Instagram story ring

The default is a plain photo. Instagram activity and sleep status are unavailable to this public profile card. The ring is independent of Discord status.

To enable story checks on the professional Instagram account, add an Instagram Login user token with basic profile access for the configured username as the Actions repository secret `INSTAGRAM_ACCESS_TOKEN`. Set the Actions repository variable `INSTAGRAM_STORIES` to `true` to enable scheduled checks. Use the Pages workflow dispatch for an immediate check. Replace the secret before the token expires. Never put the token in a public file or a client environment variable.

The build checks the account and active story timestamps using Meta's API. Only the expiry is published. Scheduled checks run twice an hour when enabled, rebuilding the site only on a change. Deletion may take until the next successful check to appear. The browser removes the ring when the story expires even if the user leaves the tab open.
