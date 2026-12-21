// Runs after the build. Cloudflare serves 404.html for any address that isn't a page, so the "not found" page
// (built at /404) is copied there. The fallback page React Router writes for client-only apps is not needed: every page is built.
import { copyFileSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const out = join(import.meta.dirname, "..", "dist", "client");
copyFileSync(join(out, "404", "index.html"), join(out, "404.html"));
rmSync(join(out, "404"), { recursive: true });
for (const extra of ["__spa-fallback.html"]) if (existsSync(join(out, extra))) rmSync(join(out, extra));
if (existsSync(join(out, "_resources"))) throw new Error("Build stopped: _resources must never be published.");
console.log("after-build: 404.html written");
