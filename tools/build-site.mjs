import { readdir, mkdir, copyFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'design');
const output = path.join(root, 'dist');
const extensions = new Set(['.html', '.css', '.js', '.webp', '.txt']);
let files = 0;
async function copyDirectory(from, to) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) throw new Error(`Unexpected symlink: ${entry.name}`);
    const input = path.join(from, entry.name);
    const destination = path.join(to, entry.name);
    if (entry.isDirectory()) { await copyDirectory(input, destination); continue; }
    if (!extensions.has(path.extname(entry.name)) || entry.name === 'brand-original.webp') continue;
    if (entry.name.endsWith('.js')) {
      const check = spawnSync(process.execPath, ['--check', input], { encoding: 'utf8' });
      if (check.status !== 0) throw new Error(check.stderr || `Syntax check failed: ${entry.name}`);
    }
    await copyFile(input, destination); files++;
  }
}
await copyDirectory(source, output);
const html = await readFile(path.join(output, 'index.html'), 'utf8');
if (/https?:\/\/(localhost|127\.0\.0\.1)/.test(html)) throw new Error('Local URL in published HTML');
if (!html.includes('noindex,nofollow')) throw new Error('Preview must remain noindex');
console.log(`Prepared ${files} website files in dist. JavaScript syntax checks passed.`);
