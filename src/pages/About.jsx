import { motion } from 'framer-motion';
import { Sparkles, Heart, ShieldCheck } from 'lucide-react';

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

  // Leadership team details (4 leadership slots)
  const leaders = [
    {
      name: "Shri Vivek Kataria",
      title: "Vice President & Business Head",
      image: "/vicePresident.webp",
      accentColor: "#fce000",
    },
    {
      name: "Shri Vikram Kumar",
      title: "Manager",
      image: "",
      accentColor: "#fce000",
    },
    {
      name: "Shri Amit Gupta",
      title: "Chief Financial Officer",
      image: "",
      accentColor: "#fce000",
    },
    {
      name: "Shri Gopal Sharma",
      title: "Company Secretary",
      image: "",
      accentColor: "#fce000",
    },
  ];

  // Board of Directors details (4 director slots)
  const directors = [
    {
      name: "Shri Amar Singh Mehta",
      title: "Director",
      image: "",
      accentColor: "#fce000",
    },
    {
      name: "Shri Shailendra Chouksey",
      title: "Director",
      image: "",
      accentColor: "#fce000",
    },
    {
      name: "Shri Chaitanya Hari Singhania",
      title: "Independent Director",
      image: "",
      accentColor: "#fce000",
    },
    {
      name: "Shri Partha Biswas",
      title: "Non-Executive Director",
      image: "",
      accentColor: "#fce000",
    },
  ];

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
        {/* Dark Purple Who We Are Section */}
        <motion.div
          variants={itemVariants}
          className="w-full pt-24 sm:pt-28 md:pt-32 pb-14 sm:pb-20 md:pb-24 px-4 sm:px-6 md:px-12 lg:px-16 mb-12 sm:mb-16 bg-gradient-to-br from-[#1b0833] via-[#2D0B5A] to-[#17052c] text-white relative overflow-hidden shadow-2xl border-b border-white/10"
        >
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 lg:gap-14">
            
            {/* Left: Image */}
            <div className="w-full lg:w-5/12 flex justify-center">
              <div className="relative group overflow-hidden rounded-3xl border-3 border-brand-yellow/80 shadow-[0_0_25px_rgba(242,200,17,0.2)] transition-transform duration-500 hover:scale-[1.02] max-w-sm lg:max-w-md">
                <img
                  src="/who we are.jpeg"
                  alt="Who We Are"
                  className="w-full h-auto max-h-[360px] sm:max-h-[380px] object-cover rounded-2xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right: Content */}
            <div className="w-full lg:w-7/12 flex flex-col items-center lg:items-start text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-white tracking-wide uppercase mb-2 drop-shadow-md">
                Who We Are
              </h2>
              <div className="w-14 h-1 bg-gradient-to-r from-brand-orange to-brand-yellow rounded-full mb-4"></div>

              <p className="text-base sm:text-lg text-white/95 font-sans font-normal leading-relaxed mb-4 drop-shadow-sm">
                Fun Flips is a part of the <span className="text-brand-yellow font-bold">JK Organisation</span>, a diversified Indian conglomerate with a legacy of over 125 years of entrepreneurship and trust. Over this journey, the group has built strong businesses across sectors while keeping quality, integrity and long-term relationships at the core.
              </p>

              <p className="text-base sm:text-lg text-white/80 font-sans font-normal leading-relaxed drop-shadow-sm">
                Drawing from this heritage, Fun Flips blends bold flavours, light textures and reliable quality in every pack, creating snacks that fit every small hunger moment. From corn puffs and rings to fun new formats, the brand continues to innovate with vibrant designs and playful flavours, staying true to its promise of joyful, anytime snacking for all ages.
              </p>
            </div>

          </div>
        </motion.div>

        {/* Vision & Mission Container */}
        <div className="px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto w-full">

          {/* Vision Section */}
          <motion.div
            variants={itemVariants}
            className="mb-12 md:mb-16 py-2 relative group select-none"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
              <div className="w-full md:w-7/12 text-center md:text-left">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-brand-orange tracking-wide mb-2">
                  OUR VISION
                </h2>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-bold text-brand-navy-dark mb-3">
                  Spreading Smiles Across Generations
                </h3>
                <div className="w-14 h-1 bg-brand-yellow mx-auto md:mx-0 rounded-full mb-4"></div>
                <p className="text-base sm:text-lg font-sans font-normal text-gray-700 leading-relaxed max-w-xl">
                  To deliver value to customers, be profitable, and drive leadership in core markets while expanding product portfolio and strengthening brand communication.
                </p>
              </div>

              <div className="w-full md:w-5/12 flex justify-center">
                <img
                  src="/Vision.webp"
                  alt="Our Vision"
                  className="w-full max-w-xs md:max-w-sm h-auto object-contain rounded-2xl drop-shadow-lg transform group-hover:scale-103 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            variants={itemVariants}
            className="mb-12 md:mb-16 py-2 relative group select-none"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
              <div className="w-full md:w-5/12 flex justify-center">
                <img
                  src="/mission_hero.webp"
                  alt="Our Mission"
                  className="w-full max-w-xs md:max-w-sm h-auto object-contain rounded-2xl drop-shadow-lg transform group-hover:scale-103 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="w-full md:w-7/12 text-center md:text-left">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-brand-orange tracking-wide mb-2">
                  OUR MISSION
                </h2>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-bold text-brand-navy-dark mb-3">
                  Crafting Pure Delicious Joy
                </h3>
                <div className="w-14 h-1 bg-brand-orange mx-auto md:mx-0 rounded-full mb-4"></div>
                <p className="text-base sm:text-lg font-sans font-normal text-gray-700 leading-relaxed max-w-xl">
                  To reach the masses and provide them high-quality ready-to-eat snacks at affordable prices using modern, innovative processes and premium ingredients.
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* FULL-WIDTH CORE VALUES SECTION - Complete width of display, warm brand yellow background (not blue), frameless (no box), non-bold text */}
        <motion.div
          variants={itemVariants}
          className="w-full my-16 md:my-20 py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-brand-yellow text-brand-navy-dark relative overflow-hidden shadow-sm"
        >
          {/* Ambient subtle background glows */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <span className="text-brand-orange text-xs md:text-sm font-black uppercase tracking-widest block mb-2">
              Guiding Principles
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-brand-navy-dark mb-14 tracking-wide">
              Core Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14 text-center">
              
              {/* Value 1: Integrity */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-white/40 border border-white/60 flex items-center justify-center mb-5 text-brand-navy-dark shadow-sm">
                  <ShieldCheck className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="text-2xl md:text-3xl font-sans font-semibold text-brand-navy-dark mb-3">
                  Integrity
                </h3>
                <p className="text-base md:text-lg font-sans font-normal text-brand-navy-dark/90 leading-relaxed max-w-xs">
                  Honesty, fairness, openness & trust.
                </p>
              </div>

              {/* Value 2: Excellence */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-white/40 border border-white/60 flex items-center justify-center mb-5 text-brand-navy-dark shadow-sm">
                  <Sparkles className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="text-2xl md:text-3xl font-sans font-semibold text-brand-navy-dark mb-3">
                  Excellence
                </h3>
                <p className="text-base md:text-lg font-sans font-normal text-brand-navy-dark/90 leading-relaxed max-w-xs">
                  Continuous improvement & high standards.
                </p>
              </div>

              {/* Value 3: People */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-white/40 border border-white/60 flex items-center justify-center mb-5 text-brand-navy-dark shadow-sm">
                  <Heart className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="text-2xl md:text-3xl font-sans font-semibold text-brand-navy-dark mb-3">
                  People
                </h3>
                <p className="text-base md:text-lg font-sans font-normal text-brand-navy-dark/90 leading-relaxed max-w-xs">
                  Caring for people and building strong teams.
                </p>
              </div>

            </div>
          </div>
        </motion.div>

        {/* World-Class Manufacturing Section */}
        <motion.div
          variants={itemVariants}
          className="my-16 md:my-24 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto w-full select-none"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
            
            {/* Left: Content & Mnemonics */}
            <div className="w-full lg:w-7/12 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-brand-orange tracking-wide mb-3">
                Inside Our World-Class Manufacturing
              </h2>
              <div className="w-16 h-1.5 bg-brand-yellow mx-auto lg:mx-0 rounded-full mb-6"></div>

              <p className="text-base sm:text-lg font-sans font-normal text-gray-700 leading-relaxed mb-8">
                Fun Flips’ state-of-the-art manufacturing facility is built to deliver consistent quality at scale, with an installed capacity of 1,300 MT per month. Powered by 100% solar energy and backed by ISO-certified processes, the plant combines advanced technology with stringent quality checks to ensure every pack meets high standards of safety, taste, and freshness.
              </p>
            </div>

            {/* Right: Factory Image */}
            <div className="w-full lg:w-5/12 flex justify-center">
              <div className="relative group overflow-hidden rounded-3xl border-4 border-white shadow-xl max-w-md w-full">
                <img
                  src="/factory3.jpg"
                  alt="Inside Our World-Class Manufacturing"
                  className="w-full h-auto max-h-[380px] object-cover rounded-2xl transform group-hover:scale-103 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

          </div>
        </motion.div>

        {/* Leadership & Directors Container */}
        <div className="px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto w-full">

          {/* Board of Directors Section */}
          <motion.div variants={itemVariants} className="mb-20">
            <div className="text-center mb-12">
              <span className="text-brand-orange text-xs font-black uppercase tracking-widest block mb-2">Governance & Excellence</span>
              <h2 className="text-3xl md:text-5xl font-sans font-bold text-brand-navy-dark tracking-wide">
                Board of Directors
              </h2>
              <div className="w-16 h-1.5 bg-brand-orange mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
              {directors.map((director, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  className="flex flex-col items-center text-center p-2 transition-all duration-300 group select-none"
                >
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-4 bg-white border-4 border-brand-orange/80 shadow-xl group-hover:scale-105 group-hover:border-brand-yellow transition-all duration-300 flex items-center justify-center relative">
                    {director.image ? (
                      <img src={director.image} alt={director.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-brand-navy font-sans font-bold text-2xl bg-brand-orange/20">
                        JKO
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold font-sans text-brand-navy-dark mb-1">{director.name}</h3>
                  <p className="text-xs md:text-sm font-medium text-gray-600">{director.title}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Leadership Team Section */}
          <motion.div variants={itemVariants}>
            <div className="text-center mb-12">
              <span className="text-brand-orange text-xs font-black uppercase tracking-widest block mb-2">Guided by Visionaries</span>
              <h2 className="text-3xl md:text-5xl font-sans font-bold text-brand-navy-dark tracking-wide">
                Leadership Team
              </h2>
              <div className="w-16 h-1.5 bg-brand-yellow mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
              {leaders.map((leader, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  className="flex flex-col items-center text-center p-2 transition-all duration-300 group select-none"
                >
                  <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden mb-4 bg-white border-4 border-brand-yellow/80 shadow-xl group-hover:scale-105 group-hover:border-brand-orange transition-all duration-300 flex items-center justify-center relative">
                    {leader.image ? (
                      <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-brand-navy font-sans font-bold text-3xl bg-brand-yellow/20">
                        FF
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold font-sans text-brand-navy-dark mb-1">{leader.name}</h3>
                  <p className="text-sm md:text-base font-semibold text-brand-orange">{leader.title}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default About;
