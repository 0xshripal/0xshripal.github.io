# Shripal Singh portfolio

Adapted from the supplied Rai Minimal Portfolio template. Original layout, motion and decorative artwork retained. Verify the original template and artwork permissions before public deployment (no license was included in the supplied ZIP).

## GitHub Pages
1. Create a public repository named YOUR-USERNAME.github.io (or an ordinary repository for a project site).
2. Upload the contents of this folder, including `.github/workflows/pages.yml`, to the main branch. Git or GitHub Desktop is recommended so hidden folders are included.
3. Open Settings > Pages > Build and deployment > Source > GitHub Actions.
4. Run the workflow from Actions if necessary. It builds `dist/index.html` and deploys the compiled assets automatically.

## Local preview
Use Node.js 22. Run `npm install`, then `npm run dev`. To build for a root site use `npm run build`; deploy the contents of `dist/` rather than the source index.html. For a project site set PAGES_BASE to `/repository-name/` before building.

## Personalize
Edit `src/App.tsx` for biography, projects, stack and public contact links. Replace `public/avatar.png` with an avatar you have permission to publish. Discord presence is disabled until an optional public ID is configured. No private contact details are included. The projects and technology list are editable examples, not verified accomplishments.

Build verification: dependencies could not be downloaded in the preparation environment, so the production build has not been tested there.
