// How the site is built.
//
// index.html is the page, src/ is the code and the styles, public/ is copied as it is (public/assets holds every image and video,
// served at assets/...). `npm run build` writes the site into dist/, and that folder is what goes live.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { defineConfig, type Plugin } from "vite";

const ASSETS = join(import.meta.dirname, "public", "assets");

/* The media list: every image and video with its width, height and a version, as "aix/name.jpg": [width, height, version].
   The page imports it as "virtual:media" and uses it to ask Cloudinary for the right size of each file (see src/media.ts).
   No resized copies are made here: Cloudinary makes them on the fly. The version changes when the file's content changes,
   so Cloudinary never serves an old picture under the same name.
   Width and height are read from each file's own header, so the build needs no image or video library. */
const SIZE: Record<string, (b: Buffer) => [number, number] | null> = {
  ".png": (b) => (b.toString("latin1", 12, 16) === "IHDR" ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null),
  ".jpg": (b) => {
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) return null;
      const m = b[i + 1];
      if (m === 0xff) { i++; continue; }                                             // padding
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];   // start of frame
      i += 2 + b.readUInt16BE(i + 2);
    }
    return null;
  },
  ".mp4": (b) => {                                                                  // the H.264 sample entry inside the stsd box
    const stsd = b.indexOf("stsd", 0, "latin1"), i = stsd < 0 ? -1 : b.indexOf("avc1", stsd, "latin1");
    return i < 0 || i - stsd > 64 ? null : [b.readUInt16BE(i + 28), b.readUInt16BE(i + 30)];
  },
};
SIZE[".jpeg"] = SIZE[".jpg"];

const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

function mediaList(): Plugin {
  const id = "virtual:media", resolved = "\0" + id;
  return {
    name: "media-list",
    resolveId: (source) => (source === id ? resolved : null),
    load(source) {
      if (source !== resolved) return null;
      const media: Record<string, [number, number, string]> = {};
      for (const file of walk(ASSETS).sort()) {
        const read = SIZE[extname(file).toLowerCase()];
        if (!read) continue;
        const buf = readFileSync(file), size = read(buf);
        if (size && size[0] && size[1]) media[relative(ASSETS, file).split("\\").join("/")] = [size[0], size[1], createHash("sha1").update(buf).digest("hex").slice(0, 8)];
      }
      return `export default ${JSON.stringify(media)};`;
    },
  };
}

/* _resources is private (notes, tools, the resume). It is never part of the site; this stops the build if it ever lands in dist/. */
function keepPrivate(): Plugin {
  return {
    name: "keep-private",
    closeBundle() {
      if (existsSync(join(import.meta.dirname, "dist", "_resources"))) throw new Error("Build stopped: _resources must never be published.");
    },
  };
}

/* The code measures the layout while it draws a page, so the styles must be in before it runs. The page has always had its script
   at the end of the body, where every browser waits for the stylesheets first. A module script in the head doesn't promise that
   (Safari's engine can run it before a stylesheet has arrived), so the build moves the script back to the end of the body as a plain script. */
function plainScript(): Plugin {
  return {
    name: "plain-script",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const tag = html.match(/[ \t]*<script type="module" crossorigin src="([^"]+)"><\/script>\n?/);
        if (!tag || !html.includes("</body>")) throw new Error("Build stopped: the page's script tag was not found in index.html.");
        return html.replace(tag[0], "").replace("</body>", `<script src="${tag[1]}"></script>\n</body>`);
      },
    },
  };
}

export default defineConfig({
  plugins: [mediaList(), plainScript(), keepPrivate()],
  appType: "mpa",                    // one page with # addresses; a missing file answers "not found" instead of the page
  build: {
    assetsDir: "app",                // the built code and styles go to dist/app, so dist/assets is only the images and videos
    cssMinify: false,                // the styles go out exactly as written
    modulePreload: { polyfill: false },
    cssCodeSplit: false,             // the styles stay a stylesheet of their own, linked in the head
    rolldownOptions: { output: { format: "iife" } },   // one plain script (see plainScript above)
  },
  preview: { port: 8791, strictPort: true },   // `npm run serve`: the built site, where the page check expects it
});
