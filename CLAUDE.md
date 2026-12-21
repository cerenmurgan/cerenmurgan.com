# cerenmurgan.com

Ceren Murgan's portfolio site. She directs, Claude builds.

## Before any change

Read `_resources/README.md` first, then `_resources/ABOUT-CEREN.md`, `_resources/RULES.md` and `_resources/SITE-GUIDE.md` before any change. Run `_resources/tools/check-pages.js` before every commit.

To run the check: `npm run build`, then `npm run serve` (serves `dist/` at `http://localhost:8791`), then `node _resources/tools/check-pages.js`. Don't use `python3 -m http.server` for it: it drops connections under load and the check reports false broken images.

## `_resources/` is private

- Never delete it, never reorganise it, never commit it, never push it. It holds her resume (phone number, residency status).
- It is in `.gitignore`, and `.githooks/pre-commit` blocks any commit that includes it. In a fresh clone, turn the hook on with `git config core.hooksPath .githooks`.
- It exists only on Ceren's Mac. A fresh clone will not have it.

## Keeping the notes current

When Ceren gives a new standing rule or a new fact about herself or her work, add it in the same session to the matching file in `_resources/` (`RULES.md`, `ABOUT-CEREN.md`, `CONTENT.md`, `PROJECTS.md`), and add standing rules here too.

## Standing rules (short list; the full list is `_resources/RULES.md`)

- Do exactly the change she asked for. No extra changes, no taste decisions on her behalf.
- Check visual changes yourself at 1280 px and 390 px before saying it's done.
- Write to her in plain, short sentences. Say what changed, not how.
- The site is a Vite + TypeScript project: page markup in `index.html`, code and content in `src/`, styles in `src/styles/` (import order in `src/main.ts` matters), images and videos in `public/assets/` (served as `assets/...`). Map: `_resources/SITE-GUIDE.md`.
- Hosting must stay free. Every push to `main` deploys the site (see `DEPLOY.md`).
- Media sizes are made on the fly, with Cloudinary (Ceren, 2026-12-21). Don't generate many versions of images or videos beforehand, in the build or in the repository. How it works: the comment at the top of `src/media.ts`, and `DEPLOY.md`. No fallback code for Cloudinary (Ceren, 2026-12-21: not necessary).
