# cerenmurgan.com

Ceren Murgan's portfolio site. She directs, Claude builds.

## Before any change

Read `_resources/README.md` first, then `_resources/ABOUT-CEREN.md`, `_resources/RULES.md` and `_resources/SITE-GUIDE.md` before any change. Before every commit run the three checks in `_resources/tools/`: `check-pages.js` (errors, broken images), `check-consistency.js` (the same kind of element looks the same on every page) and `check-nav.js` (the nav pill in every section).

To run the checks: `npm run build`, then `npm run serve` (the built site at `http://localhost:8791`, served the way Cloudflare serves it), then `node _resources/tools/check-pages.js`, and the other two the same way. Restart `npm run serve` after every build. Don't use `python3 -m http.server` for it: it drops connections under load and the check reports false broken images.

While working: `npm run dev` (live preview that updates on save). `npm run typecheck` checks the types.

## `_resources/` is private

- Never delete it, never reorganise it, never commit it, never push it. It holds her resume (phone number, residency status).
- It is in `.gitignore`, and `.githooks/pre-commit` blocks any commit that includes it. In a fresh clone, turn the hook on with `git config core.hooksPath .githooks`.
- It exists only on Ceren's Mac. A fresh clone will not have it.

## Keeping the notes current

When Ceren gives a new standing rule or a new fact about herself or her work, add it in the same session to the matching file in `_resources/` (`RULES.md`, `ABOUT-CEREN.md`, `CONTENT.md`, `PROJECTS.md`), and add standing rules here too.

## How the site is built (map: `_resources/SITE-GUIDE.md`)

- React + React Router on Vite + TypeScript (strict). Every page is rendered to static HTML at build time; there is no server.
- `src/styles/`: the design system. `tokens.css` holds every predefined value (colors, the 4px space scale, type sizes, radii, shadows). `layout.css`, `typography.css` and `utilities.css` hold the classes that apply them.
- `src/components/`: one component per repeating element. `site/` (nav, footer), `work/` (work card, story page), `figures/` (one per figure kind), `media/` (Image, Video).
- `src/content/`: the works list, the site facts, the content types. `src/works/<id>/`: one folder per work, with its story (text and figures), its route, and the pieces made only for it.
- `src/routes/`: Home, the style guide (`/styleguide`), not found. `src/routes.ts` lists the pages.
- `public/assets/`: every image and video, served at `/assets/...`.

## Standing rules (short list; the full list is `_resources/RULES.md`)

