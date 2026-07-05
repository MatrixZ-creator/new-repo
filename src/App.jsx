import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Products = React.lazy(() => import('./pages/Products'));
const Newsroom = React.lazy(() => import('./pages/Newsroom'));
const Careers = React.lazy(() => import('./pages/Careers'));
const QCommerce = React.lazy(() => import('./pages/QCommerce'));

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-beige text-brand-navy font-sans">
      <Header />
      <main className="flex-grow pt-[56px] md:pt-[64px]">
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-2xl font-bold">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products/:category" element={<Products />} />
            <Route path="/products" element={<Products />} />
            <Route path="/newsroom" element={<Newsroom />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/q-commerce" element={<QCommerce />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
