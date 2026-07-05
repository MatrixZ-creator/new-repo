import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Complete Product catalog matching user criteria
const productsCatalog = {
  puffs: [
    {
      id: 'p0',
      name: 'Mocktail',
      desc: 'Light, crunchy puffs with our signature mocktail seasoning that delivers the most loved Fun Flips flavour in every bite.',
      img: '/product-puffs/Mocktail.webp',
      tag: 'Most Loved 💖',
      price: 'Available in Rs 5/-, Rs 10/-, Rs 20/- & Rs 50/- Pack',
      blobColor: 'bg-yellow-500/20',
      borderColor: 'group-hover:border-yellow-500',
      btnClass: 'bg-yellow-500 hover:bg-yellow-600 shadow-yellow-500/20 text-brand-navy-dark'
    },
    {
      id: 'p1',
      name: 'Masala',
      desc: 'A classic blend of bold Indian spices that delivers rich flavour and satisfying crunch in every bite. Comforting, spicy, and full of character.',
      img: '/product-puffs/Masala.webp',
      tag: 'Spicy 🔥',
      price: 'Available in Rs 5/-, Rs 10/-, Rs 20/- & Rs 50/- Pack',
      blobColor: 'bg-orange-500/20',
      borderColor: 'group-hover:border-orange-500',
      btnClass: 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/20'
    },
    {
      id: 'p2',
      name: 'Chatpata',
      desc: 'Perfectly seasoned with a tangy-spicy blend, our Chatpata Puffs deliver an explosion of flavours in every bite-crunchy, vibrant, and unapologetically addictive.',
      img: '/product-puffs/Chatpata.webp',
      tag: 'Chatpata 😜',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-red-600/20',
      borderColor: 'group-hover:border-red-600',
      btnClass: 'bg-red-600 hover:bg-red-700 shadow-red-600/20'
    },
    {
      id: 'p3',
      name: 'Khatta Meetha',
      desc: 'A delightful balance of tangy and sweet flavours that come together perfectly in every bite-comforting, nostalgic, and irresistibly crunchy.',
      img: '/product-puffs/Khatta Meetha.webp',
      tag: 'Sweet & Sour 🍎',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-yellow-500/20',
      borderColor: 'group-hover:border-yellow-500',
      btnClass: 'bg-yellow-500 hover:bg-yellow-600 shadow-yellow-500/20 text-brand-navy-dark'
    },
    {
      id: 'p4',
      name: 'Tango',
      desc: 'A lively fusion of tangy and spicy flavours that dance on your taste buds. Bold, zesty, and made for those who love a punchy snack.',
      img: '/product-puffs/Tango.webp',
      tag: 'Tangy & Spicy 🌶️',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-red-500/20',
      borderColor: 'group-hover:border-red-500',
      btnClass: 'bg-red-500 hover:bg-red-600 shadow-red-500/20'
    },
    {
      id: 'p5',
      name: 'Pudina',
      desc: 'Cool, minty freshness balanced with gentle spice. These crunchy puffs offer a refreshing burst that keeps your palate feeling light and revived.',
      img: '/product-puffs/Pudina.webp',
      tag: 'Herbal 🌿',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-purple-500/20',
      borderColor: 'group-hover:border-purple-500',
      btnClass: 'bg-purple-500 hover:bg-purple-600 shadow-purple-500/20'
    }
  ],
  chips: [
    {
      id: 'c1',
      name: 'Salted',
      desc: 'Light, crispy chips with just the right pinch of salt for a clean, simple flavour that makes them the perfect anytime snack',
      img: '/product-chips/Chips.webp',
      tag: 'Classic 🧂',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-blue-500/20',
      borderColor: 'group-hover:border-blue-500',
      btnClass: 'bg-blue-500 hover:bg-blue-600 shadow-blue-500/20'
    },
    {
      id: 'c2',
      name: 'Masala',
      desc: 'Classic desi masala with the perfect balance of spice and tang on every crunchy chip, made for full-on snacking masti',
      img: '/product-chips/Masala.webp',
      tag: 'Spicy 🌶️',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-red-500/20',
      borderColor: 'group-hover:border-red-500',
      btnClass: 'bg-red-500 hover:bg-red-600 shadow-red-500/20'
    },
    {
      id: 'c3',
      name: 'Tangy Tomato',
      desc: 'Tangy tomato seasoning with a hint of spice, delivering a lively burst of flavour in every crunchy chip. Bright, zesty, and irresistibly tasty',
      img: '/product-chips/Tomato.webp',
      tag: 'Tangy 🍅',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-orange-500/20',
      borderColor: 'group-hover:border-orange-500',
      btnClass: 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/20'
    },
    {
      id: 'c4',
      name: 'Cream & Onion',
      desc: 'Smooth, creamy seasoning with a hint of onion that gives these chips a rich, melt-in-the-mouth savoury taste',
      img: '/product-chips/Cream & Onion.webp',
      tag: 'Creamy 🌿',
      price: 'Available in Rs 5/-, Rs 10/- & Rs 20/- Pack',
      blobColor: 'bg-green-500/20',
      borderColor: 'group-hover:border-green-500',
      btnClass: 'bg-green-500 hover:bg-green-600 shadow-green-500/20'
    }
  ],
  funnz: [
    {
      id: 'f1',
      name: 'Rings Tangy Tomato',
      desc: 'Tangy tomato seasoning layered onto perfectly crunchy rings for a lively, zesty taste that keeps your snack moments exciting and fun',
      img: '/product-funnz/Tangy Tomato.webp',
      tag: 'Tangy 🍅',
      price: 'Available in Rs 5/- & Rs 20/- Pack',
      blobColor: 'bg-sky-500/20',
      borderColor: 'group-hover:border-sky-500',
      btnClass: 'bg-sky-500 hover:bg-sky-600 shadow-sky-500/20'
    },
    {
      id: 'f2',
      name: 'Rings Mocktail Masala',
      desc: 'Sweet, juicy, and sour tomato dusting on fun-shaped rings that keep the good times rolling.',
      img: '/product-funnz/Rings Mocktail.webp',
      tag: 'Most Loved 💖',
      price: 'Available in Rs 5/- & Rs 20/- Pack',
      blobColor: 'bg-rose-500/20',
      borderColor: 'group-hover:border-rose-500',
      btnClass: 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20'
    },
    {
      id: 'f3',
      name: 'Pipes Salted',
      desc: 'Light, crunchy pipes seasoned with just the right touch of salt for a clean, simple and addictive taste. The perfect anytime snack when you want something classic, crisp and easy to share.',
      img: '/product-funnz/Pipez Salted.webp',
      tag: 'Classic 🧂',
      price: 'Available in Rs 5/- & Rs 20/- Pack',
      blobColor: 'bg-red-500/20',
      borderColor: 'group-hover:border-red-500',
      btnClass: 'bg-red-500 hover:bg-red-600 shadow-red-500/20'
    },
    {
      id: 'f4',
      name: 'Pipes Mocktail Masala',
      desc: 'Crunchy pipes coated with Fun Flips signature mocktail seasoning for a bold, one-of-a-kind taste. Every bite is light, crispy making this the hero snack for any hangout.',
      img: '/product-funnz/Pipez Masala.webp',
      tag: 'Most Loved 💖',
      price: 'Available in Rs 5/- & Rs 20/- Pack',
      blobColor: 'bg-yellow-500/20',
      borderColor: 'group-hover:border-yellow-500',
      btnClass: 'bg-yellow-500 hover:bg-yellow-600 shadow-yellow-500/20 text-brand-navy-dark'
    },
    {
      id: 'f5',
      name: 'Pasta',
      desc: 'Crunchy pasta shapes coated in bold desi masala for a perfect mix of spice, tang and crunch. A fun, anytime snack that tastes like pasta with full-on namkeen attitude.',
      img: '/product-funnz/Pasta.webp',
      tag: 'Chatpata 😜',
      price: 'Available in Rs 5/- Pack',
      blobColor: 'bg-purple-500/20',
      borderColor: 'group-hover:border-purple-500',
      btnClass: 'bg-purple-500 hover:bg-purple-600 shadow-purple-500/20'
    },
    {
      id: 'f6',
      name: 'ABC',
      desc: 'Bold blend of classic Indian spices that coats every crunchy ABC piece with rich, masaledar flavour. Perfectly seasoned for a satisfying, anytime snack.',
      img: '/product-funnz/Alphabets.webp',
      tag: 'Spicy 🌶️',
      price: 'Available in Rs 5/- Pack',
      blobColor: 'bg-rose-500/20',
      borderColor: 'group-hover:border-rose-500',
      btnClass: 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20'
    },
    {
      id: 'f7',
      name: 'Animals',
      desc: 'Playful animal-shaped snacks coated with a mild yet flavourful masala seasoning. Crunchy, tasty, and perfect for making snack time more fun and exciting.',
      img: '/product-funnz/Animals.webp',
      tag: 'Mild Spice 🌟',
      price: 'Available in Rs 5/- Pack',
      blobColor: 'bg-yellow-500/20',
      borderColor: 'group-hover:border-yellow-500',
      btnClass: 'bg-yellow-500 hover:bg-yellow-600 shadow-yellow-500/20 text-brand-navy-dark'
    },
  ],
  six: [
    {
      id: 's1',
      name: 'Stix',
      desc: 'Crunch-packed stix coated with a bold blend of Indian spices that deliver a powerful masaledar punch in every bite. Spicy and irresistibly addictive.',
      img: '/product-stix/Stix.webp',
      tag: 'Bestseller 🏆',
      price: 'Available in Rs 5/- & Rs 10/- Pack',
      blobColor: 'bg-yellow-500/25',
      borderColor: 'group-hover:border-brand-yellow',
      btnClass: 'bg-brand-orange hover:bg-orange-600 shadow-brand-orange/20'
    }
  ],
  'exotic-puffs': [
    {
      id: 'ep1',
      name: 'Cheezy Pizza',
      desc: 'Light, crispy puffs loaded with rich cheese flavour and classic pizza seasoning for a deliciously savoury bite. Every munch delivers a perfect balance of cheesy goodness and herby zest.',
      img: '/product-exotic/Cheeesy.webp',
      tag: 'Cheesy 🧀',
      price: 'Available in Rs 10/- & Rs 50/- Pack',
      blobColor: 'bg-purple-500/20',
      borderColor: 'group-hover:border-purple-500',
      btnClass: 'bg-purple-500 hover:bg-purple-600 shadow-purple-500/20'
    },
    {
      id: 'ep2',
      name: 'Hot n Saucy',
      desc: 'Crunchypuffs coated with a bold, saucy seasoning that delivers a fiery kick in every bite. Rich, tangy, and made for spice lovers',
      img: '/product-exotic/Hot n Saucy.webp',
      tag: 'Fiery ⚡',
      price: 'Available in Rs 10/- & Rs 50/- Pack',
      blobColor: 'bg-green-500/20',
      borderColor: 'group-hover:border-green-500',
      btnClass: 'bg-green-500 hover:bg-green-600 shadow-green-500/20'
    },
    {
      id: 'ep3',
      name: 'Sizzling Chinses',
      desc: 'A punchy blend of Chinese-style spices with hints of garlic and chilli, layered onto light, crispy puffs for a bold and flavour-packed crunch.',
      img: '/product-exotic/Sizzling Chinses.webp',
      tag: 'Zesty 🍜',
      price: 'Available in Rs 10/- & Rs 50/- Pack',
      blobColor: 'bg-orange-600/20',
      borderColor: 'group-hover:border-orange-600',
      btnClass: 'bg-orange-600 hover:bg-orange-700 shadow-orange-600/20'
    },
    {
      id: 'ep4',
      name: 'Ghost Puffs',
      desc: 'Inspired by Korean-style heat, these crunchy puffs bring a deep, spicy kick with a lingering warmth that keeps you coming back for more',
      img: '/product-exotic/puff_Ghost.webp',
      tag: 'Insanely Hot 🌶️',
      price: 'Available in Rs 10/-, Rs 20/-, Rs 30/- & Rs 60/- Pack',
      blobColor: 'bg-orange-600/20',
      borderColor: 'group-hover:border-orange-600',
      btnClass: 'bg-orange-600 hover:bg-orange-700 shadow-orange-600/20'
    }
  ]
};

