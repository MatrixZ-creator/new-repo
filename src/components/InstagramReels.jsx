import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Heart, MessageCircle, Send, MoreHorizontal, Volume2, VolumeX, Music, Play, X } from 'lucide-react';
import 'swiper/css';

const reelsData = [
  {
    id: 1,
    videoSrc: '/insta_reels_vedio/reel1.mp4',
    description: 'Every gift failed… until Ghost Puffs showed up. Turns out, all she wanted was spice! 🌶🔥 #GhostPuffs #SpicySnacks #FunFlips',
    likes: '12.4K',
    comments: '438'
  },
  {
    id: 2,
    videoSrc: '/insta_reels_vedio/reel2.mp4',
    description: 'Once a great man said, “Never stop chasing what you love.” And we choose Cheesy Pizza Puffs! 😌🍕 #CheesyPizza #SnackChasing #FunFlips',
    likes: '8.9K',
    comments: '212'
  },
  {
    id: 3,
    videoSrc: '/insta_reels_vedio/reel3.mp4',
    description: 'Passion in the air, Funflips in every bite! Games, laughs, and college students diving right in! 🎓✨ #IMTVibes #CollegeYouth #FunFlips',
    likes: '15.2K',
    comments: '589'
  },
  {
    id: 4,
    videoSrc: '/insta_reels_vedio/reel4.mp4',
    description: 'Some people need music to focus, others need coffee... but true snack lovers need a crunchy punch! 💻😋 #SnackTime #FocusMode #FunFlips',
    likes: '10.1K',
    comments: '345'
  },
  {
    id: 5,
    videoSrc: '/insta_reels_vedio/reel5.mp4',
    description: 'The season of colours is bringing flavours with it. From vibrant moments to crunchy munches! 🎨🌈 #SeasonOfFlavors #FunFlips',
    likes: '6.7K',
    comments: '184'
  },
  {
    id: 6,
    videoSrc: '/insta_reels_vedio/reel6.mp4',
    description: 'We’re all born to be fun! And sometimes forced to be everything else. Fun Flips brings you back to your fun self! 🚀🥳 #BornToBeFun #FunFlips',
    likes: '14.8K',
    comments: '601'
  }
];

