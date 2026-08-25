import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isHRPage = location.pathname.startsWith('/hr') || location.pathname === '/careers/login';

  if (isHRPage) return null;

  // Automatically scroll to the top of the page on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className={`fixed right-6 md:right-8 z-50 p-3 md:p-3.5 rounded-full bg-brand-yellow text-brand-navy-dark shadow-[0_10px_25px_rgba(242,200,17,0.5)] border-2 border-white hover:bg-brand-orange hover:text-white hover:shadow-[0_10px_25px_rgba(255,138,0,0.5)] hover:scale-115 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none ${
            isHomePage ? 'bottom-6 md:bottom-8' : 'bottom-20 md:bottom-24'
          }`}
          aria-label="Scroll to top"
          title="Scroll to Top"
        >
          <ChevronUp className="w-6 h-6 md:w-7 md:h-7 stroke-[2.5]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
