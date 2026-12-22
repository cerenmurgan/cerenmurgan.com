// Runs after the build.
// 1. Cloudflare serves 404.html for any address that isn't a page, so the "not found" page (built at /404) is copied there.
//    The fallback page React Router writes for client-only apps is not needed: every page is built.
// 2. Writes sitemap.xml and robots.txt from the list of works.
import { copyFileSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "../src/content/site.ts";
import { works } from "../src/content/works.ts";

const out = join(import.meta.dirname, "..", "dist", "client");
copyFileSync(join(out, "404", "index.html"), join(out, "404.html"));
rmSync(join(out, "404"), { recursive: true });
if (existsSync(join(out, "__spa-fallback.html"))) rmSync(join(out, "__spa-fallback.html"));
// the text files (llms.txt, <work>.md) are plain files; the ".data" copies the build writes beside them are not needed
for (const file of readdirSync(out)) if (file.endsWith(".data") && !file.startsWith("_")) rmSync(join(out, file));
if (existsSync(join(out, "_resources"))) throw new Error("Build stopped: _resources must never be published.");

const pages = ["", ...works.map((work) => "/" + work.id)];
writeFileSync(
  join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join("\n")}\n</urlset>\n`,
);
// Everyone may read the site, AI crawlers included, for every purpose (Ceren, Dec 21): search, answers and training.
// The Content-Signal line says so in the form AI crawlers read. The style guide and the share page are working pages.
writeFileSync(
  join(out, "robots.txt"),
  `# Everyone is welcome to read this site, AI crawlers included: for search, for answering questions and for training.
# The site as plain text: ${site.url}/llms.txt

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /styleguide
Disallow: /share

Sitemap: ${site.url}/sitemap.xml
`,
);
console.log("after-build: 404.html, sitemap.xml and robots.txt written");
