// Builds the folder that goes live: dist/ gets index.html and assets/, and nothing else.
// Only what is listed in PUBLISH is ever published, so notes, tools and private files can't leak.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const PUBLISH = ['index.html', 'assets'];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const name of PUBLISH) {
  cpSync(join(root, name), join(dist, name), {
    recursive: true,
    filter: (src) => basename(src) !== '.DS_Store',
  });
}

// Safety check: the private handover folder must never be in the published output.
if (existsSync(join(dist, '_resources'))) {
  console.error('Build stopped: _resources must never be published.');
  process.exit(1);
}
console.log('Built dist/: ' + PUBLISH.join(', '));
