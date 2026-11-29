import { readdir, mkdir, stat } from 'node:fs/promises';
import { dirname, join, parse, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'public/cards');
const destination = join(root, 'public/card-previews');
const variants = [{ width: 480, quality: 84 }, { width: 1200, quality: 88 }];
sharp.concurrency(2);
await mkdir(destination, { recursive: true });
const files = (await readdir(source)).filter(file => /\.(jpe?g|png|webp)$/i.test(file));
let written = 0;
async function preview(file) {
  const original = join(source, file);
  const originalStat = await stat(original);
  for (const { width, quality } of variants) {
    const output = join(destination, `${parse(file).name}-${width}.webp`);
    const outputStat = await stat(output).catch(() => null);
    if (outputStat && outputStat.mtimeMs >= originalStat.mtimeMs) continue;
    await sharp(original).rotate().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(output);
    written += 1;
  }
}
for (let index = 0; index < files.length; index += 2) {
  await Promise.all(files.slice(index, index + 2).map(preview));
}
console.log(`Card previews ready: ${files.length} scans, ${written} files generated.`);
