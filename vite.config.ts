// How the site is built.
//
// src/ is the code, the styles and the content. public/ is copied as it is (public/assets holds every image and video,
// served at /assets/...). `npm run build` renders every page to HTML and writes the site into dist/client:
// that folder is what goes live. React Router's own settings are in react-router.config.ts.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig, type Plugin } from "vite";

const ROOT = import.meta.dirname;
const ASSETS = join(ROOT, "public", "assets");

/* The media list: every image and video with its width, height and a version, as "aix/name.jpg": [width, height, version].
   The code imports it as "virtual:media" (see src/lib/media.ts). It gives every image its width and height, so the page
   never jumps while images load, and it lets Cloudinary be asked for the right size of each file.
   No resized copies are made here: Cloudinary makes them on the fly. The version changes when the file's content changes,
   so Cloudinary never serves an old picture under the same name.
   Width and height are read from each file's own header, so the build needs no image or video library. */
type Size = [number, number] | null;
const SIZE: Record<string, (b: Buffer) => Size> = {
  ".png": (b) => (b.toString("latin1", 12, 16) === "IHDR" ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null),
  ".jpg": (b) => {
    for (let i = 2; i + 9 < b.length;) {
      if (b[i] !== 0xff) return null;
      const m = b[i + 1];
      if (m === 0xff) {
        i++;
        continue;
      } // padding
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
        return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; // start of frame
      i += 2 + b.readUInt16BE(i + 2);
    }
    return null;
  },
  ".gif": (b) => [b.readUInt16LE(6), b.readUInt16LE(8)],
  ".webp": (b) => {
    const kind = b.toString("latin1", 12, 16);
    if (kind === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") {
      const n = b.readUInt32LE(21);
      return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)];
    }
    return null;
  },
  ".svg": (b) => {
    const tag = b.toString("utf8", 0, 2000).match(/<svg[^>]*>/)?.[0] ?? "";
    const box = tag.match(/viewBox="[\d.\s-]*?([\d.]+)[\s,]+([\d.]+)"/);
    const w = tag.match(/\swidth="([\d.]+)(px)?"/),
      h = tag.match(/\sheight="([\d.]+)(px)?"/);
    return w && h ? [Number(w[1]), Number(h[1])] : box ? [Number(box[1]), Number(box[2])] : null;
  },
  ".mp4": (b) => {
    // the H.264 sample entry inside the stsd box
    const stsd = b.indexOf("stsd", 0, "latin1"),
      i = stsd < 0 ? -1 : b.indexOf("avc1", stsd, "latin1");
    return i < 0 || i - stsd > 64 ? null : [b.readUInt16BE(i + 28), b.readUInt16BE(i + 30)];
  },
};
SIZE[".jpeg"] = SIZE[".jpg"];

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

function mediaList(): Plugin {
  const id = "virtual:media",
    resolved = "\0" + id;
  return {
    name: "media-list",
    resolveId: (source) => (source === id ? resolved : null),
    load(source) {
      if (source !== resolved) return null;
      const media: Record<string, [number, number, string]> = {};
      for (const file of walk(ASSETS).sort()) {
        const read = SIZE[extname(file).toLowerCase()];
        if (!read) continue;
        const buf = readFileSync(file),
          size = read(buf);
        if (size && size[0] && size[1])
          media[relative(ASSETS, file).split("\\").join("/")] = [
            size[0],
            size[1],
            createHash("sha1").update(buf).digest("hex").slice(0, 8),
          ];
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
      for (const dir of ["dist/_resources", "dist/client/_resources"])
        if (existsSync(join(ROOT, dir))) throw new Error("Build stopped: _resources must never be published.");
    },
  };
}

/* Cloudinary is on in the builds Cloudflare makes for the live site (it sets WORKERS_CI), and off on this Mac, where every
   image and video is the original file. To try it locally: CLOUDINARY=1 npm run build. See src/lib/media.ts. */
const cloudinary = process.env.CLOUDINARY ? process.env.CLOUDINARY === "1" : process.env.WORKERS_CI === "1";

export default defineConfig({
  plugins: [reactRouter(), mediaList(), keepPrivate()],
  define: { __CLOUDINARY__: JSON.stringify(cloudinary) },
  resolve: { alias: { "~": join(ROOT, "src") } },
  build: { assetsDir: "app" }, // the built code and styles go to /app, so /assets is only the images and videos
});
