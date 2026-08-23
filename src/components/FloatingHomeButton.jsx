import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingHomeButton = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const isPortalPage =
    location.pathname.startsWith('/hr') ||
    location.pathname === '/careers/login' ||
    location.pathname.startsWith('/marketing') ||
    location.pathname === '/whats-new/login';

  if (isPortalPage) return null;

  const handleHomeClick = (e) => {
    e.preventDefault();
    // Scroll window directly to top to land immediately on Hero.jsx
    window.scrollTo({ top: 0, behavior: 'instant' });
    navigate('/');
    // Second scroll check to guarantee top scroll position on Hero section
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  return (
    <AnimatePresence>
      {!isHomePage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50"
        >
          <Link
            to="/"
            onClick={handleHomeClick}
            className="flex items-center justify-center p-3 md:p-3.5 rounded-full bg-brand-orange text-white shadow-[0_10px_25px_rgba(255,138,0,0.5)] border-2 border-white hover:bg-brand-yellow hover:text-brand-navy-dark hover:scale-115 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none group relative"
            aria-label="Return to Home Page Hero"
            title="Go to Home Page Hero"
          >
            <Home className="w-6 h-6 md:w-7 md:h-7 stroke-[2.5]" />
            <span className="absolute right-full mr-3 bg-brand-navy-dark text-white text-xs font-bold px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-md">
              Home Page
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingHomeButton;
