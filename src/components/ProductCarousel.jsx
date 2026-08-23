import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const products = [
  { id: 1, name: "Cheezy Pizza", img: "/product-exotic/Cheeesy.png" },
  { id: 2, name: "Hot n Saucy",  img: "/product-exotic/Hot n Saucy.png" },
  { id: 3, name: "Ghost Puffs", img: "/product-exotic/puff_Ghost.png" },
  { id: 4, name: "Khatta Meetha",  img: "/product-puffs/Khatta Meetha.png" },
  { id: 5, name: "Rings Mocktail Masala",  img: "/product-funnz/Rings Mocktail.png" },
  { id: 6, name: "Salted Chips", img: "/product-chips/Chips.png" }
];

const ProductCarousel = () => {
  return (
    <section className="py-10 bg-brand-beige-dark overflow-hidden relative">
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 relative z-10">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black uppercase tracking-wider text-brand-navy-dark animate-pulse-slow">
              Trending Bites
            </h2>
            <div className="w-20 h-1.5 bg-brand-orange mt-2 rounded-full"></div>
          </div>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={16}
          slidesPerView={1.25}
          breakpoints={{
            480: { slidesPerView: 1.8, spaceBetween: 20 },
            640: { slidesPerView: 2.5, spaceBetween: 24 },
            1024: { slidesPerView: 4, spaceBetween: 30 },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          className="w-full pb-6"
        >
          {products.map((product, index) => (
            <SwiperSlide key={`${product.id}-${index}`}>
              <div className="group relative bg-white rounded-3xl p-5 border border-brand-navy/10 flex flex-col items-center text-center transition-all duration-500 hover:border-brand-yellow hover:shadow-xl">
                
                {/* Compact Product Image Frame (Adjusted from h-64 to h-48 for cleaner vertical balance) */}
                <div className="h-48 w-full flex items-center justify-center mb-4 overflow-visible">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    loading="lazy"
                    className="h-full object-contain transform transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-108 transform-gpu drop-shadow-md"
                  />
                </div>

                {/* Details */}
                <h3 className="text-lg font-bold font-sans text-brand-navy-dark uppercase tracking-wide group-hover:text-brand-orange transition-colors">
                  {product.name}
                </h3>
                <p className="text-base font-black text-brand-orange mt-2">{product.price}</p>
                
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ProductCarousel;
