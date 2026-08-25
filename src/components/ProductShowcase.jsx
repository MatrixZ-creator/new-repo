import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const products = [
  { 
    id: 2, 
    name: 'Range of Puffs', 
    desc: 'Fun, whimsical spirals of pure joy! Irresistibly crispy, perfectly twisted corn curls fully loaded with a rich, savory masala punch that explodes with mouth-watering flavor the instant it touches your tongue.',
    img: '/puff-collect.png',
    blobClass: 'bg-red-500/20 group-hover:bg-red-500/40',
    textGradient: 'from-red-600 to-brand-orange',
    btnClass: 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white hover:shadow-[0_0_20px_rgba(255,0,127,0.4)]',
    link: '/products/puffs'
  },
  { 
    id: 3, 
    name: 'Range of Chips', 
    desc: 'Golden-fried potato slices loaded with the bright, juicy sweetness of sun-ripened tomatoes and a secret dusting of zesty spices. Every bite gives a loud, satisfying, ultra-crispy shatter!',
    img: '/chips-collection.png',
    blobClass: 'bg-brand-orange/20 group-hover:bg-brand-orange/40',
    textGradient: 'from-brand-orange to-brand-yellow',
    btnClass: 'border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white hover:shadow-[0_0_20px_rgba(255,138,0,0.4)]',
    link: '/products/chips'
  },
  { 
    id: 4, 
    name: 'Range of Funnz', 
    desc: 'Playful, crunch-tastic rings of pure delight! Drenched in a sweet, sour, and fiery Indian spice blend, these crunchy rings deliver a perfect punch of flavor that makes snacking an absolute celebration.',
    img: '/funnz-collection.png',
    blobClass: 'bg-brand-orange/20 group-hover:bg-brand-orange/40',
    textGradient: 'from-brand-orange to-brand-yellow',
    btnClass: 'border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white hover:shadow-[0_0_20px_rgba(255,138,0,0.4)]',
    link: '/products/funnz'
  },
  { 
    id: 5, 
    name: 'Fun Stix', 
    desc: 'Slender, golden stix packed with a thunderous crunch! Dusted with a lip-smacking, zesty herb seasoning that keeps your fingers moving from the bag to your mouth, stick after delicious stick.',
    img: '/product-stix/Stix.png',
    blobClass: 'bg-red-500/20 group-hover:bg-red-500/40',
    textGradient: 'from-red-600 to-brand-orange',
    btnClass: 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white hover:shadow-[0_0_20px_rgba(255,0,127,0.4)]',
    link: '/products/six'
  },
  {
    id: 6, 
    name: 'Range of Exotic Puffs', 
    desc: 'Uniquely crafted premium corn puffs, baked to perfection and loaded with gourmet international flavors! From Cheesy Pizza to fiery Hot n Saucy & Ghost Puffs, every crunch delivers an adventurous snacking sensation.',
    img: '/exotic-collection.png',
    blobClass: 'bg-brand-orange/20 group-hover:bg-brand-orange/40',
    textGradient: 'from-brand-orange to-brand-yellow',
    btnClass: 'border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white hover:shadow-[0_0_20px_rgba(255,138,0,0.4)]',
    link: '/products/exotic-puffs'
  },
];

const ProductShowcase = () => {
  const swiperRef = useRef(null);

  return (
    <section className="pt-6 pb-6 md:pt-8 md:pb-8 bg-brand-beige relative overflow-hidden group">
      <div className="w-full relative z-10">
        
        {/* Widened container to support full width, keeping safe padding for absolute arrows */}
        <div className="relative px-4 sm:px-6 md:px-20 lg:px-24">
          <Swiper
            ref={swiperRef}
            modules={[Autoplay]}
            spaceBetween={50}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            className="w-full"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-12 lg:gap-16 py-4 px-1 sm:px-2 min-h-[300px] sm:min-h-[350px]">
                  
                  {/* Image Side */}
                  <div className="w-full md:w-1/2 relative group flex justify-center items-center">
                    <img 
                      src={product.img} 
                      alt={product.name} 
                      loading="lazy"
                      className="h-40 sm:h-48 md:h-72 w-auto object-contain relative z-10"
                    />
                  </div>

                  {/* Text Side */}
                  <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
                    <h3 className={`text-2xl sm:text-3xl md:text-5xl font-display font-black uppercase text-transparent bg-clip-text bg-gradient-to-r ${product.textGradient} mb-2 sm:mb-3 md:mb-4`}>
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-base md:text-lg text-black font-semibold mb-4 md:mb-6 leading-relaxed max-w-xl">
                      {product.desc}
                    </p>
                    <div className="flex justify-center md:justify-start">
                      <Link 
                        to={product.link}
                        className={`px-6 py-3 border-2 rounded-2xl font-display uppercase tracking-widest text-xs font-black transition-all duration-300 active:scale-95 shadow-sm hover:-translate-y-0.5 ${product.btnClass}`}
                      >
                        Explore the Range
                      </Link>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation UI - Positioned absolutely in the gutters, showing on hover */}
          <button 
            onClick={() => swiperRef.current?.swiper?.slidePrev()}
            className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 hover:bg-brand-navy text-brand-navy hover:text-white backdrop-blur-md border border-brand-navy/10 hidden md:flex items-center justify-center transition-all duration-300 opacity-0 pointer-events-none -translate-x-2 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-x-0 cursor-pointer active:scale-90 shadow-md"
            aria-label="Previous slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={() => swiperRef.current?.swiper?.slideNext()}
            className="absolute right-1 md:right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 hover:bg-brand-navy text-brand-navy hover:text-white backdrop-blur-md border border-brand-navy/10 hidden md:flex items-center justify-center transition-all duration-300 opacity-0 pointer-events-none translate-x-2 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-x-0 cursor-pointer active:scale-90 shadow-md"
            aria-label="Next slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
};

export default ProductShowcase;
