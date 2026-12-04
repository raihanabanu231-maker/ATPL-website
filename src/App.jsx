import React, { useState, useEffect, lazy, Suspense } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/overlays/ToastContainer';
import { ErrorBoundary } from './components/layout/ErrorBoundary';
import { HomeView } from './pages/HomeView';
import { DynamicMovingBackground } from './components/shared/DynamicMovingBackground';
import { GenjutsuCursorAura } from './components/ui/genjutsu-cursor-aura';
import { CookieConsent } from './components/overlays/CookieConsent';
import { GlobalScrollProgress } from './components/ui/global-scroll-progress';
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider';
import { ROUTE_LOADERS } from './utils/routePreload';
import { Toaster } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

// Code-split interactive modals to keep initial bundle lean
const LeadModal = lazy(() => import('./components/overlays/LeadModal').then(m => ({ default: m.LeadModal })));
const SearchModal = lazy(() => import('./components/overlays/SearchModal').then(m => ({ default: m.SearchModal })));

// Code-split non-home views with shared preloader map for instant hover prefetching
const SoftwareView = lazy(() => ROUTE_LOADERS.software().then(m => ({ default: m.SoftwareView })));
const HardwareView = lazy(() => ROUTE_LOADERS.hardware().then(m => ({ default: m.HardwareView })));
const SolutionsView = lazy(() => ROUTE_LOADERS.solutions().then(m => ({ default: m.SolutionsView })));
const PartnersView = lazy(() => ROUTE_LOADERS.partners().then(m => ({ default: m.PartnersView })));
const DigitalTwinDemosView = lazy(() => ROUTE_LOADERS.demos().then(m => ({ default: m.DigitalTwinDemosView })));
const ServicesView = lazy(() => ROUTE_LOADERS.services().then(m => ({ default: m.ServicesView })));
const CustomersView = lazy(() => ROUTE_LOADERS.customers().then(m => ({ default: m.CustomersView })));
const AboutView = lazy(() => ROUTE_LOADERS.about().then(m => ({ default: m.AboutView })));
const ContactView = lazy(() => ROUTE_LOADERS.contact().then(m => ({ default: m.ContactView })));
const PrivacyView = lazy(() => ROUTE_LOADERS.privacy().then(m => ({ default: m.PrivacyView })));
const TermsView = lazy(() => ROUTE_LOADERS.terms().then(m => ({ default: m.TermsView })));
const Factory3DView = lazy(() => ROUTE_LOADERS['factory-3d']().then(m => ({ default: m.Factory3DView })));
const InsightsListingView = lazy(() => ROUTE_LOADERS.insights().then(m => ({ default: m.InsightsListingView })));
const InsightDetailView = lazy(() => ROUTE_LOADERS['insight-detail']().then(m => ({ default: m.InsightDetailView })));
const WhyAtplView = lazy(() => ROUTE_LOADERS['why-atpl']().then(m => ({ default: m.WhyAtplView })));
const AdminLogin = lazy(() => ROUTE_LOADERS.login().then(m => ({ default: m.AdminLogin })));
const AdminLayout = lazy(() => ROUTE_LOADERS.admin().then(m => ({ default: m.AdminLayout })));

const ViewLoadingFallback = () => (
  <div
    role="status"
    aria-label="Loading page content"
    style={{
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '3.5rem clamp(1rem, 2.5vw, 2.5rem) 5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      minHeight: '58vh'
    }}
  >
    <style>{`
      @keyframes atplSkeletonPulse {
        0%, 100% { opacity: 0.6; }
        50% { opacity: 1; }
      }
      .atpl-skel-bar {
        background: linear-gradient(90deg, #e2e8f0 0%, #f1f5f9 50%, #e2e8f0 100%);
        border-radius: 10px;
        animation: atplSkeletonPulse 1.4s ease-in-out infinite;
      }
    `}</style>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
      <div className="atpl-skel-bar" style={{ width: '180px', height: '26px', borderRadius: '999px' }} />
      <div className="atpl-skel-bar" style={{ width: 'min(560px, 90%)', height: '44px' }} />
      <div className="atpl-skel-bar" style={{ width: 'min(420px, 80%)', height: '20px' }} />
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem' }}>
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '18px',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          <div className="atpl-skel-bar" style={{ width: '100%', height: '160px', borderRadius: '12px' }} />
          <div className="atpl-skel-bar" style={{ width: '70%', height: '22px' }} />
          <div className="atpl-skel-bar" style={{ width: '100%', height: '14px' }} />
          <div className="atpl-skel-bar" style={{ width: '55%', height: '14px' }} />
        </div>
      ))}
    </div>
  </div>
);

