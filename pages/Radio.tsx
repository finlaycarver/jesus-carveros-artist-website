import React, { useEffect } from 'react';
import { RADIO } from '../constants';

const Radio: React.FC = () => {
  useEffect(() => {
    document.title = 'Radio — Jesus Carveros';
  }, []);

  return (
    <div id="cat_main">
      <div id="cat_left"></div>
      <div id="cat_right" className="flex-1">
        <h1 className="sr-only">Radio</h1>
        <div
          style={{
            width: '100%',
            paddingTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '40px',
          }}
        >
          {RADIO.map((show) => (
            <div key={show.id} style={{ width: '100%', maxWidth: '680px' }}>
              <h2 className="text-[13px] font-semibold uppercase tracking-widest text-black">
                {show.title}
              </h2>
              <p className="text-[12px] tracking-[0.1em] text-black/50 mt-1 mb-5">{show.meta}</p>
              <iframe
                title={`${show.title} — ${show.meta}`}
                src={`https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=${encodeURIComponent(show.mixcloudPath)}`}
                width="100%"
                height="120"
                loading="lazy"
                allow="autoplay; encrypted-media"
                style={{ border: 'none', display: 'block' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Radio;
