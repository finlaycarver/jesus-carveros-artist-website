import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION, ARTWORKS, SUBNAV } from '../constants';

const PATH_TO_ARTWORK_KEYS: Record<string, string[]> = {
  '/photographs': ['photographs'],
  '/work': ['i-really-love', 'but-i-love-you', 'adhd', 'be-present', 'me', 'punk-plates', 'trip', 'being-born'],
  '/portraits': ['mexican-wrestler-one', 'mexican-wrestler-two', 'mexican-wrestler-three'],
  '/architecture': ['architecture-duneland', 'architecture-larkrise', 'architecture-tide-view'],
  '/exhibitions': ['ordered-chaos'],
};

const preloaded = new Set<string>();

function preloadGallery(path: string) {
  const keys = PATH_TO_ARTWORK_KEYS[path];
  if (!keys) return;
  keys.forEach(key => {
    (ARTWORKS[key] ?? []).forEach(art => {
      if (preloaded.has(art.imageUrl)) return;
      preloaded.add(art.imageUrl);
      const img = new Image();
      img.src = art.imageUrl;
    });
  });
}

interface NavigationLinksProps {
  vertical?: boolean;
}

export const NavigationLinks: React.FC<NavigationLinksProps> = ({ vertical = false }) => {
  const location = useLocation();

  if (vertical) {
    return (
      <div className="nav-container nav-vertical">
        <ul className="nav-row">
          {NAVIGATION.map(item => {
            const isActive = location.pathname.startsWith(item.path);
            const sub = isActive ? SUBNAV[item.path] : undefined;
            return (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  aria-current={location.pathname === item.path ? 'page' : undefined}
                  onMouseEnter={() => preloadGallery(item.path)}
                >
                  {item.label}
                </Link>
                {sub && (sub.items.length > 0 || sub.note) && (
                  <div className="sub-nav">
                    {sub.items.length > 0 && (
                      <ul className="sub-nav-list">
                        {sub.items.map((subItem, index) => {
                          const subActive =
                            location.pathname === subItem.path ||
                            (location.pathname === item.path && index === 0);
                          return (
                            <li key={subItem.path}>
                              <Link
                                to={subItem.path}
                                className={subActive ? 'active' : ''}
                                aria-current={subActive ? 'page' : undefined}
                              >
                                {subItem.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                    {sub.note && (
                      <p className="sub-nav-note">
                        {sub.note.map((line, i) => (
                          <React.Fragment key={i}>
                            {i > 0 && <br />}
                            {line}
                          </React.Fragment>
                        ))}
                      </p>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  const row1 = NAVIGATION.filter(item => item.row === 1);
  const row2 = NAVIGATION.filter(item => item.row === 2);

  const renderRow = (items: typeof NAVIGATION) => (
    <ul className="nav-row justify-center">
      {items.map(item => (
        <li key={item.id}>
          <Link
            to={item.path}
            className={`nav-link ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
            onMouseEnter={() => preloadGallery(item.path)}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <React.Fragment>
      <div className="nav-container gap-y-3 nav-desktop">
        {renderRow(row1)}
        {renderRow(row2)}
      </div>
      <ul className="nav-row nav-mobile justify-center">
        {NAVIGATION.map(item => (
          <li key={item.id}>
            <Link
              to={item.path}
              className={`nav-link ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
              onMouseEnter={() => preloadGallery(item.path)}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </React.Fragment>
  );
};

export default NavigationLinks;
