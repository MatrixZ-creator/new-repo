import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const About = () => {
  const aboutSwiperRef = useRef(null);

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

  const bannerSlides = [
    { src: '/about-1.jpeg', alt: 'Fun Flips About Us Banner 1' },
    { src: '/about-2.jpeg', alt: 'Fun Flips About Us Banner 2' },
    { src: '/about-3.jpeg', alt: 'Fun Flips About Us Banner 3' },
  ];

  // Board of Directors details
  const directors = [
    {
      name: "Shri Amar Singh Mehta",
      title: "Director",
      image: "",
      initials: "JKO",
    },
    {
      name: "Shri Shailendra Chouksey",
      title: "Director",
      image: "",
      initials: "JKO",
    },
    {
      name: "Shri Chaitanya Hari Singhania",
      title: "Director",
      image: "",
      initials: "JKO",
    },
    {
      name: "Shri Partha Biswas",
      title: "Director",
      image: "",
      initials: "JKO",
    },
  ];

  // Leadership team details
  const leaders = [
    {
      name: "Shri Vivek Kataria",
      title: "Vice President & Business Head",
      image: "/vicePresident.webp",
      initials: "VK",
    },
    {
      name: "Shri Vikram Kumar",
      title: "Plant Head",
      image: "",
      initials: "VK",
    },
    {
      name: "Shri Amit Kumar",
      title: "Chief Financial Officer",
      image: "",
      initials: "AG",
    },
    {
      name: "Shri Harpreet Singh Plaha",
      title: "Sales Head",
      image: "",
      initials: "GS",
    },
  ];

  return (
    <div className="bg-brand-beige min-h-screen pb-12 font-sans overflow-hidden relative">
      <motion.div
        className="w-full relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ========================================== */}
        {/* TOP BANNER SLIDER (about-1, about-2, about-3) */}
        {/* ========================================== */}
        <motion.div variants={itemVariants} className="w-full pt-0 select-none relative group bg-brand-beige">
          <style>{`
            .about-swiper .swiper-pagination {
              bottom: 16px !important;
            }
            .about-swiper .swiper-pagination-bullet {
              background: rgba(255, 255, 255, 0.6) !important;
              width: 8px !important;
              height: 8px !important;
              opacity: 1 !important;
              transition: all 0.3s ease !important;
              margin: 0 4px !important;
            }
            .about-swiper .swiper-pagination-bullet-active {
              background: #F2C811 !important;
              width: 28px !important;
              border-radius: 9999px !important;
            }
          `}</style>
          
          <div className="w-full relative overflow-hidden shadow-md">
            {/* Top subtle dark gradient overlay for maximum header text legibility */}
            <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/70 via-black/30 to-transparent z-10 pointer-events-none" />

            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{ clickable: true }}
              onBeforeInit={(swiper) => {
                aboutSwiperRef.current = swiper;
              }}
              className="w-full h-full about-swiper"
            >
              {bannerSlides.map((slide, index) => (
                <SwiperSlide key={index} className="w-full">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-auto max-h-[480px] sm:max-h-[550px] md:max-h-[620px] object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Left Arrow */}
            <button
              onClick={() => aboutSwiperRef.current?.slidePrev()}
              className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 z-10 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={() => aboutSwiperRef.current?.slideNext()}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 z-10 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>

        {/* ========================================== */}
        {/* 1. HERO SECTION: WHO WE ARE (Deep Purple)   */}
        {/* ========================================== */}
        <motion.div
          variants={itemVariants}
          className="w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-[#1b0833] via-[#2D0B5A] to-[#210747] text-white relative overflow-hidden shadow-xl flex flex-col justify-center items-center"
        >
          {/* Subtle background glow elements */}
          <div className="absolute top-1/3 left-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute top-1/2 right-10 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-6xl lg:max-w-7xl mx-auto flex flex-col items-center justify-center text-center my-auto w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-white tracking-wide uppercase mb-2 drop-shadow-md">
              WHO WE ARE
            </h1>
            <div className="w-16 h-1.5 bg-brand-yellow rounded-full mb-3 sm:mb-4"></div>

            <div className="space-y-3 text-center text-base sm:text-lg md:text-xl text-white/95 font-sans font-normal leading-relaxed max-w-5xl lg:max-w-6xl mb-4 sm:mb-5 drop-shadow-sm px-4 sm:px-6">
              <p>
                Fun Flips is a part of the <span className="text-brand-yellow font-bold">JK Organisation</span>, a diversified Indian conglomerate with a legacy of over 140 years of entrepreneurship and trust. Over this journey, the group has built strong businesses across sectors while keeping quality, integrity and long-term relationships at the core.
              </p>
              <p className="text-white/85">
                Drawing from this heritage, Fun Flips blends bold flavours, light textures and reliable quality in every pack, creating snacks that fit every small hunger moment. From corn puffs and rings to fun new formats, the brand continues to innovate with vibrant designs and playful flavours, staying true to its promise of joyful, anytime snacking for all ages.
              </p>
            </div>

            {/* Official About Us Snack Showcase Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-4xl flex justify-center items-center mx-auto text-center pt-1"
            >
              <img
                src="/abouts us.png"
                alt="Fun Flips Product Range"
                className="w-full max-h-56 sm:max-h-64 md:max-h-72 lg:max-h-80 object-contain mx-auto drop-shadow-[0_15px_25px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* ========================================== */}
        {/* 2. VISION & MISSION SECTION (Two White Cards) */}
        {/* ========================================== */}
        <motion.div
          variants={itemVariants}
          className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-16 max-w-7xl mx-auto w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            
            {/* Our Vision Card */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-brand-beige-dark/60 flex flex-col items-center text-center"
            >
              <h2 className="text-2xl sm:text-3xl font-sans font-bold text-brand-navy-dark mb-6">
                Our Vision
              </h2>

              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 rounded-full overflow-hidden border-4 border-gray-100 shadow-md mb-6 relative group flex-shrink-0">
                <img
                  src="/Vision.webp"
                  alt="Our Vision - Spreading Smiles"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-brand-navy-dark mb-3">
                Spreading Smiles...
              </h3>

              <p className="text-gray-600 font-sans text-base sm:text-lg leading-relaxed max-w-md">
                To deliver value to customers, be profitable, and drive leadership in core markets while expanding product portfolio and strengthening brand communication.
              </p>
            </motion.div>

            {/* Our Mission Card */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-brand-beige-dark/60 flex flex-col items-center text-center"
            >
              <h2 className="text-2xl sm:text-3xl font-sans font-bold text-brand-navy-dark mb-6">
                Our Mission
              </h2>

              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 rounded-full overflow-hidden border-4 border-gray-100 shadow-md mb-6 relative group flex-shrink-0">
                <img
                  src="/mission_hero.webp"
                  alt="Our Mission - Crafting Pure Delicious Joy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-brand-navy-dark mb-3">
                Crafting Pure Delicious Joy
              </h3>

              <p className="text-gray-600 font-sans text-base sm:text-lg leading-relaxed max-w-md">
                To reach the masses and provide them high-quality ready-to-eat snacks at affordable prices using modern, innovative processes and premium ingredients.
              </p>
            </motion.div>

          </div>
        </motion.div>

        {/* ========================================== */}
        {/* 3. WORLD-CLASS MANUFACTURING SECTION       */}
        {/* ========================================== */}
        <motion.div
          variants={itemVariants}
          className="relative w-full min-h-[420px] md:min-h-[500px] flex items-center justify-end overflow-hidden my-8 sm:my-14"
        >
          {/* Background Factory Photo */}
          <img
            src="/factory3.jpeg"
            alt="Inside Our World-Class Manufacturing Facility"
            className="w-full h-full object-cover absolute inset-0"
            loading="lazy"
          />

          {/* Dark Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/40"></div>

          {/* Floating Dark Purple Glass Box (Top/Right aligned on desktop, centered on mobile) */}
          <div className="relative z-10 w-full max-w-xl mx-4 sm:mx-6 md:mr-16 my-8 bg-[#2D0B5A]/85 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-2xl border border-white/20 text-white shadow-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-extrabold text-white mb-4 leading-tight">
              Inside Our World-Class Manufacturing
            </h2>

            <p className="text-white/95 font-sans text-base sm:text-lg leading-relaxed">
              Fun Flips’ state-of-the-art manufacturing facility is built to deliver consistent quality at scale, with an installed capacity of 1,300 MT per month. Powered by 100% solar energy and backed by ISO-certified processes, the plant combines advanced technology with stringent quality checks to ensure every pack meets high standards of safety, taste, and freshness.
            </p>
          </div>
        </motion.div>

        {/* ========================================== */}
        {/* 4. GUIDING PRINCIPLES / CORE VALUES SECTION */}
        {/* ========================================== */}
        <motion.div
          variants={itemVariants}
          className="w-full bg-brand-yellow py-14 sm:py-18 md:py-20 px-4 sm:px-6 md:px-12 my-8 sm:my-14 shadow-inner text-brand-navy-dark"
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-brand-navy-dark text-center mb-10 sm:mb-14 tracking-wide">
              Guiding Principles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
              
              {/* Integrity */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1b0833] flex items-center justify-center text-brand-yellow shadow-lg mb-5 transform transition-transform duration-300 hover:scale-110">
                  <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-brand-yellow" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-sans font-bold text-brand-navy-dark mb-2">
                  Integrity
                </h3>
                <p className="text-brand-navy-dark/90 font-sans text-base sm:text-lg max-w-xs mx-auto leading-relaxed">
                  Honesty, fairness, openness & trust in all our endeavors and business relationships.
                </p>
              </div>

              {/* Excellence */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1b0833] flex items-center justify-center text-brand-yellow shadow-lg mb-5 transform transition-transform duration-300 hover:scale-110">
                  <Award className="w-8 h-8 sm:w-10 sm:h-10 text-brand-yellow" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-sans font-bold text-brand-navy-dark mb-2">
                  Excellence
                </h3>
                <p className="text-brand-navy-dark/90 font-sans text-base sm:text-lg max-w-xs mx-auto leading-relaxed">
                  Continuous improvement, high standards, and a passion for crafting perfection.
                </p>
              </div>

              {/* People */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1b0833] flex items-center justify-center text-brand-yellow shadow-lg mb-5 transform transition-transform duration-300 hover:scale-110">
                  <Users className="w-8 h-8 sm:w-10 sm:h-10 text-brand-yellow" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-sans font-bold text-brand-navy-dark mb-2">
                  People
                </h3>
                <p className="text-brand-navy-dark/90 font-sans text-base sm:text-lg max-w-xs mx-auto leading-relaxed">
                  Caring for people, fostering teamwork, and building empowering long-term relationships.
                </p>
              </div>

            </div>
          </div>
        </motion.div>

        {/* ========================================== */}
        {/* 5. BOARD OF DIRECTORS SECTION              */}
        {/* ========================================== */}
        <motion.div
          variants={itemVariants}
          className="pt-12 sm:pt-16 pb-6 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto w-full select-none"
        >
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-brand-navy-dark tracking-wide">
              Board of Directors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
            {directors.map((director, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden mb-4 bg-[#FDE8D0] border-4 border-brand-orange/80 shadow-xl group-hover:scale-105 transition-all duration-300 flex items-center justify-center relative">
                  {director.image ? (
                    <img src={director.image} alt={director.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-navy-dark font-sans font-extrabold text-2xl sm:text-3xl">
                      {director.initials}
                    </div>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-sans text-brand-navy-dark mb-1">
                  {director.name}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-gray-600">
                  {director.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ========================================== */}
        {/* 6. LEADERSHIP TEAM SECTION                */}
        {/* ========================================== */}
        <motion.div
          variants={itemVariants}
          className="py-14 sm:py-18 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto w-full"
        >
          <div className="text-center mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-brand-navy-dark tracking-wide">
              Leadership Team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
            {leaders.map((leader, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="flex flex-col items-center text-center group select-none"
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden mb-4 bg-white border-4 border-white shadow-xl group-hover:scale-105 transition-all duration-300 flex items-center justify-center relative">
                  {leader.image ? (
                    <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-navy-dark font-sans font-bold text-2xl sm:text-3xl bg-brand-yellow/30">
                      {leader.initials}
                    </div>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-sans text-brand-navy-dark mb-1">
                  {leader.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-brand-orange">
                  {leader.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default About;
