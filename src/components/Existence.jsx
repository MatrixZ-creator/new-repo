import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  {
    src: '/existance_image/588972247_17854550784597202_4249201716467356669_n.webp',
    alt: 'Celebrating with Fun Flips Puffs',
    caption: 'Share the Joy, Share the Crunch! 🎉'
  },
  {
    src: '/existance_image/661650259_122126923335090368_4191333037974431794_n.webp',
    alt: 'Fun Flips Brand Event Collage',
    caption: 'Loved by Everyone, Everywhere! ❤️'
  },
  {
    src: '/existance_image/708210414_17881181238597202_4497891634786791501_n.webp',
    alt: 'Fun Flips Puff Flavors: Masala, Hot & Saucy, Cheesy Pizza',
    caption: 'A Flavor for Every Snacking Mood! 😋'
  }
];

const Existence = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoplayTimerRef = useRef(null);

  // Autoplay function
  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimerRef.current = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
  };

  const stopAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
  };

  useEffect(() => {
    if (!isHovered) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
    return () => stopAutoplay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered]);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-brand-beige border-t border-brand-beige-dark min-h-[500px] flex flex-col md:flex-row">
      
      {/* Desktop Left Slanted Purple Background */}
      <div 
        className="absolute inset-y-0 left-0 w-[55%] bg-purple-900 z-0 hidden md:block" 
        style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)' }}
      />
      
      {/* Decorative Golden/Orange Accent Lines for Desktop */}
      <div className="absolute inset-0 pointer-events-none hidden md:block z-0 overflow-hidden">
        {/* Slanted gold line following the purple split */}
        <div 
          className="absolute top-0 bottom-0 left-[55.2%] w-[4px] bg-gradient-to-b from-brand-yellow via-brand-orange to-transparent opacity-40"
          style={{ transform: 'skewX(-9.5deg)', transformOrigin: 'top' }}
        />
        
        {/* Right corner aesthetic gold border frame */}
        <div 
          className="absolute top-[8%] right-[4%] bottom-[8%] w-[25%] border-r-2 border-y-2 border-brand-yellow/30 rounded-[32px]"
          style={{ transform: 'skewX(-8deg)' }}
        >
          <div className="absolute top-0 right-0 w-16 h-[2px] bg-gradient-to-l from-brand-yellow/50 to-transparent" />
          <div className="absolute bottom-0 right-0 w-16 h-[2px] bg-gradient-to-l from-brand-yellow/50 to-transparent" />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full flex flex-col md:flex-row">
        
        {/* Left Side: Purple text container */}
        <div className="relative w-full md:w-[50%] text-white px-4 sm:px-6 pt-8 pb-10 md:pt-12 md:pb-12 md:pl-12 lg:pl-20 md:pr-8 flex flex-col justify-center">
          
          {/* Mobile Slanted Purple Background */}
          <div 
            className="absolute inset-0 bg-purple-900 md:hidden" 
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)', zIndex: -1 }}
          />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-display font-black uppercase leading-tight mb-5 md:mb-6 tracking-wide">
              Fun FLIPS IS THE PIONEERS OF PUFFS IN INDIA, WITH A LEGACY OF MORE THAN <span className="text-brand-yellow">35 YEARS</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ul className="space-y-3.5 sm:space-y-4 text-white/95 text-sm sm:text-base font-medium mb-6 md:mb-8 leading-relaxed max-w-xl">
              <li className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow mt-1.5 flex-shrink-0 shadow-[0_0_8px_#F2C811]" />
                <span>
                  Brand Portfolio spans across <strong className="text-brand-yellow font-extrabold">Puffs</strong>, Corn Sticks – <strong className="text-white font-semibold">Fun Stix</strong>, Potato Chips – <strong className="text-white font-semibold">Fun Flips Chips</strong> and Frymes – <strong className="text-white font-semibold">Funnz</strong>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow mt-1.5 flex-shrink-0 shadow-[0_0_8px_#F2C811]" />
                <span>
                  Introduced new exotic range with 3 new flavours in the puff category – <strong className="text-brand-yellow font-extrabold">Cheesy Pizza</strong>, <strong className="text-brand-yellow font-extrabold">Hot n Saucy</strong> and <strong className="text-brand-yellow font-extrabold">Ghost Puffs</strong>
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Yellow Overlapping Box - Properly contained within left section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full max-w-xl z-20"
          >
            <div className="bg-brand-yellow text-purple-950 font-sans font-extrabold text-xs sm:text-sm md:text-base px-5 sm:px-6 py-4 rounded-2xl shadow-lg border-l-6 border-brand-orange transform hover:scale-[1.01] transform-gpu transition-transform duration-300 leading-relaxed">
              For more than <span className="text-brand-orange font-black">35 Years</span>, Fun Flips have been adding Fun in our Customer's Life and they gladly share their love towards Fun Flips
            </div>
          </motion.div>

        </div>

        {/* Right Side: Cream background with photo frame and image slider */}
        <div className="w-full md:w-[50%] bg-transparent px-4 sm:px-6 py-8 md:py-12 md:pr-12 lg:pr-20 md:pl-8 flex items-center justify-center relative">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[400px] flex flex-col items-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* The Polaroid / Frame Container with Fixed Dimensions */}
            <div className="relative w-full bg-white p-3 pb-4 rounded-3xl shadow-[0_20px_45px_rgba(0,0,0,0.12)] border border-brand-beige-dark/80 flex flex-col items-center">
              
              {/* Image Box - Increased Height so photo displays full height */}
              <div className="relative w-full h-[360px] sm:h-[420px] md:h-[460px] rounded-2xl overflow-hidden bg-brand-beige-dark flex items-center justify-center flex-shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeIndex}
                    src={images[activeIndex].src}
                    alt={images[activeIndex].alt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Left Arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-purple-900 hover:text-white text-purple-900 flex items-center justify-center shadow-md transition-all duration-300 z-30 cursor-pointer active:scale-90 opacity-0 group-hover:opacity-100 md:opacity-100"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                </button>

                {/* Right Arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-purple-900 hover:text-white text-purple-900 flex items-center justify-center shadow-md transition-all duration-300 z-30 cursor-pointer active:scale-90 opacity-0 group-hover:opacity-100 md:opacity-100"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>

              {/* Caption Area - Fixed Height so caption wrapping never shifts frame or image size */}
              <div className="mt-3 px-2 h-10 flex items-center justify-center text-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeIndex}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-purple-900 font-bold text-sm md:text-base leading-snug tracking-wide line-clamp-1"
                  >
                    {images[activeIndex].caption}
                  </motion.p>
                </AnimatePresence>
              </div>

            </div>

            {/* Indicator Dots under the Frame */}
            <div className="flex gap-2.5 mt-5 relative z-20">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === index 
                      ? 'w-7 bg-purple-900 shadow-sm' 
                      : 'w-2.5 bg-purple-900/30 hover:bg-purple-900/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Existence;
