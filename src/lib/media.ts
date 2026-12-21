// Media: sizes for every image and video, and their Cloudinary addresses.
//
// Big images and videos must not be served to every device (Ceren, Dec 21). Sizes are made on the fly by Cloudinary
// and offered to the browser as a srcset; no resized copies are kept in the project.
// - Images: AVIF at quality 90 with full colour detail. It kept flat colours best in the tests of Dec 21.
// - Videos: still H.264, yuv420p, BT.709, no audio, same frames; only smaller.
// - Cloudinary fetches each original from the live site the first time it is asked for.
// - If Cloudinary fails (down, out of credits, a browser without AVIF), the page falls back to the original file
//   (Ceren, Dec 21: "there is no need to risk it"). The fallback is the small script in src/root.tsx.
// - Off on this Mac: every file is the original (see vite.config.ts).
import MEDIA from "virtual:media";
import { site } from "~/content/site";
import { breakpoints, container, pageMargin } from "./breakpoints";

const CLOUD = "tslewu1b";
const STEPS = [320, 480, 640, 800, 1000, 1280, 1600, 1920];
const RESIZABLE = /\.(jpe?g|png|webp)$/i;

export const cloudinaryOn = __CLOUDINARY__;

export interface MediaInfo {
  width: number;
  height: number;
  version: string;
}

/** Width, height and version of a file under /assets, or undefined if the build doesn't know it. */
export function mediaInfo(src: string): MediaInfo | undefined {
  const entry = MEDIA[src.replace(/^\/assets\//, "")];
  return entry && { width: entry[0], height: entry[1], version: entry[2] };
}

/** The address of a file under /assets with its version added (?v=...). The address changes whenever the file's content does,
    so browsers can keep every file for a year (public/_headers) and still never show an old one. */
export function assetUrl(src: string): string {
  const info = mediaInfo(src);
  return info ? `${src}?v=${info.version}` : src;
}

function cloudinary(kind: "image" | "video", src: string, version: string, width?: number) {
  const format = kind === "image" ? "f_avif,q_90:444" : "f_mp4,vc_h264,q_auto:best";
  return `https://res.cloudinary.com/${CLOUD}/${kind}/fetch/${format}${width ? `,w_${width},c_limit` : ""}/${site.url}${src}%3Fv=${version}`;
}

/** The srcset for an image: Cloudinary sizes up to the file's own width. Undefined when Cloudinary is off or can't resize the file. */
export function imageSrcSet(src: string): string | undefined {
  const info = mediaInfo(src);
  if (!cloudinaryOn || !info || !RESIZABLE.test(src)) return undefined;
  return [
    ...STEPS.filter((w) => w <= info.width * 0.8).map((w) => `${cloudinary("image", src, info.version, w)} ${w}w`),
    `${cloudinary("image", src, info.version)} ${info.width}w`,
  ].join(", ");
}

/** A smaller Cloudinary copy of a video for a slot `needed` device pixels wide, or undefined when the original is the right file. */
export function videoSource(src: string, needed: number): string | undefined {
  const info = mediaInfo(src);
  if (!cloudinaryOn || !info) return undefined;
  const width = STEPS.find((w) => w >= needed);
  return width && width <= info.width * 0.67 ? cloudinary("video", src, info.version, width) : undefined;
}

type Share = number | { base: number; sm?: number; md?: number };

/** The `sizes` of an image that takes a share of the column: 1 = the whole column, 1/3 = a third.
    Pass { base, sm, md } when the share changes with the screen. Gaps are ignored; a slightly larger file is fine. */
export function sizes(share: Share = 1): string {
  const s = typeof share === "number" ? { base: share } : share;
  const sm = s.sm ?? s.base,
    md = s.md ?? sm;
  const of = (margin: number, f: number) => `calc((100vw - ${2 * margin}px) * ${+f.toFixed(4)})`;
  return [
    `(min-width: ${breakpoints.lg}px) ${Math.round(container * md)}px`,
    `(min-width: ${breakpoints.md}px) ${of(pageMargin.md, md)}`,
    `(min-width: ${breakpoints.sm}px) ${of(pageMargin.sm, sm)}`,
    of(pageMargin.base, s.base),
  ].join(", ");
}
