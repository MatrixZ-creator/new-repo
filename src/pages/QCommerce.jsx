import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const partners = [
  { name: 'Instamart', url: 'https://www.swiggy.com/instamart', color: 'from-[#FF6D2E]/10 to-[#FF6D2E]/20', badge: 'bg-[#FF6D2E] text-white', hoverColor: 'group-hover:bg-[#FF6D2E]/30' },
  { name: 'Blinkit', url: 'https://blinkit.com/', color: 'from-[#F7EC13]/10 to-[#F7EC13]/25', badge: 'bg-[#F7EC13] text-brand-navy-dark', hoverColor: 'group-hover:bg-[#F7EC13]/40' },
  { name: 'Zepto', url: 'https://www.zeptonow.com/', color: 'from-[#5C2D91]/10 to-[#5C2D91]/20', badge: 'bg-[#5C2D91] text-white', hoverColor: 'group-hover:bg-[#5C2D91]/30' },
  { name: 'JioMart', url: 'https://www.jiomart.com/', color: 'from-[#0078AD]/10 to-[#0078AD]/20', badge: 'bg-[#0078AD] text-white', hoverColor: 'group-hover:bg-[#0078AD]/30' }
];

const QCommerce = () => {
  // Staggered loading animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="bg-brand-yellow min-h-screen py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 font-sans relative overflow-hidden">
      {styleTag}

      {/* Playful background blobs */}
      <div className="absolute top-24 right-10 w-32 h-32 bg-brand-orange/20 rounded-full blur-2xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-brand-navy/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}></div>

      <motion.div
        className="w-full relative z-10 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Header matching Careers page */}
        <motion.div variants={itemVariants} className="text-center mb-8 max-w-full">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-brand-navy-dark uppercase tracking-tight mb-2">
            Quick Commerce
          </h1>
          <p className="text-xs sm:text-sm md:text-base font-medium text-brand-navy-dark/80 mb-8 max-w-xl mx-auto leading-relaxed">
            Craving the crunch right now? Get Funflips delivered to your doorstep in 10 minutes flat via our quick commerce partners.
          </p>
        </motion.div>

        {/* Partners Grid */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 w-full"
        >
          {partners.map((partner) => (
            <a 
              key={partner.name} 
              href={partner.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white rounded-[2rem] p-8 border border-brand-beige-dark shadow-xl flex flex-col items-center justify-between min-h-[320px] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group relative overflow-hidden"
            >
              {/* Decorative inner corner blob */}
              <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full bg-gradient-to-br ${partner.color} blur-lg group-hover:scale-150 transform-gpu transition-transform duration-500`}></div>
              
              <div className="flex flex-col items-center w-full z-10">
                <div className={`w-20 h-20 bg-brand-beige rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transform-gpu transition-transform shadow-inner ${partner.hoverColor}`}>
                   {/* Styled Partner Logo Icon Badge */}
                   <span className="font-display font-black text-brand-navy-dark text-center leading-none text-xs px-2">
                     {partner.name}
                   </span>
                </div>
                
                <h3 className="text-2xl font-display font-bold text-brand-navy-dark text-center">
                  {partner.name}
                </h3>
              </div>

              <div className="w-full mt-6 z-10 flex flex-col items-center">
                <span className="text-brand-orange font-extrabold text-sm uppercase tracking-wider group-hover:underline flex items-center gap-1.5">
                  Order Now <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </span>
                <span className={`text-[10px] font-bold font-sans uppercase tracking-widest px-3 py-1 rounded-full mt-3 shadow-sm border border-white/40 ${partner.badge}`}>
                  10 Min Shop
                </span>
              </div>
            </a>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

// CSS style block helper
const styleTag = (
  <style>{`
    @keyframes bounceSlow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }
    .animate-bounce-slow {
      animation: bounceSlow 3s ease-in-out infinite;
    }
  `}</style>
);

export default QCommerce;
