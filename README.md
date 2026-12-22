# XIXI Studios

[View the portfolio](https://xixistudios.github.io/portfolio/)

## Local preview

Use Node 20 or later. Run `npm ci` once, then `npm run dev`. Open the local URL Vite prints.

## Production

Pushing to main builds and deploys the app with GitHub Actions. The Pages build sets `VITE_BASE_PATH=/portfolio/` and generates entry points for each project. Run `npm run build` and `npm run preview` for a local production preview.

## Offline review

Run `node scripts/review.mjs` to build a double-clickable copy in `review/XIXI Review`. Share that entire folder.

## Updating the site

- The opening composition lives in `src/components/Hero`. Watch reels opens the first entry in REELS.
- Edit `src/data/reels.ts` to update full films, posters and previews. REELS controls the nine featured videos. PROJECT_FILMS supplies the separate case study player.
- Project pages use `src/data/projects.ts`. The homepage selection lives in `src/components/ProjectGallery`.
- Services, archive and contact data live in `src/data/services.ts` and `src/data/studio.ts`. Contact opens an email draft or copies the brief.

## Loading performance

The Pages workflow runs `VITE_BASE_PATH=/portfolio/ npm run build` followed by `node scripts/pages.mjs`. This renders HTML for the home and project routes. The browser attaches interactions when React loads.

After replacing media, run `node scripts/compact-media.mjs` from the project root with FFmpeg installed. Commit the generated `public/media/compact` assets. Originals stay available for playback and zoom.