const categoryData = {
  puffs: {
    title: 'Puffs',
    desc: 'Home of the ultimate baked corn puffs! Loaded with explosive spices & 100% non-fried goodness.',
    img: '/puff-collect.webp',
    gradient: 'from-orange-500 to-amber-500'
  },
  chips: {
    title: 'Chips',
    desc: 'The classic crunch, elevated with insane seasonings and thin-sliced golden potato goodness.',
    img: '/chips-collection.webp',
    gradient: 'from-yellow-400 to-amber-500'
  },
  funnz: {
    title: 'Funnz',
    desc: 'Fun shapes, serious taste. Perfect loops of flavor that keep the party rocking.',
    img: '/funnz-collection.webp',
    gradient: 'from-cyan-500 to-blue-600'
  },
  six: {
    title: 'Stix',
    desc: 'The ultimate boundary-hitting spicy crunch. Standout flavor that hits a clean sixer!',
    img: '/product-stix/Stix.webp',
    gradient: 'from-red-500 to-rose-600'
  },
  'exotic-puffs': {
    title: 'Exotic Puffs',
    desc: 'Uniquely crafted premium corn puffs, baked to perfection and loaded with gourmet international flavors.',
    img: '/exotic-collection.webp',
    gradient: 'from-fuchsia-600 to-indigo-600'
  }
};

