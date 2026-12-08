import React, { useEffect, useState } from 'react';
import GalleryItem from './GalleryItem';
import { thumbFor, preload } from '../lib/images';
import type { Artwork } from '../types';

// Shows a gallery grid all at once instead of image by image: the grid stays
// invisible until every thumbnail has loaded (or MAX_WAIT_MS passes), then
// fades in as one. Thumbnails preloaded in the background appear instantly.
const MAX_WAIT_MS = 2500;

interface ThumbGridProps {
  artworks: (Artwork & { medium?: string; dimensions?: string })[];
  onExpand: (index: number) => void;
}

const ThumbGrid: React.FC<ThumbGridProps> = ({ artworks, onExpand }) => {
  const [ready, setReady] = useState(false);
  const key = artworks.map(a => a.id).join('|');

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    const show = () => { if (!cancelled) setReady(true); };
    const timer = setTimeout(show, MAX_WAIT_MS);
    preload(artworks.map(a => thumbFor(a.imageUrl)), { priority: true }).then(show);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [key]);

  return (
    <div id="ss_thumbs" className={`thumb-grid${ready ? ' is-ready' : ''}`} aria-busy={!ready}>
      {artworks.map((art, idx) => (
        <GalleryItem key={art.id} art={art} index={idx} onExpand={onExpand} />
      ))}
    </div>
  );
};

export default ThumbGrid;
