// Runs after the build.
// 1. Cloudflare serves 404.html for any address that isn't a page, so the "not found" page (built at /404) is copied there.
//    The fallback page React Router writes for client-only apps is not needed: every page is built.
// 2. Writes sitemap.xml and robots.txt from the list of works.
import { copyFileSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "../src/content/site.ts";
import { works } from "../src/content/works.ts";

const out = join(import.meta.dirname, "..", "dist", "client");
copyFileSync(join(out, "404", "index.html"), join(out, "404.html"));
rmSync(join(out, "404"), { recursive: true });
if (existsSync(join(out, "__spa-fallback.html"))) rmSync(join(out, "__spa-fallback.html"));
if (existsSync(join(out, "_resources"))) throw new Error("Build stopped: _resources must never be published.");

const pages = ["", ...works.map((work) => "/" + work.id)];
writeFileSync(
  join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join("\n")}\n</urlset>\n`,
);
writeFileSync(
  join(out, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /styleguide\n\nSitemap: ${site.url}/sitemap.xml\n`,
);
console.log("after-build: 404.html, sitemap.xml and robots.txt written");