const Products = () => {
  const { category } = useParams();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Normalize current category, default to 'puffs'
  const activeCategory = category && categoryData[category.toLowerCase()] ? category.toLowerCase() : 'puffs';
  const currentCategoryInfo = categoryData[activeCategory];
  const activeProducts = productsCatalog[activeCategory] || [];

  useEffect(() => {
    // Scroll smoothly to top on category change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  return (
    <div className="bg-brand-beige min-h-screen pb-24 relative overflow-hidden">

      {/* Category Hero Header Banner Section */}
      <div className={`relative overflow-hidden bg-gradient-to-br ${currentCategoryInfo.gradient} text-white pt-8 pb-12 md:pt-10 md:pb-16 px-6 md:px-12 lg:px-16 xl:px-24`}>

        {/* Dynamic Background Accents */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-12 left-10 w-48 h-48 rounded-full bg-white/30 blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-yellow-300/30 blur-3xl"></div>
          {/* Subtle grid lines for high-tech premium feel */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]"></div>
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">

          {/* Category Floating Image Frame */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-white/10 rounded-full blur-[80px] group-hover:bg-white/20 transition-all duration-500"></div>
              <motion.img
                key={activeCategory}
                initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 15 }}
                src={currentCategoryInfo.img}
                alt={currentCategoryInfo.title}
                className={`w-auto object-contain z-10 transform drop-shadow-[0_20px_35px_rgba(0,0,0,0.3)] group-hover:scale-105 transform-gpu transition-transform duration-500 ${activeCategory === 'puffs' ? 'h-[220px] md:h-[300px] lg:h-[340px]' : 'h-64 md:h-80'}`}
              />
            </div>
          </div>

          {/* Category Title & Text */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-display font-black uppercase tracking-wider mb-4 drop-shadow-lg leading-none">
              {currentCategoryInfo.title}
            </h1>
            <div className="w-16 h-1.5 bg-brand-yellow mx-auto md:mx-0 rounded-full mb-4 shadow-md"></div>
            <p className="text-base md:text-lg font-sans font-medium text-white/95 leading-relaxed mb-6 max-w-xl drop-shadow-sm">
              {currentCategoryInfo.desc}
            </p>
          </div>

        </div>

        {/* Decorative Wave Divider at the bottom of hero */}
        <div className="absolute w-full bottom-0 left-0 leading-none z-10">
          <svg className="w-full h-12 md:h-20 text-brand-beige fill-current" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,32L80,48C160,64,320,96,480,96C640,96,800,64,960,48C1120,32,1280,35,1360,37L1440,40L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>

      </div>

      {/* Main Contents Section */}
      <div className="w-full px-6 md:px-12 lg:px-16 xl:px-24 mt-12 relative z-20">

        {/* Dynamic Section Header */}
        <div className="text-center mb-16">
          <span className="text-brand-orange text-sm uppercase tracking-widest font-black block mb-2">Explore the Lineup</span>
          <h2 className="text-4xl md:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
            Our {currentCategoryInfo.title} Collection
          </h2>
          <div className="w-16 h-1.5 bg-brand-orange mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Products alternating list */}
        <motion.div
          layout
          key={activeCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-12 md:gap-16"
        >
          {activeProducts.map((product, index) => {
            const isImageRight = index % 2 === 1; // Alternating layout
            
            return (
              <div
                key={product.id}
                className={`group relative bg-white rounded-[2.5rem] border border-brand-navy/10 p-6 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-16 transition-all duration-500 hover:border-brand-yellow hover:shadow-2xl ${isImageRight ? 'md:flex-row-reverse' : ''}`}
              >
                
                {/* Product Image Side */}
                <div className="w-full md:w-1/2 relative flex items-center justify-center overflow-visible py-4 min-h-[240px] md:min-h-[260px]">
                  {/* Decorative background blob */}
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-all duration-500 group-hover:scale-125 transform-gpu ${product.blobColor}`}></div>
                  
                  {/* Product Image */}
                  <img
                    src={product.img}
                    alt={product.name}
                    loading="lazy"
                    className="h-56 md:h-64 max-h-[260px] object-contain relative z-10 transform transition-transform duration-700 group-hover:-translate-y-4 group-hover:scale-110 transform-gpu group-hover:rotate-3 drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)]"
                  />

                  {/* Veg Indicator Icon */}
                  <div className="absolute top-2 left-2 border border-green-600 bg-white p-1 rounded-md z-20 shadow-sm flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
                  </div>

                  {/* Badge Tag */}
                  <span className="absolute top-2 right-2 bg-brand-navy text-white text-xs font-black uppercase tracking-widest px-3 md:px-4 py-1.5 md:py-2 rounded-full z-20 shadow-md">
                    {product.tag}
                  </span>
                </div>

                {/* Product Info Side */}
                <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left z-10">
                  <h3 className="text-2xl md:text-4xl font-display font-black text-brand-navy-dark uppercase tracking-wide group-hover:text-brand-orange transition-colors duration-300 mb-3 md:mb-4">
                    {product.name}
                  </h3>
                  <p className="text-sm md:text-lg font-sans font-medium text-gray-600 leading-relaxed mb-5 md:mb-6">
                    {product.desc}
                  </p>
                  
                  <div className="pt-5 md:pt-6 border-t border-brand-beige-dark flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 md:gap-6">
                    {/* Price Info */}
                    <div>
                      <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-400 font-bold block mb-1">Pack Info</span>
                      <div className="text-base md:text-lg font-black text-brand-navy tracking-wide">
                        {product.price}
                      </div>
                    </div>

                    {/* Order Button */}
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className={`whitespace-nowrap flex-shrink-0 px-6 md:px-8 py-3 text-white font-display uppercase tracking-widest text-xs md:text-sm rounded-2xl shadow-lg transition-all duration-300 active:scale-95 hover:-translate-y-0.5 ${product.btnClass}`}
                    >
                      Snack Now!
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </motion.div>

      </div>

      {/* Quick Commerce Purchase Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Container Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] w-full max-w-md p-6 md:p-8 relative overflow-hidden border border-brand-navy/10 shadow-2xl z-10"
            >
              {/* Close Icon Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand-beige flex items-center justify-center text-brand-navy hover:bg-brand-yellow hover:scale-105 transform-gpu active:scale-95 transition-all duration-300 shadow-sm"
                aria-label="Close"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Card Content */}
              <div className="flex flex-col items-center text-center mt-2">
                
                {/* Floating Product Image Container with Badges */}
                <div className="relative w-40 h-40 flex items-center justify-center mb-6 overflow-visible">
                  {/* Decorative background glow blob */}
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-2xl opacity-40 pointer-events-none transition-all duration-500 ${selectedProduct.blobColor}`}></div>
                  
                  {/* Product Image */}
                  <img
                    src={selectedProduct.img}
                    alt={selectedProduct.name}
                    className="h-32 object-contain relative z-10 drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)] animate-bounce-slow"
                   loading="lazy" decoding="async" />

                  {/* Veg Indicator Indicator */}
                  <div className="absolute top-0 left-0 border border-green-600 bg-white p-1 rounded-md z-20 shadow-sm flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
                  </div>

                  {/* Badge Tag */}
                  <span className="absolute top-0 right-0 bg-brand-navy text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full z-20 shadow-md">
                    {selectedProduct.tag}
                  </span>
                </div>

                {/* Text Descriptions */}
                <h3 className="text-2xl font-display font-black text-brand-navy-dark uppercase tracking-wide mb-1 px-4 leading-tight">
                  {selectedProduct.name}
                </h3>
                <span className="text-xs font-sans font-semibold text-brand-orange uppercase tracking-widest block mb-6">
                  {selectedProduct.price}
                </span>

                <div className="w-full h-px bg-brand-beige-dark mb-6"></div>

                {/* Instruction */}
                <p className="text-xs uppercase tracking-widest text-gray-400 font-black mb-4">
                  Select a store to buy now
                </p>

                {/* Instant Store Delivery Partners Grid */}
                <div className="grid grid-cols-2 gap-3 md:gap-4 w-full">
                  {/* Blinkit */}
                  <a
                    href="https://blinkit.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-yellow-100 bg-yellow-50/50 hover:bg-yellow-100 hover:border-yellow-300 transition-all duration-300 hover:-translate-y-1 active:scale-95 shadow-sm"
                  >
                    <span className="text-xs uppercase tracking-widest text-yellow-800 font-black mb-0.5">Blinkit</span>
                    <span className="text-[9px] font-sans font-bold text-yellow-600 tracking-wide">10 MIN DELIVERY</span>
                  </a>

                  {/* Swiggy Instamart */}
                  <a
                    href="https://www.swiggy.com/instamart"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-orange-100 bg-orange-50/50 hover:bg-orange-100 hover:border-orange-300 transition-all duration-300 hover:-translate-y-1 active:scale-95 shadow-sm"
                  >
                    <span className="text-xs uppercase tracking-widest text-orange-800 font-black mb-0.5">Instamart</span>
                    <span className="text-[9px] font-sans font-bold text-orange-600 tracking-wide">INSTANT STORE</span>
                  </a>

                  {/* Zepto */}
                  <a
                    href="https://www.zeptonow.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-purple-100 bg-purple-50/50 hover:bg-purple-100 hover:border-purple-300 transition-all duration-300 hover:-translate-y-1 active:scale-95 shadow-sm"
                  >
                    <span className="text-xs uppercase tracking-widest text-purple-800 font-black mb-0.5">Zepto</span>
                    <span className="text-[9px] font-sans font-bold text-purple-600 tracking-wide">FRESH & FAST</span>
                  </a>

                  {/* Dunzo */}
                  <a
                    href="https://www.dunzo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-green-100 bg-green-50/50 hover:bg-green-100 hover:border-green-300 transition-all duration-300 hover:-translate-y-1 active:scale-95 shadow-sm"
                  >
                    <span className="text-xs uppercase tracking-widest text-green-800 font-black mb-0.5">Dunzo</span>
                    <span className="text-[9px] font-sans font-bold text-green-600 tracking-wide">ANYWHERE DELIVERY</span>
                  </a>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
