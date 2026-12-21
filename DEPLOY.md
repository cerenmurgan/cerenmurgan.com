# Deploys

## How it works

1. A change is committed and pushed to the `main` branch on GitHub (`github.com/cerenmurgan/cerenmurgan.com`).
2. Cloudflare sees the push and builds the site: `npm run build` puts `index.html` and `assets/` into `dist/`.
3. Cloudflare publishes `dist/` (`npx wrangler deploy`). The site is updated in about a minute.

Nobody deploys by hand. Hosting is on Cloudflare's free plan and the site never sleeps.

Only `index.html` and `assets/` are published. `_resources/` is never in git and never published.

## Where to see whether a deploy worked

- **GitHub:** open the repository. A green check next to the latest commit means it is live. A red cross means it failed. Click it to see why.
- **Cloudflare:** dash.cloudflare.com, then Workers & Pages, then `cerenmurgan`, then Deployments. The newest row at the top is what is live. Build logs are under Settings, then Builds.

## If a deploy fails

- The live site stays on the last good version. Nothing breaks for visitors.
- Ask Claude Code: "the last deploy failed, please check". It can read the build log and fix the cause.
- To go back to an older version: in Cloudflare, open Deployments, pick the last good one and choose Rollback. Or ask Claude Code to revert the last commit and push.

## Run it on this Mac

- See the site locally: `python3 -m http.server 8791`, then open `http://localhost:8791`.
- Check all pages: `node _resources/tools/check-pages.js http://localhost:8791/index.html` (must say "All pages clean").
- Build without publishing: `npm run build`.

## Setup facts

- Cloudflare Worker name: `cerenmurgan` (must match `name` in `wrangler.jsonc`).
- Build command: `npm run build`. Deploy command: `npx wrangler deploy`. Production branch: `main`.
- Domain: `cerenmurgan.com`, registered and managed in the same Cloudflare account.