const ReelCard = ({ reel, onOpenModal }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasLiked, setHasLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(reel.likes);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log('Autoplay play error:', err));
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handlePlayToggle = () => {
    if (onOpenModal) {
      onOpenModal(reel);
    }
  };

  const handleMuteToggle = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleLikeToggle = (e) => {
    e.stopPropagation();
    if (hasLiked) {
      setHasLiked(false);
      setLikesCount(reel.likes);
    } else {
      setHasLiked(true);
      // Simulate interactive likes increase
      const numericalLikes = parseFloat(reel.likes);
      setLikesCount((numericalLikes + 0.1).toFixed(1) + 'K');
    }
  };

  return (
    <div 
      className="relative rounded-3xl aspect-[9/16] overflow-hidden bg-black shadow-[0_15px_35px_rgba(0,0,0,0.25)] border-4 border-brand-navy/15 hover:border-brand-orange hover:scale-[1.01] transform-gpu transition-all duration-500 group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handlePlayToggle}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={reel.videoSrc}
        className="w-full h-full object-cover relative z-0"
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
      />

      {/* Dark overlay when paused */}
      {!isPlaying && (
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center transition-opacity duration-300 z-10">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transform scale-100 group-hover:scale-110 transform-gpu transition-transform duration-300">
            <Play className="w-8 h-8 fill-current ml-1" />
          </div>
          <span className="text-white/80 font-sans text-xs font-bold mt-3 uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            Click to watch
          </span>
        </div>
      )}

      {/* Reels Top Bar Overlay */}
      <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center text-white">
        <div className="flex items-center gap-1.5 drop-shadow-lg font-sans text-xs font-extrabold tracking-wider uppercase bg-black/30 px-3 py-1 rounded-full backdrop-blur-[2px]">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          Reels
        </div>
        <button
          onClick={handleMuteToggle}
          className="w-8 h-8 rounded-full bg-black/45 hover:bg-black/60 border border-white/10 flex items-center justify-center text-white transition-all duration-300 active:scale-90"
          aria-label={isMuted ? "Unmute reel" : "Mute reel"}
        >
          {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5 animate-pulse" />}
        </button>
      </div>

      {/* Reels Bottom Details Overlay */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 pt-16 z-20 text-white flex flex-col justify-end pointer-events-none">
        
        {/* User Profile info */}
        <a 
          href="https://www.instagram.com/funflipsofficial/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 mb-2 pointer-events-auto group/user hover:opacity-90 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full border border-white/20 bg-white p-0.5 flex items-center justify-center">
            <img 
              src="/funFlip(logo).webp" 
              alt="Fun Flips Logo" 
              className="w-full h-full object-contain"
              loading="lazy" decoding="async" />
          </div>
          <span className="font-bold text-xs tracking-wide text-white drop-shadow group-hover/user:underline">@funflips.in</span>
          <span className="text-[10px] bg-brand-blue/80 px-2 py-0.5 rounded font-black tracking-wider uppercase border border-white/10">Follow</span>
        </a>
        
        {/* Caption */}
        <p className="text-xs text-white/90 font-medium leading-relaxed line-clamp-2 mb-3 pr-8 drop-shadow">
          {reel.description}
        </p>

        {/* Music track row */}
        <div className="flex items-center gap-2 text-[10px] text-white/80 font-bold bg-white/15 py-1 px-3 rounded-full w-max max-w-[85%] backdrop-blur-[2px] overflow-hidden">
          <Music className="w-3 h-3 flex-shrink-0 animate-bounce text-brand-yellow" />
          <div className="overflow-hidden w-24 relative h-3.5">
            <span className="absolute animate-marquee-scroll truncate">
              Original Audio • funflips.in
            </span>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons Overlay (Instagram Right side) */}
      <div className="absolute right-3 bottom-16 z-20 flex flex-col gap-4.5 items-center text-white pointer-events-auto">
        
        {/* Like Button */}
        <button 
          onClick={handleLikeToggle}
          className="flex flex-col items-center gap-1 hover:scale-110 transform-gpu active:scale-90 transition-all duration-300 cursor-pointer"
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
            hasLiked 
              ? 'bg-red-500 text-white shadow-[0_0_12px_rgba(239,68,68,0.5)]' 
              : 'bg-black/45 hover:bg-black/60 border border-white/10'
          }`}>
            <Heart className={`w-4.5 h-4.5 ${hasLiked ? 'fill-current' : ''}`} />
          </div>
          <span className="text-[10px] font-black drop-shadow-md text-white/90">{likesCount}</span>
        </button>

        {/* Comments Button */}
        <div className="flex flex-col items-center gap-1 hover:scale-110 transform-gpu transition-all duration-300">
          <div className="w-10 h-10 rounded-full bg-black/45 border border-white/10 flex items-center justify-center">
            <MessageCircle className="w-4.5 h-4.5" />
          </div>
          <span className="text-[10px] font-black drop-shadow-md text-white/90">{reel.comments}</span>
        </div>

        {/* Share Button */}
        <div className="w-10 h-10 rounded-full bg-black/45 border border-white/10 flex items-center justify-center hover:scale-110 transform-gpu transition-all duration-300">
          <Send className="w-4.5 h-4.5" />
        </div>

        {/* Options Button */}
        <div className="w-10 h-10 rounded-full bg-black/45 border border-white/10 flex items-center justify-center hover:scale-110 transform-gpu transition-all duration-300">
          <MoreHorizontal className="w-4.5 h-4.5" />
        </div>
      </div>
    </div>
  );
};

const InstagramReels = () => {
  const [selectedReel, setSelectedReel] = useState(null);

  return (
    <section className="py-12 md:py-20 bg-brand-beige relative overflow-hidden border-t border-brand-beige-dark group/reels">
      
      {/* Sleek Instagram Brand Colors background blobs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Styled custom marquee stylesheet */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee-scroll {
          display: inline-block;
          animation: marquee 8s linear infinite;
          white-space: nowrap;
        }
      `}</style>

      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 relative z-10">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="p-1.5 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 rounded-xl text-white inline-flex items-center justify-center shadow-md">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </span>
              <span className="font-display font-black text-xs uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                #FunFlipsSnacks
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase tracking-wide text-brand-navy-dark">
              Catch the Fun on Reels
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-pink-500 to-purple-600 mt-3 rounded-full mx-auto md:mx-0"></div>
          </div>
          
          <p className="text-xs sm:text-sm md:text-base font-semibold text-brand-navy/75 max-w-sm mx-auto md:mx-0 md:text-right">
            Follow us on Instagram <a href="https://www.instagram.com/funflipsofficial/" target="_blank" rel="noopener noreferrer" className="text-pink-500 font-extrabold hover:underline">@funflips.in</a> for your daily dose of crunchy stories!
          </p>
        </div>

        {/* Reels Sliding Carousel Track */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={16}
          slidesPerView={1.15}
          breakpoints={{
            480: { slidesPerView: 1.8, spaceBetween: 16 },
            640: { slidesPerView: 2.2, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="w-full pb-8"
        >
          {reelsData.map((reel) => (
            <SwiperSlide key={reel.id}>
              <ReelCard reel={reel} onOpenModal={setSelectedReel} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

      {/* Fullscreen Video Modal */}
      <AnimatePresence>
        {selectedReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-4 md:p-8"
            onClick={() => setSelectedReel(null)}
          >
            <button 
              className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6 text-white hover:text-brand-yellow transition-colors bg-white/10 hover:bg-white/20 rounded-full p-1.5 sm:p-2 z-10 cursor-pointer"
              onClick={() => setSelectedReel(null)}
              aria-label="Close modal"
            >
              <X className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative h-full max-h-[80vh] sm:max-h-[85vh] aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={selectedReel.videoSrc}
                className="w-full h-full object-contain"
                controls
                autoPlay
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default InstagramReels;
