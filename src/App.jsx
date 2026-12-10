import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SuccessModal from './components/SuccessModal';
import BackToTop from './components/BackToTop';
import AnnouncementBannerModal from './components/AnnouncementBannerModal';
import AnnouncementTickerBar from './components/AnnouncementTickerBar';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';

const SchoolFoundation = lazy(() => import('./pages/about/SchoolFoundation'));
const Management = lazy(() => import('./pages/about/Management'));
const SecretaryDesk = lazy(() => import('./pages/about/SecretaryDesk'));
const PrincipalDesk = lazy(() => import('./pages/about/PrincipalDesk'));
const FacilitiesPage = lazy(() => import('./pages/FacilitiesPage'));
const AcademicsPage = lazy(() => import('./pages/AcademicsPage'));
const CurricularActivitiesPage = lazy(() => import('./pages/CurricularActivitiesPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const NoticePage = lazy(() => import('./pages/NoticePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const Login = lazy(() => import('./pages/Login'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ContentManager = lazy(() => import('./pages/ContentManager'));

function AppShell({ modalOpen, setModalOpen, enquiryData, isBannerOpen, setIsBannerOpen, handleEnquirySuccess }) {
  const location = useLocation();
  const isAdminRoute = location.pathname === '/admin' || location.pathname.startsWith('/admin/');

  return (
    <>
      <SmoothScroll />
      {!isAdminRoute && <ScrollProgress />}
      <ScrollToTop />

      <div className={`heritage-app${isAdminRoute ? ' admin-app' : ''}`}>
        {!isAdminRoute && (
          <>
            <AnnouncementTickerBar onOpenBanner={() => setIsBannerOpen(true)} />
            <Navbar onOpenBanner={() => setIsBannerOpen(true)} />
          </>
        )}

        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <Routes>
            <Route path="/" element={<HomePage onEnquirySuccess={handleEnquirySuccess} />} />
            <Route path="/about/foundation" element={<SchoolFoundation />} />
            <Route path="/about/management" element={<Management />} />
            <Route path="/about/secretary-desk" element={<SecretaryDesk />} />
            <Route path="/about/principal-desk" element={<PrincipalDesk />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/activities" element={<CurricularActivitiesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/notice" element={<NoticePage />} />
            <Route path="/contact" element={<ContactPage onEnquirySuccess={handleEnquirySuccess} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Login />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/content" element={<ContentManager />} />
            <Route path="*" element={<HomePage onEnquirySuccess={handleEnquirySuccess} />} />
          </Routes>
        </Suspense>

        {!isAdminRoute && <Footer />}

        {!isAdminRoute && (
          <>
            <SuccessModal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              enquiryData={enquiryData}
            />
            <AnnouncementBannerModal
              isOpen={isBannerOpen}
              onClose={() => setIsBannerOpen(false)}
            />
            <BackToTop />
          </>
        )}
      </div>
    </>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryData, setEnquiryData] = useState(null);
  // Banner loads immediately on initial page load if on home page
  const [isBannerOpen, setIsBannerOpen] = useState(
    typeof window !== 'undefined' ? (window.location.pathname === '/' || window.location.pathname === '') : true
  );

  const handleEnquirySuccess = (data) => {
    setEnquiryData(data);
    setModalOpen(true);
  };

  return (
    <Router>
      <AppShell
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        enquiryData={enquiryData}
        isBannerOpen={isBannerOpen}
        setIsBannerOpen={setIsBannerOpen}
        handleEnquirySuccess={handleEnquirySuccess}
      />
    </Router>
  );
}
