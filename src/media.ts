// Media through Cloudinary.
import MEDIA from "virtual:media";
import { app } from "./dom";

type Entry = (typeof MEDIA)[string];                                   // [width, height, version]
type FitImage = HTMLImageElement & { _v?: Entry; _need?: number };   // an image fitMedia has given a srcset

/* Media through Cloudinary (Ceren, Dec 21: big images and videos must not be served to every device; sizes are made
   on the fly by Cloudinary, with srcsets, and no resized copies are kept in the project).
   The build (vite.config.ts) lists every image and video in MEDIA: "aix/name.jpg": [width, height, version].
   fitMedia() runs right after a page is drawn, before anything lazy starts loading.
   Images: each lazy image gets a srcset of Cloudinary addresses and the exact width of its slot as "sizes", so the browser
   takes the smallest file that is still sharp on this screen, and never a smaller one. If the slot grows later (a wider
   window), the width is raised and the browser takes a larger file. Format: AVIF at quality 90 with full colour detail.
   It kept flat colours best in the tests of Dec 21; lossy WebP moved them the most.
   Videos: a video whose slot needs clearly fewer pixels than the file has is played from a smaller Cloudinary copy
   (still H.264, yuv420p, BT.709, no audio, same frames).
   Cloudinary fetches each file from this site the first time it is asked for. There is no fallback to the original files
   if Cloudinary fails (Ceren, Dec 21: not necessary). Images that load at once (logos, first slides)
   always use the original, and so does a lazy image whose file also loads at once elsewhere on the page. Only on the live addresses in MEDIA_HOSTS: on this Mac every file is the original. */
const MEDIA_HOSTS = ["cerenmurgan.com", "www.cerenmurgan.com", "cerenmurgan.cerenmurgan-com.workers.dev"];
const mediaOn = location.protocol === "https:" && MEDIA_HOSTS.includes(location.hostname);
const MEDIA_STEPS = [320, 480, 640, 800, 1000, 1280, 1600, 1920];
const cld = (kind, p, v, w) => `https://res.cloudinary.com/tslewu1b/${kind}/fetch/${kind === "image" ? "f_avif,q_90:444" : "f_mp4,vc_h264,q_auto:best"}${w ? `,w_${w},c_limit` : ""}/${location.origin}/assets/${p}%3Fv=${v[2]}`;
const slotNeed = (el, v) => { const r = el.getBoundingClientRect(), w = Math.max(r.width, el.offsetWidth), h = Math.max(r.height, el.offsetHeight); return Math.ceil(Math.max(w, h * v[0] / v[1])); };   // object-fit:cover can need more than the slot's width
const mediaGrow = mediaOn && "ResizeObserver" in window ? new ResizeObserver(es => requestAnimationFrame(() => es.forEach(e => { const im = e.target as FitImage, n = slotNeed(im, im._v); if(n > im._need){ im._need = n; im.sizes = n + "px"; } }))) : null;
export function fitMedia(){
  if(!mediaOn) return;
  if(mediaGrow) mediaGrow.disconnect();
  const atOnce = new Set([...app.querySelectorAll('img:not([loading="lazy"])[src^="assets/"]')].map(i => i.getAttribute("src")));
  app.querySelectorAll<FitImage>('img[loading="lazy"][src^="assets/"]').forEach(im => {
    const p = im.getAttribute("src").slice(7), v = MEDIA[p]; if(!v || atOnce.has("assets/" + p)) return;   // already loading as the original elsewhere on the page
    const n = slotNeed(im, v); if(n < 1) return;
    im._v = v; im._need = n; im.sizes = n + "px";
    im.srcset = MEDIA_STEPS.filter(x => x <= v[0] * .8).map(x => `${cld("image", p, v, x)} ${x}w`).concat(`${cld("image", p, v, 0)} ${v[0]}w`).join(", ");
    if(mediaGrow) mediaGrow.observe(im);
  });
  app.querySelectorAll<HTMLVideoElement>('video[src^="assets/"]').forEach(vd => {
    const p = vd.getAttribute("src").slice(7), v = MEDIA[p]; if(!v) return;
    const n = slotNeed(vd, v) * devicePixelRatio, w = MEDIA_STEPS.find(x => x >= n);
    if(w && w <= v[0] * .67) vd.src = cld("video", p, v, w);
  });
}
