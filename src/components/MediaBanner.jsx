import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const MediaBanner = ({
  imageSrc,
  mobileImageSrc,
  alt = 'FunFlips Media Banner',
  subtitle = 'Scroll down to reveal section ↓',
  bannerId = 'b-1',
}) => {
  return (
    <div
      id={bannerId}
      className="sticky top-0 h-screen w-full overflow-hidden z-10 bg-brand-beige select-none flex items-center justify-center"
    >
      {/* Mobile Image (Visible on screens < 768px) */}
      {mobileImageSrc && (
        <img
          src={mobileImageSrc}
          alt={`${alt} Mobile`}
          className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out md:hidden block"
          loading="lazy"
        />
      )}

      {/* Desktop Image (Visible on screens >= 768px) */}
      <img
        src={imageSrc}
        alt={alt}
        className={`w-full h-full object-cover object-center transform transition-transform duration-700 ease-out ${
          mobileImageSrc ? 'hidden md:block' : 'block'
        } hover:scale-102`}
        loading="lazy"
      />

      {/* Clean Floating Scroll Indicator Pill */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/95 text-brand-navy-dark px-5 py-2.5 rounded-full border border-brand-yellow/60 text-xs md:text-sm font-extrabold tracking-wider flex items-center space-x-2 shadow-xl backdrop-blur-md animate-bounce cursor-pointer hover:bg-brand-yellow hover:text-brand-navy-dark transition-all"
        >
          <span>{subtitle}</span>
          <ChevronDown className="w-4 h-4 text-brand-orange" />
        </motion.div>
      </div>
    </div>
  );
};

export default MediaBanner;
