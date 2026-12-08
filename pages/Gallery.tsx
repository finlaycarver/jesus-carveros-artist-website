import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { ARTWORKS } from '../constants';
import ThumbGrid from '../components/ThumbGrid';
import { preload } from '../lib/images';
import Lightbox from '../components/Lightbox';

interface GalleryProps {
  type: string;
}

const Gallery: React.FC<GalleryProps> = ({ type }) => {
  const location = useLocation();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const isRootPortraits = location.pathname === '/portraits';
  
  const isRootWork = location.pathname === '/installations';
  

  let effectiveType = type;
  if (isRootPortraits) effectiveType = 'mexican-wrestler-one';
  if (isRootWork) effectiveType = 'i-really-love';
  
  const artworks = ARTWORKS[effectiveType] || [];

  const GALLERY_LABELS: Record<string, string> = {
    work: 'Installations',
    photographs: 'Photographs',
    portraits: 'Portraits',
    sculptures: 'Sculptures',
    'new-work': 'New Work',
  };
  useEffect(() => {
    const section = location.pathname.startsWith('/installations') ? 'Installations'
      : location.pathname.startsWith('/portraits') ? 'Portraits'
      : GALLERY_LABELS[type] ?? 'Works';
    document.title = `${section} — Jesus Carveros`;
  }, [type, location.pathname]);

  const nextImage = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % artworks.length : null));
  }, [artworks.length]);

  const prevImage = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + artworks.length) % artworks.length : null));
  }, [artworks.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowRight') nextImage();
      if (event.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, nextImage, prevImage]);

  const selectedArt = selectedIndex !== null ? artworks[selectedIndex] : null;

  // Full-size images load only when opened; fetch the ones either side too,
  // so stepping through the lightbox doesn't wait.
  useEffect(() => {
    if (selectedIndex === null || artworks.length < 2) return;
    const n = artworks.length;
    preload([artworks[(selectedIndex + 1) % n].imageUrl, artworks[(selectedIndex - 1 + n) % n].imageUrl], { priority: true });
  }, [selectedIndex, artworks]);


  return (
    <div id="cat_main">
      <div id="cat_left"></div>
      <div id="cat_right" className="flex-1">
        <h1 className="sr-only">Works</h1>
        {artworks.length > 0 ? (
          <ThumbGrid key={effectiveType} artworks={artworks} onExpand={setSelectedIndex} />
        ) : (
          <div className="flex flex-col items-start pt-4">
            <p className="text-[#bdbdbd] font-bold uppercase tracking-widest text-sm">
              Selected works will be added soon.
            </p>
          </div>
        )}
      </div>

      {selectedArt && (
        <Lightbox
          imageUrl={selectedArt.imageUrl}
          onClose={() => setSelectedIndex(null)}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </div>
  );
};

export default Gallery;