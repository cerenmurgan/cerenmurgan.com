# Deploys

## How it works

1. A change is committed and pushed to the `main` branch on GitHub (`github.com/cerenmurgan/cerenmurgan.com`).
2. Cloudflare sees the push and builds the site: `npm run build` checks the code (TypeScript), renders every page to HTML and writes the site into `dist/client/`.
3. Cloudflare publishes `dist/client/` (`npx wrangler deploy`). The site is updated in about a minute.

Nobody deploys by hand. Hosting is on Cloudflare's free plan and the site never sleeps.

Only what the build puts in `dist/client/` is published: the pages (`index.html`, `aixplain/index.html`, ...), their code and styles (`app/`), the images and videos (`assets/`, copied from `public/assets/`), `404.html`, `sitemap.xml` and `robots.txt`. `_resources/` is never in git and never published.

Live address: https://cerenmurgan.com (`www.cerenmurgan.com` shows the same pages). The first address, https://cerenmurgan.cerenmurgan-com.workers.dev, keeps working.

## Addresses

- Home is `/`. Each work is `/<id>` (`/aixplain`, `/blackkite`). A chapter is `/<id>#<chapter>` (`/aixplain#identity`).
- The old addresses (`/#aixplain`, `/#aixplain/identity`) still work: the page sends them to the new ones.
- An address that isn't a page shows the "Page not found" page with a real 404 answer (`wrangler.jsonc`).
- `/styleguide` shows every predefined style and component. It isn't linked from the site and search engines are told to skip it.

## Images and videos (Cloudinary)

- The original files are in `public/assets/` and are published with the site (as `/assets/...`).
- In the builds Cloudflare makes, each image gets a list of Cloudinary addresses in several sizes (free plan, cloud name `tslewu1b`), and the browser takes the smallest one that is still sharp. Videos take a smaller Cloudinary copy when their place on the page is much smaller than the file. Cloudinary fetches each file from the live site the first time, resizes it, and keeps the result. Nothing is uploaded by hand and no resized copies are in the project.
- To add or replace an image or video: put the file in `public/assets/` and push. That is all. A replaced file gets a new version tag by itself, so nobody sees the old one.
- **Fallback (Ceren, 2026-12-21):** if Cloudinary fails, or its monthly credits run out, or a browser can't show its format, the image or video loads the original file instead. The small script for this is in `src/root.tsx`.
- Small things that must be there at once (logos, the animated marks) are always the original files.
- Usage: console.cloudinary.com, or `cld admin usage` in Terminal. The free plan has 25 credits a month.
- On this Mac Cloudinary is off and every file is the original. To try it locally: `CLOUDINARY=1 npm run build`.
- Browsers may keep images, videos, code and styles for a year (`public/_headers`). That is safe because their addresses change whenever their content changes.

## Where to see whether a deploy worked

- **GitHub:** open the repository. A green check next to the latest commit means it is live. A red cross means it failed. Click it to see why.
- **Cloudflare:** dash.cloudflare.com, then Workers & Pages, then `cerenmurgan`, then Deployments. The newest row at the top is what is live. Build logs are under Settings, then Builds.

## If a deploy fails

- The live site stays on the last good version. Nothing breaks for visitors.
- Ask Claude Code: "the last deploy failed, please check". It can read the build log and fix the cause.
- To go back to an older version: in Cloudflare, open Deployments, pick the last good one and choose Rollback. Or ask Claude Code to revert the last commit and push.

## Run it on this Mac

- While working on the code: `npm run dev` gives a live preview that updates on every save (`http://localhost:5173`).
- Build and see the site as it will be live: `npm run build`, then `npm run serve`, then open `http://localhost:8791`. Restart `npm run serve` after every build.
- Check all pages (while it is being served): `node _resources/tools/check-pages.js` (must say "All pages clean").
- Use `npm run serve` for the page check, not `python3 -m http.server`. Python's server drops connections under load and the check then reports images as broken when they are fine.

## Setup facts

- Cloudflare Worker name: `cerenmurgan` (must match `name` in `wrangler.jsonc`).
- Build command: `npm run build`. Deploy command: `npx wrangler deploy`. Production branch: `main`.
- Domain: `cerenmurgan.com`, registered at Namecheap (2026-12-22), with its nameservers set to Cloudflare, where its DNS is managed (free plan). The Worker is connected to it and to `www` by `routes` in `wrangler.jsonc`; the deploy makes the DNS records. The address is `url` in `src/content/site.ts` (used for link previews, the sitemap, and as the place Cloudinary fetches the originals from). After the first deploy on the new address Cloudinary makes its sizes once more (about 3 credits).
- Technology: React + React Router on Vite + TypeScript (since 2026-12-21). Node 22 or newer (`.node-version`).
- Deploy by hand, if ever needed: `npm run deploy` (needs `npx wrangler login` once).

## Analytics

The site uses Cloudflare Web Analytics: free, no cookies, so no consent banner. It counts visits and where they come from. The numbers are in the Cloudflare dashboard: **Analytics & Logs**, then **Web Analytics**.

How it is set up (2026-12-22): in **Manage site** for `cerenmurgan.com` the choice is **Enable with JS Snippet installation**, and the token Cloudflare shows there is `analyticsToken` in `src/content/site.ts`. The token is public (it sits in every page), so it is safe in the repository. The script is in every built page; the live preview (`npm run dev`) leaves it out.

Cloudflare's automatic setup does not work here: the site is served by a Worker, and Cloudflare adds its script only in front of another server. Tried on the first day: the live pages carried no script.

To move to another address: add it under **Web Analytics** the same way and replace the token.

## Share images, icons and the text versions

- Share images (1200 x 600) and icons are files in `public/assets/share/` and `public/icons/`. They are drawn on the `/share` page and saved by `node _resources/tools/make-site-images.js` (on Ceren's Mac). Run it after adding a work or changing a card.
- `/llms.txt` and `/<work id>.md` are written by the build from the same content as the pages. Nothing to run.
