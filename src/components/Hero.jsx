import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';

const Hero = () => {
  const swiperRef = useRef(null);

  const slides = [
    {
      src: '/b-1.png',
      mobileSrc: '/b-1 m.jpg',
      alt: 'FunFlips Hero Banner 1',
    },
    {
      src: '/b-2.png',
      mobileSrc: '/b-2 m.jpg',
      alt: 'FunFlips Hero Banner 2',
    },
    {
      src: '/b-3.png',
      mobileSrc: '/b-3 m.jpg',
      alt: 'FunFlips Hero Banner 3',
    },
    {
      src: '/b-4.png',
      mobileSrc: '/b-4 m.jpg',
      alt: 'FunFlips Hero Banner 4',
    },
    {
      src: '/b-5.png',
      mobileSrc: '/b-5 m.jpg',
      alt: 'FunFlips Hero Banner 5',
    },
  ];

  return (
    <section className="relative w-full bg-brand-beige z-0 select-none">
      <style>{`
        .hero-swiper .swiper-pagination {
          bottom: 16px !important;
        }
        .hero-swiper .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.6) !important;
          width: 8px !important;
          height: 8px !important;
          opacity: 1 !important;
          transition: all 0.3s ease !important;
          margin: 0 4px !important;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          background: #F2C811 !important;
          width: 28px !important;
          border-radius: 9999px !important;
        }
      `}  </style>
      <div className="w-full relative overflow-hidden group shadow-lg bg-transparent">
        
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
          }}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="w-full h-full hero-swiper"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index} className="w-full flex-shrink-0">
              {slide.mobileSrc && (
                <img
                  src={slide.mobileSrc}
                  alt={`${slide.alt} Mobile`}
                  className="w-full h-auto block md:hidden object-cover"
                />
              )}
              <img
                src={slide.src}
                alt={slide.alt}
                className={`w-full h-auto ${slide.mobileSrc ? 'hidden md:block' : 'block'} object-cover`}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Left Arrow */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 z-10 cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 z-10 cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default Hero;