// Builds small thumbnail versions of every gallery image at build time.
//
// The galleries show images at 220px, but the source files in Vercel Blob are
// full-size photos (often several megapixels). This script downloads each one
// once, makes a ~480px WebP copy in public/thumbs/, and writes
// lib/thumbs-manifest.json mapping blob path -> thumbnail file name (no .webp).
//
// It never fails the build: any image it can't fetch keeps using the original.
// Finished thumbnails are cached in node_modules/.cache so later builds only
// process new images.

import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, copyFile, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SOURCES = ['constants.ts', 'pages/Exhibitions.tsx'];
const OUT_DIR = path.join(ROOT, 'public', 'thumbs');
const CACHE_DIR = path.join(ROOT, 'node_modules', '.cache', 'jc-thumbs');
const MANIFEST = path.join(ROOT, 'lib', 'thumbs-manifest.json');
const SIZE = 480; // shortest side, ~2x the 220px grid cell
const QUALITY = 72;
const CONCURRENCY = 8;
const TIMEOUT_MS = 30000;
const VERSION = 'v1'; // bump to regenerate every thumbnail
// For local testing only: rewrite the blob host to another base URL.
const URL_REWRITE = process.env.JC_THUMBS_URL_REWRITE;

const BLOB_BASE = 'https://q5uere11mbgam1g1.public.blob.vercel-storage.com/';
const URL_RE = /https:\/\/q5uere11mbgam1g1\.public\.blob\.vercel-storage\.com\/[^'"`\s]+?\.(?:webp|jpe?g|png)/gi;

const exists = p => access(p).then(() => true, () => false);

async function main() {
  const started = Date.now();
  const urls = new Set();
  for (const file of SOURCES) {
    const text = await readFile(path.join(ROOT, file), 'utf8');
    for (const m of text.match(URL_RE) ?? []) urls.add(m);
  }
  // The home page hero is shown large, so it keeps its original file.
  for (const u of urls) if (u.includes('/home-page/')) urls.delete(u);

  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(CACHE_DIR, { recursive: true });
  await mkdir(path.dirname(MANIFEST), { recursive: true });

  const manifest = {};
  const failed = [];
  let made = 0, cached = 0;
  const list = [...urls];
  let next = 0;

  async function worker() {
    while (next < list.length) {
      const url = list[next++];
      const name = createHash('sha1').update(VERSION + url).digest('hex').slice(0, 16) + '.webp';
      const cachePath = path.join(CACHE_DIR, name);
      const outPath = path.join(OUT_DIR, name);
      try {
        if (await exists(cachePath)) {
          cached++;
        } else {
          const src = URL_REWRITE ? url.replace(/^https:\/\/[^/]+/, URL_REWRITE) : url;
          const res = await fetch(src, { signal: AbortSignal.timeout(TIMEOUT_MS) });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const input = Buffer.from(await res.arrayBuffer());
          await sharp(input)
            .rotate() // respect camera orientation
            .resize({ width: SIZE, height: SIZE, fit: 'outside', withoutEnlargement: true })
            .webp({ quality: QUALITY })
            .toFile(cachePath);
          made++;
        }
        await copyFile(cachePath, outPath);
        manifest[url.replace(BLOB_BASE, '')] = name.slice(0, -5);
      } catch (err) {
        failed.push(`${url.split('.com/')[1]} (${err.message})`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 0) + '\n');

  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`[thumbs] ${Object.keys(manifest).length}/${list.length} thumbnails ready (${made} new, ${cached} cached) in ${secs}s`);
  if (failed.length) console.log(`[thumbs] ${failed.length} kept their original image:\n  ` + failed.join('\n  '));
}

main().catch(async err => {
  // Never block a deploy over thumbnails: fall back to original images.
  console.warn('[thumbs] skipped:', err.message);
  try {
    await mkdir(path.dirname(MANIFEST), { recursive: true });
    if (!(await exists(MANIFEST))) await writeFile(MANIFEST, '{}\n');
  } catch {}
});
