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
    <footer className="w-full bg-brand-beige-dark py-8 px-6 md:px-12 lg:px-16 xl:px-24 relative overflow-hidden text-brand-navy">
      <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-start gap-8 z-10 relative">
        
        {/* Left Side: Links */}
        <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3 font-semibold text-sm">
          <Link to="/about" className="hover:text-brand-orange transition-colors">About</Link>
          <Link to="/terms" className="hover:text-brand-orange transition-colors">Terms</Link>
          <Link to="/privacy" className="hover:text-brand-orange transition-colors">Privacy</Link>
          <Link to="/faq" className="hover:text-brand-orange transition-colors">FAQ</Link>
          <Link to="/blog" className="hover:text-brand-orange transition-colors">Blog</Link>
          <Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link>
          <Link to="/support" className="hover:text-brand-orange transition-colors">Support</Link>
        </div>

        {/* Right Side: Socials, Q-Shops, Copyright */}
        <div className="flex flex-col items-center md:items-end gap-6 md:gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6">
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-colors shadow-sm"><InstagramIcon /></a>
              <a href="#" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-colors shadow-sm"><TwitterIcon /></a>
              <a href="#" className="p-2 bg-white rounded-full hover:bg-brand-orange hover:text-white transition-colors shadow-sm"><FacebookIcon /></a>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold bg-white px-3 py-1.5 rounded-full shadow-sm">
              <span className="text-brand-navy/60">Q-Shops:</span>
              <span>Instamart</span> • <span>Zepto</span> • <span>Blinkit</span>
            </div>
          </div>
          
          <div className="text-xs font-medium text-brand-navy/60 flex gap-4">
            <span>&copy; {new Date().getFullYear()} funflips. All rights reserved.</span>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