const MainAppContent = () => {
  const { currentView, setCurrentView, authSession } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);

  // Synchronize URL path on initial load & popstate (supporting /privacy, /terms, /admin, etc.)
  useEffect(() => {
    const handleLocation = () => {
      const path = window.location.pathname.replace(/^\//, '').toLowerCase();
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const target = hash || path;

      if (['admin', 'cms', 'control', 'dashboard'].includes(target) || target.startsWith('admin')) {
        setCurrentView('admin');
      } else if (['login', 'signin', 'auth', 'portal'].includes(target)) {
        setCurrentView('login');
      } else if (target === 'privacy') {
        setCurrentView('privacy');
      } else if (target === 'terms') {
        setCurrentView('terms');
      } else if (target === 'insights' || target === 'blog') {
        setCurrentView('insights');
      } else if (target.startsWith('insights/') || target.startsWith('blog/')) {
        setCurrentView('insight-detail');
      } else if (['why-atpl', 'whyatpl', 'why', 'why-us'].includes(target)) {
        setCurrentView('why-atpl');
      } else if (['demos', 'simulator', '3d-demos', 'digital-twin', 'live-demos'].includes(target)) {
        setCurrentView('demos');
      } else if (['factory-3d', 'factory-tour', 'factory', 'twin', 'tour', '3d', 'robot-tour', 'digitaltwin'].includes(target)) {
        setCurrentView('demos');
      } else if (['hardware-3d-deck', 'hardware-deck', '3d-hardware', 'hardware-3d', 'deck', '3d-deck', 'tarot-deck'].includes(target)) {
        setCurrentView('hardware');
        setTimeout(() => {
          const el = document.getElementById('hardware-3d-deck');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else if (['software', 'hardware', 'solutions', 'partners', 'resources', 'services', 'customers', 'about', 'contact', 'demos'].includes(target)) {
        if (target === 'resources') {
          setCurrentView('demos');
        } else {
          setCurrentView(target);
        }
      }
    };

    handleLocation();
    window.addEventListener('popstate', handleLocation);
    window.addEventListener('hashchange', handleLocation);
    return () => {
      window.removeEventListener('popstate', handleLocation);
      window.removeEventListener('hashchange', handleLocation);
    };
  }, [setCurrentView]);

  // Automatically scroll to top on every view switch
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentView]);

  // If in CRM Login View or unauthenticated Admin route
  if (currentView === 'login' || (currentView === 'admin' && !authSession?.token)) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<ViewLoadingFallback />}>
          <AdminLogin />
          <ToastContainer />
        </Suspense>
      </ErrorBoundary>
    );
  }

  // If in Admin CMS & CRM Dashboard View (authenticated)
  if (currentView === 'admin') {
    return (
      <ErrorBoundary>
        <Suspense fallback={<ViewLoadingFallback />}>
          <AdminLayout />
          <ToastContainer />
        </Suspense>
      </ErrorBoundary>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'why-atpl':
        return <WhyAtplView />;
      case 'insights':
        return <InsightsListingView />;
      case 'insight-detail':
        return <InsightDetailView />;
      case 'demos':
      case 'resources':
        return <DigitalTwinDemosView />;
      case 'factory-3d':
        return <Factory3DView />;
      case 'software':
        return <SoftwareView />;
      case 'hardware':
        return <HardwareView />;
      case 'solutions':
        return <SolutionsView />;
      case 'partners':
        return <PartnersView />;
      case 'services':
        return <ServicesView />;
      case 'customers':
        return <CustomersView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'privacy':
        return <PrivacyView />;
      case 'terms':
        return <TermsView />;
      case 'home':
      default:
        return <HomeView />;
    }
  };

  // Main website view with header & footer
  return (
    <SmoothScrollProvider currentView={currentView}>
      <ErrorBoundary>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#f4f7fb',
          backgroundImage: 'linear-gradient(180deg, #eff5fc 0%, #f6f9fd 45%, #edf3fa 100%)',
          position: 'relative',
          overflowX: 'clip',
          overflowY: 'visible',
          transform: 'none',
          filter: 'none'
        }}>

          {/* Global Hardware-Accelerated Scroll Progress Laser Line */}
          <GlobalScrollProgress />

          {/* Subtle Holographic Interactive Cursor Aura */}
          <GenjutsuCursorAura />

          {/* Dynamic ambient moving background */}
          <DynamicMovingBackground currentView={currentView} />

          {/* Hide React top navbar when full-screen 3D factory tour is active (it has its own integrated header) */}
          {currentView !== 'factory-3d' && (
            <ErrorBoundary title="Navigation Bar">
              <Navbar onOpenSearch={() => setSearchOpen(true)} />
            </ErrorBoundary>
          )}

          <main
            id="main-content"
            style={{
              flex: 1,
              width: '100%',
              maxWidth: '100%',
              margin: 0,
              padding: 0,
              position: 'relative',
              zIndex: 1,
              overflowX: 'clip',
              overflowY: 'visible',
              transform: 'none',
              filter: 'none'
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{
                  width: '100%',
                  transform: 'none',
                  filter: 'none',
                  overflowX: 'clip',
                  overflowY: 'visible'
                }}
              >
                <ErrorBoundary
                  key={currentView}
                  title={`${currentView.toUpperCase()} View Reload Needed`}
                  description="This specific view encountered a temporary rendering issue. Click below to return to Homepage or switch views."
                  onReset={() => setCurrentView('home')}
                  compact
                >
                  <Suspense fallback={<ViewLoadingFallback />}>
                    {renderCurrentView()}
                  </Suspense>
                </ErrorBoundary>
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Hide footer on full-screen 3D factory tour */}
          {currentView !== 'factory-3d' && (
            <ErrorBoundary title="Footer">
              <Footer />
            </ErrorBoundary>
          )}
          <ToastContainer />
          <ErrorBoundary title="Lead Modal">
            <Suspense fallback={null}>
              <LeadModal />
            </Suspense>
          </ErrorBoundary>
          <ErrorBoundary title="Search Modal">
            <Suspense fallback={null}>
              <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
            </Suspense>
          </ErrorBoundary>
          {/* AI CoPilot disabled */}
          <ErrorBoundary title="Cookie Consent">
            <CookieConsent />
          </ErrorBoundary>
        </div>
      </ErrorBoundary>
    </SmoothScrollProvider>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Toaster position="top-right" richColors theme="light" closeButton />
      <MainAppContent />
    </AppProvider>
  );
}
