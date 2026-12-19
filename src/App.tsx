import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PageLayout } from './components/layout/PageLayout';
import { useScrollToTop } from './hooks/useScrollToTop';
import { PROGRAMS_DATA } from './data/programs';
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { MentorsPage } from './pages/MentorsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Thirai Pattarai — Acting & Performing Arts Academy',
  '/about': 'About Us — Thirai Pattarai',
  '/programs': 'Acting Programs — Thirai Pattarai',
  '/mentors': 'Mentors & Faculty — Thirai Pattarai',
  '/gallery': 'Gallery — Thirai Pattarai',
  '/contact': 'Contact — Thirai Pattarai',
  '/admissions': 'Admissions — Thirai Pattarai',
  '/404': 'Page Not Found — Thirai Pattarai',
};

function AppRoutes() {
  const location = useLocation();
  useScrollToTop();

  useEffect(() => {
    const pathname = location.pathname;
    if (pathname.startsWith('/programs/')) {
      const slug = pathname.replace('/programs/', '');
      const matched = PROGRAMS_DATA.find((p) => p.slug === slug);
      document.title = matched
        ? `${matched.title} — Thirai Pattarai`
        : 'Program Not Found — Thirai Pattarai';
      return;
    }
    document.title = ROUTE_TITLES[pathname] || 'Page Not Found — Thirai Pattarai';
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/programs/:slug" element={<ProgramDetailPage />} />
        <Route path="/mentors" element={<MentorsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PageLayout>
        <AppRoutes />
      </PageLayout>
    </BrowserRouter>
  );
}
