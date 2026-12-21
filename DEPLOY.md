# Deploys

## How it works

1. A change is committed and pushed to the `main` branch on GitHub (`github.com/cerenmurgan/cerenmurgan.com`).
2. Cloudflare sees the push and builds the site: `npm run build` checks the code (TypeScript) and builds it with Vite into `dist/`.
3. Cloudflare publishes `dist/` (`npx wrangler deploy`). The site is updated in about a minute.

Nobody deploys by hand. Hosting is on Cloudflare's free plan and the site never sleeps.

Only what the build puts in `dist/` is published: the page, its code and styles (`app/`), and the images and videos (`assets/`, copied from `public/assets/`). `_resources/` is never in git and never published.

Live address: https://cerenmurgan.cerenmurgan-com.workers.dev (until `cerenmurgan.com` is registered).

## Images and videos (Cloudinary)

- The original files are in `public/assets/` and are published with the site (as `assets/...`).
- On the live site, the page asks Cloudinary (free plan, cloud name `tslewu1b`) for each lazy image and each video at the size of its slot. Cloudinary fetches the file from the live site the first time, resizes it, and keeps the result. Nothing is uploaded by hand and no resized copies are in the project.
- To add or replace an image or video: put the file in `public/assets/` and push. That is all. A replaced file gets a new version tag by itself, so Cloudinary never shows the old one.
- There is no fallback: if Cloudinary fails, or its monthly credits run out, the lazy images and the resized videos don't load until it is back (Ceren, 2026-12-21: a fallback is not necessary). Images that load at once (logos, first slides) are always the original files.
- Usage: console.cloudinary.com, or `cld admin usage` in Terminal. The free plan has 25 credits a month.
- On this Mac (`npm run serve`) Cloudinary is off and every file is the original.

## Where to see whether a deploy worked

- **GitHub:** open the repository. A green check next to the latest commit means it is live. A red cross means it failed. Click it to see why.
- **Cloudflare:** dash.cloudflare.com, then Workers & Pages, then `cerenmurgan`, then Deployments. The newest row at the top is what is live. Build logs are under Settings, then Builds.

## If a deploy fails

- The live site stays on the last good version. Nothing breaks for visitors.
- Ask Claude Code: "the last deploy failed, please check". It can read the build log and fix the cause.
- To go back to an older version: in Cloudflare, open Deployments, pick the last good one and choose Rollback. Or ask Claude Code to revert the last commit and push.

## Run it on this Mac

- Build and see the site locally: `npm run build`, then `npm run serve`, then open `http://localhost:8791`.
- While working on the code: `npm run dev` gives a live preview that reloads on every save (Vite shows its address, usually `http://localhost:5173`). Check the built site before pushing.
- Check all pages (while it is being served): `node _resources/tools/check-pages.js` (must say "All pages clean").
- Use `npm run serve` for the page check, not `python3 -m http.server`. Python's server drops connections under load and the check then reports images as broken when they are fine.

## Setup facts

- Cloudflare Worker name: `cerenmurgan` (must match `name` in `wrangler.jsonc`).
- Build command: `npm run build`. Deploy command: `npx wrangler deploy`. Production branch: `main`.
- Domain: `cerenmurgan.com`, to be registered and managed in the same Cloudflare account. When it is live, nothing changes in the code: the page already accepts `cerenmurgan.com` and `www.cerenmurgan.com` (`MEDIA_HOSTS` in `src/media.ts`).
- Technology: Vite + TypeScript (since 2026-12-21). Node 22 or newer (`.node-version`).
- Deploy by hand, if ever needed: `npm run deploy` (needs `npx wrangler login` once).