- Do exactly the change she asked for. No extra changes, no taste decisions on her behalf.
- Check visual changes yourself before saying it's done: at 1280 px and 375 px always (375 is the phone width: Ceren, 2026-12-22), and at 640, 768 and 1024 px when the layout is touched.
- Write to her in plain, short sentences. Say what changed, not how.
- **Use the system (Ceren, 2026-12-21).** No raw sizes, colors or radii in components: use the tokens and the classes. Only the three breakpoints (640, 768, 1024): the column is 960 px at most, so nothing changes above 1024 (Ceren, 2026-12-21). If a value isn't on a scale, pick the nearest step or ask her; say what a new value is based on. The measured geometry inside illustrations (mark animations, mockups, walls) is the one exception.
- **No inconsistencies (Ceren, 2026-12-21).** The same kind of element looks and behaves the same everywhere: same width, same wrapping, same size in every state. Check every state of what you touch (every section, every page, both directions), not one example. A value that isn't a round, explainable number needs a reason she would accept.
- **Create systems, don't just apply changes (Ceren, 2026-12-21).** When she asks for a change to one place, build the option into the component as a prop (her examples: `isPushed` for a top margin, `hasDarkLabels` on a row, `hasDarkLabel` on a cell) and set it from the content, so the same change is one word anywhere else. No one-off styles for one work. "Thoughtful, reproducible, consistent."
- **A repeating element is a component.** Before writing markup, look for the component; if something repeats and has none, make one.
- **Semantic, minimal HTML (Ceren, 2026-12-21).** The right element for the job; no wrapper that exists only for styling when the element itself can carry the style.
- When a token, a class or a component is added or changed, the style guide page (`src/routes/styleguide.tsx`) shows it.
- Ozan's mentions are a link to `https://ozanilbey.com` with `title="Ozan Ilbey Yilmaz"`; the visible text is "Ozan" (Ceren, 2026-12-21). `src/content/people.ts` and the `Prose` component do this for any text in a story.
- Links are the dark ink color and semibold, with no decoration; they turn pink, `hsl(310, 100%, 65%)`, on hover (Ceren, 2026-12-21). A link that opens in a new tab carries an upright arrow as tall as the text's x-height, in the text's color; the `.link` class adds it by itself (Ceren, 2026-12-21). The nav pill has no bounce when its width changes (Ceren, 2026-12-21).
- No dark mode (Ceren, 2026-12-25). The site has one look, the light one, and tells browsers not to darken it by themselves (`color-scheme: only light` in `tokens.css` and in the page head).
- Nothing sits straight on the page grey (Ceren, 2026-12-21). Every piece has a ground of its own: a card, or its own background. A tall figure is fine. `check-consistency.js` checks this.
- **Groups (Ceren, 2026-12-21).** Pieces that belong together are one group: one box that wraps into its rows. On phones a group of three or more is one row to swipe, with the next piece cut at the edge; a pair stays side by side; a piece read as one image stays whole. Set groups from the content (`groups` on `boxes` and `grid`). Never split one group into separate rows, or join two.
- **Gaps follow the device (Ceren, 2026-12-21).** One unit, 8px on phones and 12px from 768px; a gap between pieces is the unit once (`--gap-1x`, sets) or twice (`--gap-2x`, rows and columns). Never wider than the page margin on phones.
- **Share images (Ceren, 2026-12-21).** Every page has one, drawn at 1200 x 600 and saved at twice that. Home: Ceren's own image file (`public/assets/share/home.png`), used as it is; the tool does not make it. A work: its Home card, the white logo centred on the card's color. They and the icons are drawn on the `/share` page and saved by `node _resources/tools/make-site-images.js`. When a work is added, or a card's color or logo changes: build, serve, run that tool, build again. A page with no image of its own uses Home's.
- **The site as plain text (Ceren, 2026-12-21).** `/llms.txt` and `/<work id>.md` are written at build time from the same content as the pages (`src/lib/text.ts`). Whenever content changes, open the built text files and read them: a new kind of content may need a line in `text.ts`. AI crawlers are welcome for every purpose (`robots.txt`).
- Type steps down with the screen (Ceren, 2026-12-22): the page title, lede, chapter headline and reading text each go down one step of the size scale per breakpoint; the table is in `tokens.css`. The footer's words and button are centred on every screen.
- A work's page title is about the company, not about what Ceren did, and it hints at her work or puts a picture in the reader's mind; short, not a description (Ceren, 2026-12-22). Example: "Always alert, all in one."
- Results at the end of a work only where real numbers exist, two to four of them; never forced (Ceren, 2026-12-21). No "Next time" block.
- Brand cards keep their colors and the section tags stay faint, even where contrast is low (Ceren, 2026-12-21). Captions and other small grey text must pass the contrast line.
- Don't commit after every small change (Ceren, 2026-12-21: "You can commit later"). Make the change, look at it, tell her at once. Commit several changes together, and run the three checks then, not while she waits.
- Don't ask whether to put the site live (Ceren, 2026-12-21: "We will push when we are ready"). Work stays on its branch until she says to push.
- Hosting must stay free. Every push to `main` deploys the site (see `DEPLOY.md`).
- Media sizes are made on the fly, with Cloudinary (Ceren, 2026-12-21). Don't generate many versions of images or videos beforehand, in the build or in the repository. If Cloudinary fails, the page falls back to the original files (Ceren, 2026-12-21: "there is no need to risk it"). How it works: `src/lib/media.ts`, and `DEPLOY.md`.
