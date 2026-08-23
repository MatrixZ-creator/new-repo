import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Dropdown Component for Desktop Navigation Link Groups
const Dropdown = ({ label, items, link, isWhite }) => {
  const [isHovered, setIsHovered] = useState(false);

  const textStyleClass = isWhite
    ? 'text-white hover:text-brand-yellow drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
    : 'text-brand-navy-dark hover:text-brand-orange font-black';

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {link ? (
        <Link
          to={link}
          className={`flex items-center transition-colors py-1 font-extrabold text-base lg:text-lg tracking-wide ${textStyleClass}`}
        >
          {label} {items && <ChevronDown className="w-5 h-5 ml-1.5" />}
        </Link>
      ) : (
        <span
          className={`flex items-center transition-colors py-1 font-extrabold text-base lg:text-lg tracking-wide cursor-pointer select-none ${textStyleClass}`}
        >
          {label} {items && <ChevronDown className="w-5 h-5 ml-1.5" />}
        </span>
      )}
      <AnimatePresence>
        {isHovered && items && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden border border-brand-beige-dark z-50 text-brand-navy"
          >
            <ul className="flex flex-col text-left py-2 font-bold capitalize text-brand-navy">
              {items.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.link}
                    className="block px-4 py-2 hover:bg-brand-orange hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isHomeOrProduct = location.pathname === '/' || location.pathname.startsWith('/products') || location.pathname === '/about';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const productItems = [
    { name: "Puffs", link: "/products/puffs" },
    { name: "Exotic Puffs", link: "/products/exotic-puffs" },
    { name: "Chips", link: "/products/chips" },
    { name: "Funnz", link: "/products/funnz" },
    { name: "Stix", link: "/products/six" }
  ];

  return (
    <header className="w-full fixed top-0 z-50 transition-all duration-300 ease-in-out bg-transparent pointer-events-none">
      <style>{`
        @keyframes autoLogoRock {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        .animate-logo-rocking {
          animation: autoLogoRock 4s ease-in-out infinite;
        }
      `}</style>

      <div className="w-full flex items-center justify-between px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 relative py-2 min-h-[56px] md:min-h-[64px] pointer-events-auto">

        {/* Left Section: Logo - Moves downward and grows bigger on scroll */}
        <div className="absolute left-3 sm:left-4 md:left-12 z-20 top-1/2 -translate-y-1/2 md:top-auto md:translate-y-0 transition-all duration-500 ease-out">
          <Link to="/" className="block">
            <div
              className={`transition-all duration-500 ease-out transform ${
                isScrolled
                  ? 'translate-y-2 sm:translate-y-3 md:translate-y-6 lg:translate-y-8 scale-105 sm:scale-110 md:scale-115 drop-shadow-xl'
                  : 'translate-y-0 scale-100 drop-shadow-md'
              }`}
            >
              <img
                src="/funFlip(logo).webp"
                alt="funFlip Logo"
                className={`w-auto object-contain animate-logo-rocking transition-all duration-500 ease-out ${
                  isScrolled
                    ? 'h-10 sm:h-11 md:h-20 lg:h-24'
                    : 'h-8 sm:h-9 md:h-16 lg:h-18'
                }`}
                loading="lazy"
                decoding="async"
              />
            </div>
          </Link>
        </div>

        {/* Spacer layout */}
        <div className="pointer-events-none transition-all duration-500 ease-in-out w-10 sm:w-12 md:w-20 lg:w-28" />

        {/* Center Section: Main Desktop Navigation Links (Visible when NOT scrolled) */}
        <div className="transition-all duration-500 ease-in-out">
          {!isScrolled && (
            <nav className="hidden lg:flex items-center space-x-8 font-sans">
              <Dropdown label="About Us" link="/about" isWhite={isHomeOrProduct} />
              <Dropdown label="Products" items={productItems} isWhite={isHomeOrProduct} />
              <Dropdown label="What's New" link="/newsroom" isWhite={isHomeOrProduct} />
              <Dropdown label="Careers" link="/careers" isWhite={isHomeOrProduct} />
              <Dropdown label="Q-Commerce" link="/q-commerce" isWhite={isHomeOrProduct} />
            </nav>
          )}
        </div>

        {/* Right Section: Three Horizontal Lines Button (Visible on mobile always, and on desktop when scrolled down) */}
        <div className={`${isScrolled ? 'flex' : 'lg:hidden flex'} items-center`}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`transition-all duration-300 p-2 rounded-full focus:outline-none cursor-pointer hover:scale-110 active:scale-95 shadow-md flex items-center justify-center ${
              !isScrolled && isHomeOrProduct
                ? 'text-white bg-black/40 hover:bg-black/60 border border-white/20 backdrop-blur-md'
                : 'text-brand-navy-dark bg-white hover:bg-brand-orange hover:text-white border border-brand-navy/15'
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Slide-out / Dropdown Menu View Layer for Both Mobile & Desktop */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full right-3 sm:right-4 md:right-12 mt-2 w-[calc(100vw-1.5rem)] max-w-xs md:w-80 bg-white/95 backdrop-blur-2xl border border-brand-beige-dark/80 rounded-3xl shadow-2xl overflow-hidden font-sans z-50 pointer-events-auto"
          >
            <div className="p-6 flex flex-col space-y-4 font-bold text-brand-navy relative">
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-1 text-lg font-extrabold"
              >
                About Us
              </Link>

              <div className="flex flex-col space-y-2 border-l-2 border-brand-orange/40 pl-4 py-1">
                <span className="text-xs uppercase tracking-widest text-gray-400 font-black">
                  Products
                </span>
                {productItems.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.link}
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:text-brand-orange text-base font-semibold capitalize py-0.5 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <Link
                to="/newsroom"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-1 text-lg font-extrabold"
              >
                What's New
              </Link>
              <Link
                to="/careers"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-1 text-lg font-extrabold"
              >
                Careers
              </Link>
              <Link
                to="/q-commerce"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-1 text-lg font-extrabold"
              >
                Q-Commerce
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;