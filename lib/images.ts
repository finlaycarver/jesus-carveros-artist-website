/// <reference types="vite/client" />
import { ARTWORKS, FILMS } from '../constants';

// Built by scripts/build-thumbs.mjs during `npm run build`. Missing in plain
// dev runs, in which case every image simply uses its original file.
const manifestModules = import.meta.glob('./thumbs-manifest.json', { eager: true, import: 'default' }) as Record<string, Record<string, string>>;
const THUMBS: Record<string, string> = Object.values(manifestModules)[0] ?? {};

/** Small version of an image for grids; falls back to the original. */
const BLOB_BASE = 'https://q5uere11mbgam1g1.public.blob.vercel-storage.com/';
export const thumbFor = (url: string): string => {
  const name = url.startsWith(BLOB_BASE) ? THUMBS[url.slice(BLOB_BASE.length)] : undefined;
  return name ? `/thumbs/${name}.webp` : url;
};

// ---------------------------------------------------------------------------
// Preloading: one shared queue so images are fetched once, a few at a time,
// most likely clicks first.

const loaded = new Set<string>();
const waiting = new Map<string, Promise<void>>();
const queue: string[] = [];
let active = 0;
const MAX_ACTIVE = 6;

export const isLoaded = (url: string) => loaded.has(url);

function startNext() {
  while (active < MAX_ACTIVE && queue.length) {
    const url = queue.shift()!;
    if (loaded.has(url)) continue;
    active++;
    const img = new Image();
    img.decoding = 'async';
    const done = () => {
      loaded.add(url);
      active--;
      startNext();
    };
    img.onload = done;
    img.onerror = done; // a broken image must never hold up the queue
    img.src = url;
  }
}

/** Load these images (front of the queue); resolves when all have finished. */
export function preload(urls: string[], { priority = false } = {}): Promise<void> {
  const todo = urls.filter(u => u && !loaded.has(u));
  const promises = todo.map(url => {
    let p = waiting.get(url);
    if (!p) {
      p = new Promise<void>(resolve => {
        const check = () => (loaded.has(url) ? resolve() : setTimeout(check, 50));
        check();
      });
      waiting.set(url, p);
    }
    return p;
  });
  const fresh = todo.filter(u => !queue.includes(u));
  if (priority) queue.unshift(...fresh);
  else queue.push(...fresh);
  startNext();
  return Promise.all(promises).then(() => undefined);
}

const GALLERY_ORDER = [
  // Default page of each menu section first, then the rest.
  'i-really-love', 'mexican-wrestler-one', 'photographs', 'architecture-duneland',
  'but-i-love-you', 'adhd', 'be-present', 'me', 'punk-plates', 'trip', 'being-born',
  'mexican-wrestler-two', 'mexican-wrestler-three', 'architecture-larkrise', 'architecture-tide-view',
];

/** First screenful of thumbnails for every section: what the loader waits for. */
export function firstScreenThumbs(perGallery = 8): string[] {
  return GALLERY_ORDER.flatMap(key => (ARTWORKS[key] ?? []).slice(0, perGallery).map(a => thumbFor(a.imageUrl)));
}

/** Every remaining thumbnail plus video stills, for quiet background loading. */
export function allOtherImages(): string[] {
  const thumbs = GALLERY_ORDER.flatMap(key => (ARTWORKS[key] ?? []).map(a => thumbFor(a.imageUrl)));
  const filmStills = FILMS.map(f => (f.videoId ? `https://img.youtube.com/vi/${f.videoId}/maxresdefault.jpg` : f.poster ?? ''));
  const exhibitionStills = ['5HyT3YN89Fk', 'RGquKeAEB_s', 'dvpWPBF4nIA'].map(id => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`)
    .concat(['/thumbnails/subterranea-thumb.png', 'https://q5uere11mbgam1g1.public.blob.vercel-storage.com/thumbnails/jesus-loves-thumb.png']);
  return [...new Set([...thumbs, ...filmStills, ...exhibitionStills])];
}
