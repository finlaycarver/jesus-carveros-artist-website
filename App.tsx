import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { NavigationLinks } from './components/NavigationLinks';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Bio from './pages/Bio';
import Exhibitions from './pages/Exhibitions';
import Writings from './pages/Writings';
import Architecture from './pages/Architecture';
import Recordings from './pages/Recordings';
import Films from "./pages/Films";
import Radio from "./pages/Radio";
import StructuralSubversion from "./pages/StructuralSubversion";

const WorkRedirect: React.FC = () => {
  const location = useLocation();
  return <Navigate to={location.pathname.replace(/^\/work/, '/installations')} replace />;
};

const ScrollToTop: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
};

const Header: React.FC = () => {
  const location = useLocation();
  if (location.pathname === '/') return null;

  return (
    <header id="menu">
      <div className="header-inner">
        <Link to="/" className="logo-minimal">
          Jesus Carveros
        </Link>
        <NavigationLinks vertical />
      </div>
    </header>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div id="wrap">
        <a href="#content" className="skip-link">Skip to content</a>
        <ScrollToTop />
        <Header />
        <main id="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/photographs" element={<Gallery type="photographs" />} />
            
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/architecture/duneland" element={<Architecture />} />
            <Route path="/architecture/larkrise" element={<Architecture />} />
            <Route path="/architecture/tide-view" element={<Architecture />} />
            <Route path="/architecture/chandlers-reach" element={<Architecture />} />
            <Route path="/architecture/starvecrow" element={<Architecture />} />
            
            <Route path="/installations" element={<Gallery type="work" />} />
            <Route path="/installations/but-i-love-you" element={<Gallery type="but-i-love-you" isSubCategory />} />
            <Route path="/installations/adhd" element={<Gallery type="adhd" isSubCategory />} />
            <Route path="/installations/be-present" element={<Gallery type="be-present" isSubCategory />} />
            <Route path="/installations/me" element={<Gallery type="me" isSubCategory />} />
            <Route path="/installations/punk-plates" element={<Gallery type="punk-plates" isSubCategory />} />
            <Route path="/installations/trip" element={<Gallery type="trip" isSubCategory />} />
            <Route path="/installations/i-really-love" element={<Gallery type="i-really-love" isSubCategory />} />
            <Route path="/installations/being-born" element={<Gallery type="being-born" isSubCategory />} />

            {/* Old "Work" links still work */}
            <Route path="/work" element={<Navigate to="/installations" replace />} />
            <Route path="/work/:slug" element={<WorkRedirect />} />

            <Route path="/portraits" element={<Gallery type="portraits" />} />
            <Route path="/portraits/mexican-wrestler-one" element={<Gallery type="mexican-wrestler-one" isSubCategory />} />
            <Route path="/portraits/mexican-wrestler-two" element={<Gallery type="mexican-wrestler-two" isSubCategory />} />
            <Route path="/portraits/mexican-wrestler-three" element={<Gallery type="mexican-wrestler-three" isSubCategory />} />
            
            <Route path="/exhibitions" element={<Exhibitions />} />
            <Route path="/exhibitions/common-ground" element={<Exhibitions />} />
            <Route path="/exhibitions/ordered-chaos" element={<Exhibitions />} />
            <Route path="/exhibitions/transformation" element={<Exhibitions />} />
            <Route path="/exhibitions/subterranea" element={<Exhibitions />} />
            <Route path="/exhibitions/jesus-loves" element={<Exhibitions />} />

            <Route path="/originals" element={<Gallery type="work" />} />
            <Route path="/sculptures" element={<Gallery type="sculptures" />} />
            <Route path="/new-work" element={<Gallery type="new-work" />} />
            <Route path="/writings" element={<Writings />} />
            <Route path="/recordings" element={<Recordings />} />
            <Route path="/films" element={<Films />} />
            <Route path="/films/:slug" element={<Films />} />
            <Route path="/radio" element={<Radio />} />
            <Route path="/biography" element={<Bio />} />
            <Route path="/biography/structural-subversion" element={<StructuralSubversion />} />
            <Route path="/biography/contact" element={<Contact />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<div style={{ padding: '40px' }}><h1 style={{ fontSize: '12px', marginBottom: '12px' }}>Page not found</h1><p style={{ fontSize: '12px' }}>The page you’re looking for does not exist.</p></div>} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;