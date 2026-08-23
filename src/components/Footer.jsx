import { Link } from 'react-router-dom';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Footer = () => {
  return (
    <footer className="w-full bg-brand-beige-dark py-10 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 relative z-20 overflow-hidden text-brand-navy border-t border-brand-beige-dark">
      
      {/* Top Section: 3 Header Columns */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-10">
        
        {/* Column 1: ABOUT US */}
        <div className="flex flex-col items-start space-y-3">
          <div className="w-full pb-2 border-b border-gray-300/80">
            <h4 className="text-red-500 font-extrabold uppercase text-xs sm:text-sm tracking-wider">
              ABOUT US
            </h4>
          </div>
          <div className="flex flex-col space-y-2 font-bold text-xs sm:text-sm text-brand-navy">
            <Link to="/about" className="hover:text-brand-orange transition-colors">About Us</Link>
            <Link to="/careers" className="hover:text-brand-orange transition-colors">Careers</Link>
            <Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link>
          </div>
          <div className="pt-2">
            <img
              src="/jk logo.png"
              alt="JK Logo"
              className="h-10 sm:h-12 w-auto object-contain drop-shadow-sm"
              loading="lazy"
            />
          </div>
        </div>

        {/* Column 2: PRODUCT RANGE */}
        <div className="flex flex-col items-start space-y-3">
          <div className="w-full pb-2 border-b border-gray-300/80">
            <h4 className="text-red-500 font-extrabold uppercase text-xs sm:text-sm tracking-wider">
              PRODUCT RANGE
            </h4>
          </div>
          <div className="flex flex-col space-y-2 font-bold text-xs sm:text-sm text-brand-navy">
            <Link to="/products/puffs" className="hover:text-brand-orange transition-colors">Puffs</Link>
            <Link to="/products/exotic-puffs" className="hover:text-brand-orange transition-colors">Exotic Puffs</Link>
            <Link to="/products/chips" className="hover:text-brand-orange transition-colors">Chips</Link>
            <Link to="/products/funnz" className="hover:text-brand-orange transition-colors">Funnz</Link>
            <Link to="/products/six" className="hover:text-brand-orange transition-colors">Stix</Link>
          </div>
        </div>

        {/* Column 3: MEDIA */}
        <div className="flex flex-col items-start space-y-3">
          <div className="w-full pb-2 border-b border-gray-300/80">
            <h4 className="text-red-500 font-extrabold uppercase text-xs sm:text-sm tracking-wider">
              MEDIA
            </h4>
          </div>
          <div className="flex flex-col space-y-2 font-bold text-xs sm:text-sm text-brand-navy">
            <Link to="/whats-new" className="hover:text-brand-orange transition-colors">What's New</Link>
            <Link to="/q-commerce" className="hover:text-brand-orange transition-colors">Q-Commerce</Link>
          </div>
        </div>

      </div>

      {/* Bottom Section: Socials, Q-Shops & Copyright */}
      <div className="pt-6 border-t border-gray-300/60 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6">
          <div className="flex items-center gap-3">
            <a href="https://www.instagram.com/funflipsofficial/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-colors shadow-sm"><InstagramIcon /></a>
            <a href="https://x.com/funflips_?lang=en" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-colors shadow-sm"><TwitterIcon /></a>
            <a href="https://www.facebook.com/p/Fun-Flips-100069897894406/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-colors shadow-sm"><FacebookIcon /></a>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold bg-white px-3 py-1.5 rounded-full shadow-sm">
            <span className="text-brand-navy/60">Q-Shops:</span>
            <span>Instamart</span> • <span>Zepto</span> • <span>Blinkit</span>
          </div>
        </div>

        <div className="text-xs font-semibold text-brand-navy/70 flex flex-col sm:flex-row items-center gap-1 sm:gap-3 text-center sm:text-right">
          <span>&copy; {new Date().getFullYear()} funflips. All rights reserved.</span>
          <span className="hidden sm:inline">•</span>
          <span className="text-brand-orange font-bold">Developed by Adivya Chaturvedi</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
