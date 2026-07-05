import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Dropdown Component for Desktop Navigation Link Groups
const Dropdown = ({ label, items, link }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Conditionally render Link or span depending on whether a navigation link is provided */}
      {link ? (
        <Link to={link} className="flex items-center hover:text-brand-orange transition-colors py-1 font-extrabold text-brand-navy text-base lg:text-lg tracking-wide">
          {label} {items && <ChevronDown className="w-5 h-5 ml-1.5" />}
        </Link>
      ) : (
        <span className="flex items-center hover:text-brand-orange transition-colors py-1 font-extrabold text-brand-navy text-base lg:text-lg tracking-wide cursor-pointer select-none">
          {label} {items && <ChevronDown className="w-5 h-5 ml-1.5" />}
        </span>
      )}
      <AnimatePresence>
        {isHovered && items && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-2xl overflow-hidden border border-brand-beige-dark z-50"
          >
            <ul className="flex flex-col text-left py-2 font-semibold capitalize text-brand-navy">
              {items.map((item, idx) => (
                <li key={idx}>
                  <Link to={item.link} className="block px-4 py-2 hover:bg-brand-beige hover:text-brand-orange transition-colors">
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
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
    <header className={`w-full fixed top-0 z-50 transition-colors duration-500 ease-in-out ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-brand-beige-dark' : 'bg-brand-beige'}`}>
      <style>{`
        @keyframes autoLogoRock {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        .animate-logo-rocking {
          animation: autoLogoRock 4s ease-in-out infinite;
        }
      `}</style>

      <div className={`w-full flex items-center justify-between px-6 md:px-12 lg:px-16 xl:px-24 relative py-1.5 min-h-[56px] md:min-h-[64px]`}>

        {/* Left Section: Scaled Logo Asset Anchor Container */}
        <div className={`absolute left-4 md:left-12 z-20 top-1/2 -translate-y-1/2 md:top-auto md:translate-y-0 transition-all duration-500 ease-in-out`}>
          <Link to="/" className="block">
            <div className={`transition-all duration-500 ease-in-out ${isScrolled ? 'translate-y-0 md:translate-y-4' : 'translate-y-0 md:translate-y-1'}`}>
              <img
                src="/funFlip(logo).webp"
                alt="funFlip Logo"
                className={`w-auto object-contain drop-shadow-md animate-logo-rocking transition-all duration-500 ease-in-out ${isScrolled ? 'h-10 md:h-22 lg:h-26' : 'h-8 md:h-14 lg:h-18'}`}
               loading="lazy" decoding="async" />
            </div>
          </Link>
        </div>

        {/* Spacer layout to perfectly shield the text menu */}
        <div className={`pointer-events-none transition-all duration-500 ease-in-out w-12 md:w-20 lg:w-28`} />

        {/* Center Section: Main Desktop Navigation Links Stack */}
        <nav className="hidden lg:flex items-center space-x-6 font-sans">
          <Dropdown label="About Us" link="/about" />
          <Dropdown label="Products" items={productItems} />
          <Dropdown label="Newsroom" link="/newsroom" />
          <Dropdown label="Careers" link="/careers" />
          <Dropdown label="Q-Commerce" link="/q-commerce" />
        </nav>

        {/* Right Section: Mobile Menu Trigger Toggle Interface Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-navy hover:text-brand-orange transition-colors p-2 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Slide-out Overlay Navigation View Layer Built For Mobile Displays */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-brand-beige-dark overflow-hidden shadow-xl font-sans z-40"
          >
            <div className="px-6 py-4 flex flex-col space-y-4 font-bold text-brand-navy relative bg-white">
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-orange transition-colors py-1">About Us</Link>

              <div className="flex flex-col space-y-2 border-l-2 border-brand-beige pl-4">
                <span className="text-sm uppercase tracking-wider text-gray-400 font-black">Products</span>
                {productItems.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-brand-orange text-base font-medium capitalize py-0.5 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <Link to="/newsroom" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-orange transition-colors py-1">Newsroom</Link>
              <Link to="/careers" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-orange transition-colors py-1">Careers</Link>
              <Link to="/q-commerce" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-orange transition-colors py-1">Q-Commerce</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;