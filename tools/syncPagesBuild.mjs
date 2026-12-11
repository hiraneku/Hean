import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const buildDir = resolve('dist');
const pagesDir = resolve('docs');

await mkdir(pagesDir, { recursive: true });
for (const entry of await readdir(pagesDir)) {
  if (entry === '.nojekyll') continue;
  await rm(join(pagesDir, entry), { recursive: true, force: true });
}
for (const entry of await readdir(buildDir)) {
  await cp(join(buildDir, entry), join(pagesDir, entry), { recursive: true });
}

console.log('Synced dist/ to docs/ for GitHub Pages.');
