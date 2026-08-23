import React, { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingHomeButton from './components/FloatingHomeButton';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Products = React.lazy(() => import('./pages/Products'));
const Newsroom = React.lazy(() => import('./pages/Newsroom'));
const Careers = React.lazy(() => import('./pages/Careers'));
const QCommerce = React.lazy(() => import('./pages/QCommerce'));
const Contact = React.lazy(() => import('./pages/Contact'));
const HRLogin = React.lazy(() => import('./pages/HRLogin'));
const HRDashboard = React.lazy(() => import('./pages/HRDashboard'));
const MarketingLogin = React.lazy(() => import('./pages/MarketingLogin'));
const MarketingDashboard = React.lazy(() => import('./pages/MarketingDashboard'));

function AppContent() {
  const location = useLocation();
  // Hide main site header & footer on HR & Marketing Portal pages
  const isPortalPage =
    location.pathname.startsWith('/hr') ||
    location.pathname === '/careers/login' ||
    location.pathname.startsWith('/marketing') ||
    location.pathname === '/whats-new/login';

  return (
    <div className="min-h-screen flex flex-col bg-brand-beige text-brand-navy font-sans relative">
      {!isPortalPage && <Header />}
      <main className="flex-grow pt-0">
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-2xl font-bold">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products/:category" element={<Products />} />
            <Route path="/products" element={<Products />} />
            <Route path="/newsroom" element={<Newsroom />} />
            <Route path="/whats-new" element={<Newsroom />} />
            <Route path="/whats-new/login" element={<MarketingLogin />} />
            <Route path="/marketing-login" element={<MarketingLogin />} />
            <Route path="/marketing-dashboard" element={<MarketingDashboard />} />
            <Route path="/whats-new/dashboard" element={<MarketingDashboard />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/login" element={<HRLogin />} />
            <Route path="/hr-login" element={<HRLogin />} />
            <Route path="/hr-dashboard" element={<HRDashboard />} />
            <Route path="/q-commerce" element={<QCommerce />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </main>
      {!isPortalPage && <Footer />}
      {!isPortalPage && <FloatingHomeButton />}
      {!isPortalPage && <ScrollToTop />}
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
