import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { VideoEmbed } from '../components/VideoEmbed';
import { FILMS } from '../constants';

const Films: React.FC = () => {
  const location = useLocation();
  const slug = location.pathname.split('/')[2];
  const film = FILMS.find(f => f.slug === slug) ?? FILMS[0];

  useEffect(() => {
    document.title = `${film.title.replace(/"/g, '')} — Films — Jesus Carveros`;
  }, [film]);

  return (
    <div id="cat_main">
      <div id="cat_left"></div>
      <div id="cat_right">
        <h1 className="sr-only">Films</h1>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '20px',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ width: '100%', maxWidth: '800px' }}>
            <h2 className="text-[13px] font-semibold uppercase tracking-widest text-black mb-6">
              {film.title}
            </h2>
            <VideoEmbed
              key={film.slug}
              videoId={film.videoId}
              blobVideo={film.blobVideo}
              poster={film.poster}
              title={film.title.replace(/"/g, '')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Films;
