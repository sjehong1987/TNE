import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import WhyMHPage from './pages/WhyMH';
import MachineryPage from './pages/Machinery';
import BatteryTechPage from './pages/BatteryTech';
import ServicePage from './pages/Service';
import GalleryPage from './pages/Gallery';
import BookDemoPage from './pages/BookDemo';
import NotFoundPage from './pages/NotFound';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import ScrollToTop from './components/ScrollToTop';
import Seo from './components/Seo';

// Admin is only needed by staff, so it is loaded on demand and kept out of the public bundle.
const AdminPage = lazy(() => import('./pages/Admin'));

// Everything inside the router. Shared by the browser (BrowserRouter) and the build-time pre-renderer (StaticRouter).
export const AppShell: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <ScrollToTop />
      <Seo />
      <div className="min-h-screen bg-slate-50 selection:bg-mh-green selection:text-mh-dark">
        <Navigation scrolled={scrolled} />

        <main className="flex flex-col gap-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-story" element={<WhyMHPage />} />
            <Route path="/machinery" element={<MachineryPage />} />
            <Route path="/battery-tech" element={<BatteryTechPage />} />
            <Route path="/service" element={<ServicePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route
              path="/admin"
              element={
                <Suspense fallback={<div className="pt-40 pb-32 text-center text-slate-500">Loading…</div>}>
                  <AdminPage />
                </Suspense>
              }
            />
            <Route path="/book-demo" element={<BookDemoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <FloatingContact />
      </div>
    </>
  );
};

const App: React.FC = () => (
  <Router>
    <AppShell />
  </Router>
);

export default App;
