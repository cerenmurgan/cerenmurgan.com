// Builds the folder that goes live: dist/.
//
// 1. Copies index.html and assets/ into dist/. Only what is listed in PUBLISH is ever published,
//    so notes, tools and private files can't leak.
// 2. Writes a short list of the images and videos into dist/index.html as MEDIA:
//    "aix/name.jpg": [width, height, version]. The page uses it to ask Cloudinary for the right
//    size of each file (see "Media through Cloudinary" in index.html). No resized copies are made
//    here: Cloudinary makes them on the fly. The version changes when the file's content changes,
//    so Cloudinary never serves an old picture under the same name.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const PUBLISH = ['index.html', 'assets'];

// ---------- 1. copy ----------
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const name of PUBLISH) {
  cpSync(join(root, name), join(dist, name), { recursive: true, filter: (src) => basename(src) !== '.DS_Store' });
}
if (existsSync(join(dist, '_resources'))) {
  console.error('Build stopped: _resources must never be published.');
  process.exit(1);
}

// ---------- 2. the media list ----------
// Width and height are read from each file's own header, so the build needs no image or video library.
const SIZE = {
  '.png': (b) => (b.toString('latin1', 12, 16) === 'IHDR' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null),
  '.jpg': (b) => {
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) return null;
      const m = b[i + 1];
      if (m === 0xff) { i++; continue; }                                             // padding
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];   // start of frame
      i += 2 + b.readUInt16BE(i + 2);
    }
    return null;
  },
  '.mp4': (b) => {                                                                  // the H.264 sample entry inside the stsd box
    const stsd = b.indexOf('stsd', 0, 'latin1'), i = stsd < 0 ? -1 : b.indexOf('avc1', stsd, 'latin1');
    return i < 0 || i - stsd > 64 ? null : [b.readUInt16BE(i + 28), b.readUInt16BE(i + 30)];
  },
};
SIZE['.jpeg'] = SIZE['.jpg'];

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const media = {}; const unread = [];
for (const file of walk(join(root, 'assets')).sort()) {
  const read = SIZE[extname(file).toLowerCase()];
  if (!read) continue;
  const buf = readFileSync(file);
  const size = read(buf);
  const rel = relative(join(root, 'assets'), file).split('\\').join('/');
  if (!size || !size[0] || !size[1]) { unread.push(rel); continue; }
  media[rel] = [size[0], size[1], createHash('sha1').update(buf).digest('hex').slice(0, 8)];
}

const htmlFile = join(dist, 'index.html');
const html = readFileSync(htmlFile, 'utf8');
const at = html.indexOf('<script>');
if (at < 0) { console.error('Build stopped: no <script> found in index.html.'); process.exit(1); }
writeFileSync(htmlFile, html.slice(0, at) + '<script>window.MEDIA=' + JSON.stringify(media) + '</script>\n' + html.slice(at));

console.log(`Built dist/: ${PUBLISH.join(', ')}; media list: ${Object.keys(media).length} files`);
if (unread.length) console.log(`  Size not read (these stay as the original file): ${unread.join(', ')}`);
