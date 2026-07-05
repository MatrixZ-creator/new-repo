import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const About = () => {
  // Fade-in animation variants for staggered loading
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="bg-brand-beige min-h-screen pb-12 font-sans overflow-hidden relative">
      {/* Visual Animation Styling */}
      <style>{`
        @keyframes autoLogoRock {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        .animate-logo-rocking {
          animation: autoLogoRock 4s ease-in-out infinite;
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounceSlow 3s ease-in-out infinite;
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spinSlow 10s linear infinite;
        }
      `}</style>

      {/* Playful floating background bubbles */}
      <div className="absolute top-24 left-10 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>

      <motion.div
        className="w-full relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Premium visual Hero Banner using aboutus_hero.jpeg */}
        <motion.div
          variants={itemVariants}
          className="relative w-full overflow-hidden mb-12 min-h-[350px] md:min-h-[480px] flex items-center justify-center text-center p-6 md:p-12 shadow-lg group"
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/.webp"
              alt="About Us Hero"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 transform-gpu"
              loading="lazy" decoding="async" />
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* Decorative bottom/top gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent z-10"></div>

          {/* Content overlay */}
          <div className="relative z-20 max-w-3xl flex flex-col items-center">
            <div className="inline-flex items-center gap-2 bg-brand-yellow text-brand-navy-dark px-5 py-2 rounded-full font-extrabold text-sm uppercase tracking-widest mb-4 shadow-md animate-bounce-slow">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span>Since 1983 </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-wide mb-4 drop-shadow-md leading-tight">
              Our Crunchy Story
            </h1>

            <p className="text-lg md:text-xl text-brand-beige font-semibold max-w-2xl mx-auto font-sans drop-shadow-sm leading-relaxed">
              Crafting late-night cravings and lunchtime delights that kids and families love across Northern India!
            </p>

            <div className="w-24 h-1.5 bg-brand-orange mt-6 rounded-full shadow-lg"></div>
          </div>
        </motion.div>

        {/* J.K. Organisation Brand Showcase Section */}
        <motion.div
          variants={itemVariants}
          className="w-full relative overflow-hidden mb-16 shadow-lg"
        >
          {/* Top Blue Banner */}
          <div className="bg-gradient-to-r from-brand-navy to-brand-navy-dark text-white py-12 px-6 md:py-16 md:px-12 text-center relative overflow-hidden">
            {/* Textured background overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

            <h2 className="text-xl md:text-2xl lg:text-3xl font-display font-extrabold max-w-5xl mx-auto uppercase leading-tight tracking-wider drop-shadow-md relative z-10">
              The 125 Years Old J.K. Organisation is a reputed and diversified group with an annual turnover of $4 Billion, over 40,000 employees, more than 5,00,000 shareholders
            </h2>

            {/* Jagged paper tear divider at bottom */}
            <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] transform translate-y-1/2 z-10">
              <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="relative block w-full h-[24px] fill-white">
                <path d="M0,0 L15,12 L35,6 L60,18 L85,4 L110,14 L135,5 L160,19 L185,8 L210,16 L235,4 L260,15 L285,6 L310,18 L335,8 L360,16 L385,5 L410,14 L435,4 L460,18 L485,6 L510,14 L535,4 L560,16 L585,8 L610,18 L635,5 L660,14 L685,4 L710,18 L735,6 L760,14 L785,5 L810,16 L835,8 L860,18 L885,5 L910,14 L935,4 L960,16 L985,8 L1000,0 L1000,100 L0,100 Z"></path>
              </svg>
            </div>
          </div>

          {/* White Logos Container */}
          <div className="bg-white py-16 px-6 md:px-12 flex flex-col items-center justify-center border-y border-gray-100 shadow-inner">
            <div className="max-w-7xl w-full flex flex-col gap-12">

              {/* Top Row: JK Paper, JK Tyre, JK Lakshmi */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
                <div className="flex-1 flex justify-center items-center h-56 px-4">
                  <img src="/About_usLogo/JKPaperLogo.webp" alt="JK Paper Ltd." className="max-h-48 md:max-h-60 object-contain drop-shadow-sm" loading="lazy" decoding="async" />
                </div>
                <div className="hidden md:block w-[1px] h-40 bg-gray-300"></div>
                <div className="flex-1 flex justify-center items-center h-56 px-4">
                  <img src="/About_usLogo/JKtypersLogo.webp" alt="JK Tyre" className="max-h-40 md:max-h-52 object-contain drop-shadow-sm" loading="lazy" decoding="async" />
                </div>
                <div className="hidden md:block w-[1px] h-40 bg-gray-300"></div>
                <div className="flex-1 flex justify-center items-center h-56 px-4">
                  <img src="/About_usLogo/JKLakshmiLogo.webp" alt="JK Lakshmi Cement" className="max-h-40 md:max-h-52 object-contain drop-shadow-sm" loading="lazy" decoding="async" />
                </div>
              </div>

              {/* Middle Horizontal Divider */}
              <div className="w-full flex justify-center py-6">
                <div className="w-4/5 h-[1px] bg-gray-300"></div>
              </div>

              {/* Bottom Row: Fun Flips, Umang, JK Seeds, Fenner */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
                <div className="flex-1 flex justify-center items-center h-56 px-2">
                  <img src="/About_usLogo/funflipLogo.webp" alt="Fun Flips" className="max-h-44 md:max-h-56 object-contain drop-shadow-sm" loading="lazy" decoding="async" />
                </div>
                <div className="hidden md:block w-[1px] h-40 bg-gray-300"></div>
                <div className="flex-1 flex justify-center items-center h-56 px-2">
                  <img src="/About_usLogo/UmangLogo.webp" alt="Umang Dairies" className="max-h-44 md:max-h-56 object-contain drop-shadow-sm" loading="lazy" decoding="async" />
                </div>
                <div className="hidden md:block w-[1px] h-40 bg-gray-300"></div>
                <div className="flex-1 flex justify-center items-center h-56 px-2">
                  <img src="/About_usLogo/JKseedsLogo.webp" alt="JK Seeds" className="max-h-40 md:max-h-52 object-contain drop-shadow-sm" loading="lazy" decoding="async" />
                </div>
                <div className="hidden md:block w-[1px] h-40 bg-gray-300"></div>
                <div className="flex-1 flex justify-center items-center h-56 px-2">
                  <img src="/About_usLogo/FennerLogo.webp" alt="JK Fenner" className="max-h-40 md:max-h-48 object-contain drop-shadow-sm" loading="lazy" decoding="async" />
                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Content Container (horizontal margins/paddings applied here to keep content neat) */}
        <div className="px-6 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto w-full">

          {/* Vision Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center gap-12 md:gap-16 py-12 md:py-16 border-b border-brand-beige-dark"
          >
            {/* Text Container */}
            <div className="flex-1 flex flex-col items-start text-left">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy relative pb-3">
                Our Vision
                <div className="absolute bottom-0 left-0 w-16 h-1.5 bg-red-600 rounded-full"></div>
              </h2>
              <h3 className="text-2xl md:text-3xl font-sans font-light text-gray-500 tracking-wide mt-4 mb-6 leading-tight">
                Rising to the Top
              </h3>
              <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed font-sans">
                We strive to become India's top snack destination, offering a wide range of innovative choices. Our unwavering commitment to excellence drives us to improve our operations constantly. We aim to be the undisputed champion in India's snack industry by expanding our presence and leading a snacking revolution.
              </p>
            </div>

            {/* Image Container (Rotated overlapping look) */}
            <div className="flex-1 w-full max-w-md mx-auto aspect-square flex items-center justify-center p-6 relative">
              {/* Red Backing Layer */}
              <div className="absolute inset-4 bg-red-600 rounded-[2rem] transform -rotate-6 shadow-md"></div>
              {/* White Frame containing Image */}
              <div className="absolute inset-4 bg-white p-3 rounded-[2rem] shadow-xl transform rotate-3 border border-gray-100 overflow-hidden flex items-center justify-center">
                <img src="/Vision.webp" alt="Our Vision" className="w-full h-full object-cover rounded-[1.5rem]" loading="lazy" decoding="async" />
              </div>
            </div>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-16 py-16"
          >
            {/* Text Container */}
            <div className="flex-1 flex flex-col items-start text-left">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy relative pb-3">
                Our Mission
                <div className="absolute bottom-0 left-0 w-16 h-1.5 bg-brand-blue rounded-full"></div>
              </h2>
              <h3 className="text-2xl md:text-3xl font-sans font-light text-gray-500 tracking-wide mt-4 mb-6 leading-tight">
                Quality & Affordability for the Masses
              </h3>
              <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed font-sans">
                To reach the masses and provide them with best quality ready to eat Snacks at best and affordable prices. To achieve optimum production at factory by using innovative latest equipments.
              </p>
            </div>

            {/* Image Container (Rotated overlapping look - flipped rotation for balance) */}
            <div className="flex-1 w-full max-w-md mx-auto aspect-square flex items-center justify-center p-6 relative">
              {/* Blue Backing Layer */}
              <div className="absolute inset-4 bg-brand-blue rounded-[2rem] transform rotate-6 shadow-md"></div>
              {/* White Frame containing Image */}
              <div className="absolute inset-4 bg-white p-3 rounded-[2rem] shadow-xl transform -rotate-3 border border-gray-100 overflow-hidden flex items-center justify-center">
                <img src="/mission_hero.webp" alt="Our Mission" className="w-full h-full object-cover rounded-[1.5rem]" loading="lazy" decoding="async" />
              </div>
            </div>
          </motion.div>

          {/* Leadership Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center text-center py-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy relative pb-3 mb-16 inline-block">
              Our Leadership
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-brand-yellow rounded-full"></div>
            </h2>

            <div className="flex flex-col items-center group transform transition-transform duration-300 hover:-translate-y-2">
              {/* Profile Image Container */}
              <div className="relative w-56 h-56 md:w-64 md:h-64 mb-8">
                {/* Yellow Crescent Backing */}
                <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 w-full h-full bg-[#fce000] rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105 transform-gpu"></div>

                {/* Profile Image */}
                <div className="w-full h-full relative z-10 rounded-full overflow-hidden shadow-xl border-[6px] border-white">
                  <img
                    src="/vicePresident.webp"
                    alt="Vivek Kataria"
                    className="w-full h-full object-cover object-top"
                    loading="lazy" decoding="async" />
                </div>
              </div>

              {/* Name and Title */}
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-display mb-2">
                Vivek Kataria
              </h3>
              <div className="w-16 h-[2px] bg-black mb-4"></div>
              <p className="text-xs md:text-sm text-gray-700 tracking-widest uppercase font-medium font-sans">
                Vice President & Business Head
              </p>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default About;
