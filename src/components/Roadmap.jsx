import { Flag, FlagTriangleRight, Factory, Sparkles, Heart, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const milestones = [
  {
    years: "1983",
    description: "Journey of Iconic brand started.",
    icon: FlagTriangleRight,
    blobClass: 'bg-red-500/20 group-hover/roadmap:bg-red-500/40',
    textGradient: 'from-red-600 to-brand-orange',
    iconColor: 'text-red-500',
    x: 200,
    y: 60,
    position: 'below',
  },
  {
    years: "2000",
    description: "Set up a manufacturing unit in Ghaziabad.",
    icon: Factory,
    blobClass: 'bg-brand-orange/20 group-hover/roadmap:bg-brand-orange/40',
    textGradient: 'from-brand-orange to-brand-yellow',
    iconColor: 'text-brand-orange',
    x: 600,
    y: 60,
    position: 'below',
  },
  {
    years: "2003",
    description: "Introduced Rings & Tango.",
    image: '/fun-oz.png',
    image2: '/fun-oz1.png',
    blobClass: 'bg-brand-blue/20 group-hover/roadmap:bg-brand-blue/40',
    textGradient: 'from-brand-blue to-brand-navy',
    iconColor: 'text-brand-blue',
    x: 1000,
    y: 60,
    position: 'below',
  },
  {
    years: "2013",
    description: "Introduced chips.",
    image: '/old_saltChips.png',
    blobClass: 'bg-green-500/20 group-hover/roadmap:bg-green-500/40',
    textGradient: 'from-green-600 to-brand-yellow',
    iconColor: 'text-green-600',
    x: 1000,
    y: 250,
    position: 'below',
  },
  {
    years: "2019",
    description: "Acquired by JKO.",
    image: '/jk logo.png',
    blobClass: 'bg-purple-500/20 group-hover/roadmap:bg-purple-500/40',
    textGradient: 'from-purple-600 to-brand-navy',
    iconColor: 'text-purple-600',
    x: 600,
    y: 250,
    position: 'below',
  },
  {
    years: "2020",
    description: "Set up a Plant in Ghaziabad & Revamp the brand.",
    icon: Sparkles,
    blobClass: 'bg-brand-yellow/20 group-hover/roadmap:bg-brand-yellow/40',
    textGradient: 'from-brand-yellow to-brand-orange',
    iconColor: 'text-brand-yellow',
    x: 200,
    y: 250,
    position: 'below',
  },
  {
    years: "2021",
    description: "Launched most loved flavour Mocktail.",
    image:'Rings Pack Rs. 5 (Mocktail).png',
    blobClass: 'bg-pink-500/20 group-hover/roadmap:bg-pink-500/40',
    textGradient: 'from-pink-600 to-red-500',
    iconColor: 'text-pink-600',
    x: 200,
    y: 470,
    position: 'below',
  },
  {
    years: "2022",
    description: "Launched Exotic Flavours.",
    icon: Flame,
    blobClass: 'bg-brand-orange/20 group-hover/roadmap:bg-brand-orange/40',
    textGradient: 'from-brand-orange to-red-600',
    iconColor: 'text-brand-orange',
    x: 600,
    y: 470,
    position: 'below',
  },
  {
    years: "2025",
    description: "Launched Pipes & Ghost Puffs.",
    icon: Flag,
    blobClass: 'bg-brand-blue/20 group-hover/roadmap:bg-brand-blue/40',
    textGradient: 'from-brand-blue to-purple-600',
    iconColor: 'text-brand-blue',
    x: 1000,
    y: 470,
    position: 'below',
  }
];

const desktopPath = "M 200,60 Q 400,30 600,60 Q 800,90 1000,60 C 1120,60 1120,250 1000,250 Q 800,280 600,250 Q 400,220 200,250 C 80,250 80,470 200,470 Q 400,440 600,470 Q 800,500 1000,470";
const tabletPath = "M 200,0 Q 160,75 200,150 Q 240,225 200,300 Q 160,375 200,450 Q 240,525 200,600 Q 160,675 200,750 Q 240,825 200,900 Q 160,975 200,1050 Q 240,1125 200,1200 Q 160,1275 200,1350";
const mobilePath = "M 50,0 Q 25,75 50,150 Q 75,225 50,300 Q 25,375 50,450 Q 75,525 50,600 Q 25,675 50,750 Q 75,825 50,900 Q 25,975 50,1050 Q 75,1125 50,1200 Q 25,1275 50,1350";

const Roadmap = () => {
  return (
    <section className="pt-12 pb-4 md:pt-16 md:pb-6 bg-brand-beige relative overflow-hidden border-t border-brand-beige-dark group/roadmap">
      {/* Title section styling */}
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-24 relative z-10 mb-12 lg:mb-12">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-yellow tracking-wider">
            Our Journey
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto mt-4 rounded-full"></div>
        </div>
      </div>

      {/* Main Roadmap Container */}
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-24 relative z-10">

        
        {/* ========================================================================= */}
        {/* DESKTOP VIEW (w >= 1024px) - Custom Wavy S-Curve Grid Timeline            */}
        {/* ========================================================================= */}
        <div className="hidden lg:block relative w-full aspect-[1200/630] max-w-7xl mx-auto">
          
          {/* SVG Wavy Path Background */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <svg viewBox="0 0 1200 630" className="w-full h-full" fill="none">
              <defs>
                <linearGradient id="curve-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF8A00" />
                  <stop offset="50%" stopColor="#F2C811" />
                  <stop offset="100%" stopColor="#00A8FF" />
                </linearGradient>
                <filter id="glow-desktop" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Behind-track grey line for depth */}
              <path
                d={desktopPath}
                stroke="#E2D9C8"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Colored gradient track */}
              <path
                d={desktopPath}
                stroke="url(#curve-gradient)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Dashed white center line for roadway aesthetic */}
              <path
                d={desktopPath}
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="8 6"
                strokeLinecap="round"
                className="opacity-75"
              />

              {/* Traveling animated glowing dots along the path */}
              <circle r="7" fill="#FF8A00" filter="url(#glow-desktop)">
                <animateMotion dur="16s" repeatCount="indefinite" path={desktopPath} />
              </circle>
              <circle r="5" fill="#00A8FF" filter="url(#glow-desktop)">
                <animateMotion dur="16s" begin="5s" repeatCount="indefinite" path={desktopPath} />
              </circle>
              <circle r="6" fill="#F2C811" filter="url(#glow-desktop)">
                <animateMotion dur="16s" begin="10s" repeatCount="indefinite" path={desktopPath} />
              </circle>
            </svg>
          </div>

          {/* HTML Milestone Cards Overlaid Precisely on Path Coordinates */}
          {milestones.map((milestone, index) => {
            const isAbove = milestone.position === 'above';
            return (
              <div 
                key={index}
                className="absolute z-10"
                style={{
                  left: `${(milestone.x / 1200) * 100}%`,
                  top: `${(milestone.y / 630) * 100}%`,
                }}
              >


                {/* Outer Relative Wrapper for centering */}
                <div className="relative w-0 h-0 flex items-center justify-center">
                  
                  {/* Backdrop glowing background circle */}
                  <div className={`absolute w-28 h-28 rounded-full blur-[25px] pointer-events-none transition-all duration-500 opacity-40 ${milestone.blobClass}`}></div>

                  {/* 1. Milestone Interactive Node (Centered on Curve coordinate) */}
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 100, delay: index * 0.05 }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    {milestone.image ? (
                      milestone.image2 ? (
                        <div className="relative w-20 h-20 flex items-center justify-center group/node">
                          {/* First Image */}
                          <div className="absolute w-14 h-14 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md transform -translate-x-3 -rotate-6 transition-all duration-500 group-hover/node:scale-105 group-hover/node:-rotate-12 group-hover/node:-translate-x-6 transform-gpu drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] overflow-hidden p-1 z-10 bg-white">
                            <img src={milestone.image} alt={milestone.years} className="w-full h-full object-contain" loading="lazy" decoding="async" />
                          </div>
                          {/* Second Image (Tangy Tomato at the side) */}
                          <div className="absolute w-14 h-14 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md transform translate-x-3 rotate-6 transition-all duration-500 group-hover/node:scale-110 group-hover/node:rotate-12 group-hover/node:translate-x-6 transform-gpu drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] overflow-hidden p-1 z-20 bg-white">
                            <img src={milestone.image2} alt={`${milestone.years} Tangy Tomato`} className="w-full h-full object-contain" loading="lazy" decoding="async" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md transform transition-transform duration-500 hover:scale-110 transform-gpu hover:rotate-3 drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] overflow-hidden p-1 bg-white">
                          <img src={milestone.image} alt={milestone.years} className="w-full h-full object-contain"  loading="lazy" decoding="async" />
                        </div>
                      )
                    ) : milestone.isBigIcon ? (
                      <div className="w-24 h-24 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-lg transform transition-transform duration-500 hover:scale-110 transform-gpu drop-shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
                        <milestone.icon className={`w-12 h-12 ${milestone.iconColor}`} strokeWidth={1.5} />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md transform transition-transform duration-500 hover:scale-110 transform-gpu hover:rotate-3 drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)]">
                        <milestone.icon className={`w-8 h-8 ${milestone.iconColor}`} strokeWidth={1.5} />
                      </div>
                    )}
                  </motion.div>

                  {/* 2. Text Information Card (Positioned Above or Below Node) */}
                  <motion.div
                    initial={{ opacity: 0, y: isAbove ? -15 : 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className={`absolute w-60 bg-white/95 border border-brand-beige-dark shadow-md p-3.5 rounded-2xl text-center flex flex-col items-center group transition-all duration-300 hover:shadow-lg hover:bg-white ${
                      isAbove ? 'bottom-[50px]' : 'top-[50px]'
                    }`}
                  >
                    {/* Vertical Connector Line linking card to the curve center */}
                    <div 
                      className={`absolute left-1/2 -translate-x-1/2 w-[2px] h-[50px] bg-gradient-to-b from-brand-navy/15 to-transparent pointer-events-none ${
                        isAbove ? 'top-full' : 'bottom-full rotate-180'
                      }`}
                    />
                    
                    <h3 className={`text-xl font-display font-black uppercase text-transparent bg-clip-text bg-gradient-to-r ${milestone.textGradient} mb-1 tracking-wide`}>
                      {milestone.years}
                    </h3>
                    <p className="text-xs text-brand-navy-dark font-extrabold font-sans leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>

                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* TABLET VIEW (768px <= w < 1024px) - Center wavy vertical curve             */}
        {/* ========================================================================= */}
        <div className="hidden md:block lg:hidden relative w-full h-[1400px] max-w-2xl mx-auto">
          
          {/* Vertical SVG Wavy Path */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <svg viewBox="0 0 400 1350" className="w-full h-full" fill="none">
              <defs>
                <linearGradient id="curve-gradient-vertical" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FF8A00" />
                  <stop offset="50%" stopColor="#F2C811" />
                  <stop offset="100%" stopColor="#00A8FF" />
                </linearGradient>
              </defs>
              <path d={tabletPath} stroke="#E2D9C8" strokeWidth="8" strokeLinecap="round" />
              <path d={tabletPath} stroke="url(#curve-gradient-vertical)" strokeWidth="4" strokeLinecap="round" />
              <path d={tabletPath} stroke="#ffffff" strokeWidth="1.5" strokeDasharray="6 5" strokeLinecap="round" />

              {/* Vertical animating dot */}
              <circle r="5" fill="#FF8A00">
                <animateMotion dur="12s" repeatCount="indefinite" path={tabletPath} />
              </circle>
            </svg>
          </div>

          {/* HTML Nodes stacked along the Center-Wavy Curve */}
          {milestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            const nodeX = isEven ? 45 : 55; // 45% (x=180) or 55% (x=220) of viewBox 400
            const nodeY = ((75 + index * 150) / 1350) * 100;

            return (
              <div 
                key={index}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${nodeX}%`,
                  top: `${nodeY}%`
                }}
              >
                <div className="relative flex items-center justify-center">
                  
                  {/* Backdrop glowing background circle */}
                  <div className={`absolute w-20 h-20 rounded-full blur-[20px] pointer-events-none opacity-40 ${milestone.blobClass}`}></div>

                  {/* Icon Node */}
                  <div className="relative z-10">
                    {milestone.image ? (
                      milestone.image2 ? (
                        <div className="relative w-18 h-18 flex items-center justify-center group/node">
                          <div className="absolute w-12 h-12 rounded-xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md transform -translate-x-2.5 -rotate-6 transition-all duration-500 group-hover/node:scale-105 group-hover/node:-rotate-12 group-hover/node:-translate-x-5 overflow-hidden p-1 z-10 bg-white">
                            <img src={milestone.image} alt={milestone.years} className="w-full h-full object-contain" loading="lazy" decoding="async" />
                          </div>
                          <div className="absolute w-12 h-12 rounded-xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md transform translate-x-2.5 rotate-6 transition-all duration-500 group-hover/node:scale-110 group-hover/node:rotate-12 group-hover/node:translate-x-5 overflow-hidden p-1 z-20 bg-white">
                            <img src={milestone.image2} alt={`${milestone.years} Tangy Tomato`} className="w-full h-full object-contain" loading="lazy" decoding="async" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md overflow-hidden p-1">
                          <img src={milestone.image} alt={milestone.years} className="w-full h-full object-contain"  loading="lazy" decoding="async" />
                        </div>
                      )
                    ) : milestone.isBigIcon ? (
                      <div className="w-20 h-20 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-lg">
                        <milestone.icon className={`w-10 h-10 ${milestone.iconColor}`} strokeWidth={1.5} />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-white border-2 border-brand-beige-dark flex items-center justify-center shadow-md">
                        <milestone.icon className={`w-7 h-7 ${milestone.iconColor}`} strokeWidth={1.5} />
                      </div>
                    )}
                  </div>

                  {/* Alternating Card on Left or Right */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className={`absolute w-60 bg-white border border-brand-beige-dark shadow-sm p-3 rounded-xl ${
                      isEven 
                        ? 'right-16 text-right flex flex-col items-end' 
                        : 'left-16 text-left flex flex-col items-start'
                    }`}
                  >
                    <h3 className={`text-lg font-display font-black uppercase text-transparent bg-clip-text bg-gradient-to-r ${milestone.textGradient} mb-0.5`}>
                      {milestone.years}
                    </h3>
                    <p className="text-xs text-brand-navy-dark font-extrabold font-sans leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>

                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* MOBILE VIEW (w < 768px) - Left-aligned wavy vertical timeline              */}
        {/* ========================================================================= */}
        <div className="block md:hidden relative w-full h-[1400px] max-w-sm mx-auto">
          
          {/* Vertical SVG Wavy Path (Left Aligned) */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <svg viewBox="0 0 350 1350" className="w-full h-full" fill="none">
              <defs>
                <linearGradient id="curve-gradient-mobile" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FF8A00" />
                  <stop offset="50%" stopColor="#F2C811" />
                  <stop offset="100%" stopColor="#00A8FF" />
                </linearGradient>
              </defs>
              <path d={mobilePath} stroke="#E2D9C8" strokeWidth="6" strokeLinecap="round" />
              <path d={mobilePath} stroke="url(#curve-gradient-mobile)" strokeWidth="3" strokeLinecap="round" />
              <path d={mobilePath} stroke="#ffffff" strokeWidth="1" strokeDasharray="5 4" strokeLinecap="round" />

              {/* Mobile animating dot */}
              <circle r="4" fill="#FF8A00">
                <animateMotion dur="10s" repeatCount="indefinite" path={mobilePath} />
              </circle>
            </svg>
          </div>

          {/* HTML Nodes stacked along the Left-Wavy Curve */}
          {milestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            const nodeX = isEven ? 10 : 18.5; // 10% (x=35) or 18.5% (x=65) of viewBox 350
            const nodeY = ((75 + index * 150) / 1350) * 100;

            return (
              <div 
                key={index}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${nodeX}%`,
                  top: `${nodeY}%`
                }}
              >
                <div className="relative flex items-center justify-center">
                  
                  {/* Backdrop glowing background circle */}
                  <div className={`absolute w-16 h-16 rounded-full blur-[15px] pointer-events-none opacity-40 ${milestone.blobClass}`}></div>

                  {/* Icon Node */}
                  <div className="relative z-10">
                    {milestone.image ? (
                      milestone.image2 ? (
                        <div className="relative w-16 h-16 flex items-center justify-center group/node">
                          <div className="absolute w-10 h-10 rounded-lg bg-white border border-brand-beige-dark flex items-center justify-center shadow-md transform -translate-x-2 -rotate-6 transition-all duration-500 group-hover/node:scale-105 group-hover/node:-rotate-12 group-hover/node:-translate-x-4 overflow-hidden p-1 z-10 bg-white">
                            <img src={milestone.image} alt={milestone.years} className="w-full h-full object-contain" loading="lazy" decoding="async" />
                          </div>
                          <div className="absolute w-10 h-10 rounded-lg bg-white border border-brand-beige-dark flex items-center justify-center shadow-md transform translate-x-2 rotate-6 transition-all duration-500 group-hover/node:scale-110 group-hover/node:rotate-12 group-hover/node:translate-x-4 overflow-hidden p-1 z-20 bg-white">
                            <img src={milestone.image2} alt={`${milestone.years} Tangy Tomato`} className="w-full h-full object-contain" loading="lazy" decoding="async" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-white border border-brand-beige-dark flex items-center justify-center shadow-md overflow-hidden p-1">
                          <img src={milestone.image} alt={milestone.years} className="w-full h-full object-contain"  loading="lazy" decoding="async" />
                        </div>
                      )
                    ) : milestone.isBigIcon ? (
                      <div className="w-18 h-18 rounded-xl bg-white border border-brand-beige-dark flex items-center justify-center shadow-md">
                        <milestone.icon className={`w-9 h-9 ${milestone.iconColor}`} strokeWidth={1.5} />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-white border border-brand-beige-dark flex items-center justify-center shadow-md">
                        <milestone.icon className={`w-6 h-6 ${milestone.iconColor}`} strokeWidth={1.5} />
                      </div>
                    )}
                  </div>

                  {/* Card placed on the right of the node */}
                  <motion.div
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3 }}
                    className="absolute left-11 sm:left-14 w-[calc(100vw-100px)] max-w-[235px] bg-white border border-brand-beige-dark shadow-sm p-2.5 rounded-xl text-left flex flex-col items-start"
                  >
                    <h3 className={`text-base font-display font-black uppercase text-transparent bg-clip-text bg-gradient-to-r ${milestone.textGradient} mb-0.5`}>
                      {milestone.years}
                    </h3>
                    <p className="text-[11px] text-brand-navy-dark font-extrabold font-sans leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Roadmap;
