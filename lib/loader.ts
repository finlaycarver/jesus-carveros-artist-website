import { preload, firstScreenThumbs, allOtherImages } from './images';

const HERO = 'https://q5uere11mbgam1g1.public.blob.vercel-storage.com/home-page/1d3fb49a-02b5-4bc8-8046-85671f2a4a21%20%281%29.jpeg';
const MIN_SHOW_MS = 1600; // long enough to read as a deliberate loading screen
const MAX_SHOW_MS = 4500; // never hold visitors longer than this
const FADE_MS = 600;

const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

/**
 * Runs once when the app starts. On the home page (first visit this session)
 * the loading screen from index.html stays up while the hero image and the
 * first screen of every gallery load, then fades out. Everything else then
 * keeps loading quietly in the background, on every page.
 */
export async function startLoading() {
  const html = document.documentElement;
  const loader = document.getElementById('jc-loader');
  const showing = html.classList.contains('jc-loading') && loader;

  if (showing) {
    const started = performance.now();
    await Promise.race([
      Promise.all([preload([HERO], { priority: true }), preload(firstScreenThumbs())]),
      wait(MAX_SHOW_MS),
    ]);
    const shown = performance.now() - started;
    if (shown < MIN_SHOW_MS) await wait(MIN_SHOW_MS - shown);
    loader.classList.add('is-done');
    try { sessionStorage.setItem('jcLoaded', '1'); } catch {}
    setTimeout(() => {
      html.classList.remove('jc-loading');
      loader.remove();
    }, FADE_MS);
  } else {
    loader?.remove();
    // Let the page someone landed on load first.
    await wait(1200);
  }

  preload(firstScreenThumbs());
  preload(allOtherImages());
}
