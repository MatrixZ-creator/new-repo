import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Complete Product catalog matching user criteria
const productsCatalog = {
  puffs: [
    {
      id: 'p0',
      name: 'Mocktail',
      desc: 'Light, crunchy puffs with our signature mocktail seasoning that delivers the most loved Fun Flips flavour in every bite.',
      img: '/product-puffs/Mocktail.png',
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
      img: '/product-puffs/Masala.png',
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
      img: '/product-puffs/Chatpata.png',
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
      img: '/product-puffs/Khatta Meetha.png',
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
      img: '/product-puffs/Tango.png',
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
      img: '/product-puffs/Pudina.png',
      tag: 'pudina 🌿',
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
      img: '/product-chips/Chips.png',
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
      img: '/product-chips/Masala.png',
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
      img: '/product-chips/Tomato.png',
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
      img: '/product-chips/Cream & Onion.png',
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
      img: '/product-funnz/Tangy Tomato.png',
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
      img: '/product-funnz/Rings Mocktail.png',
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
      img: '/product-funnz/Pipez Salted.png',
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
      img: '/product-funnz/Pipez Masala.png',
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
      img: '/product-funnz/Pasta.png',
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
      img: '/product-funnz/Alphabets.png',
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
      img: '/product-funnz/Animals.png',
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
      img: '/product-stix/Stix.png',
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
      name: 'Cheesy Pizza',
      desc: 'Light, crispy puffs loaded with rich cheese flavour and classic pizza seasoning for a deliciously savoury bite. Every munch delivers a perfect balance of cheesy goodness and herby zest.',
      img: '/product-exotic/Cheeesy.png',
      tag: 'Cheesy 🧀',
      price: 'Available in Rs 10/- & Rs 50/- Pack',
      blobColor: 'bg-purple-500/20',
      borderColor: 'group-hover:border-purple-500',
      btnClass: 'bg-purple-500 hover:bg-purple-600 shadow-purple-500/20'
    },
    {
      id: 'ep2',
      name: 'Hot n Saucy',
      desc: 'Crunchy puffs coated with a bold, saucy seasoning that delivers a fiery kick in every bite. Rich, tangy, and made for spice lovers',
      img: '/product-exotic/Hot n Saucy.png',
      tag: 'Fiery ⚡',
      price: 'Available in Rs 10/- & Rs 50/- Pack',
      blobColor: 'bg-green-500/20',
      borderColor: 'group-hover:border-green-500',
      btnClass: 'bg-green-500 hover:bg-green-600 shadow-green-500/20'
    },
    {
      id: 'ep4',
      name: 'Ghost Puffs',
      desc: 'Inspired by Korean-style heat, these crunchy puffs bring a deep, spicy kick with a lingering warmth that keeps you coming back for more',
      img: '/product-exotic/puff_Ghost.png',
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
    img: '/puff-collect.png',
    iconImg: '/icons/puff-icon.png',
    bannerImg: '/puff-h.jpg',
    gradient: 'from-orange-500 to-amber-500'
  },
  chips: {
    title: 'Chips',
    desc: 'The classic crunch, elevated with insane seasonings and thin-sliced golden potato goodness.',
    img: '/chips-collection.webp',
    iconImg: '/icons/chips-icon.png',
    bannerImg: '/chips-h.jpg',
    gradient: 'from-yellow-400 to-amber-500'
  },
  funnz: {
    title: 'Funnz',
    desc: 'Fun shapes, serious taste. Perfect loops of flavor that keep the party rocking.',
    img: '/funnz-collection.png',
    iconImg: '/icons/puff-rings-icon.png',
    bannerImg: '/funnz-h.jpg',
    gradient: 'from-cyan-500 to-blue-600'
  },
  six: {
    title: 'Stix',
    desc: 'The ultimate boundary-hitting spicy crunch. Standout flavor that hits a clean sixer!',
    img: '/product-stix/Stix.png',
    iconImg: '/icons/stix-icon.png',
    bannerImg: '/stix-h.jpg',
    gradient: 'from-red-500 to-rose-600'
  },
  'exotic-puffs': {
    title: 'Exotic Puffs',
    desc: 'Uniquely crafted premium corn puffs, baked to perfection and loaded with gourmet international flavors.',
    img: '/exotic-collection.png',
    iconImg: '/icons/exotic-puff-icon.png',
    bannerImg: '/exotix-h.jpg',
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

      {/* Full-Size Category Banner Image */}
      <div className="w-full relative overflow-hidden shadow-md bg-transparent min-h-[200px] md:min-h-0">
        <motion.img
          key={activeCategory}
          initial={{ opacity: 0, scale: 1.01 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          src={currentCategoryInfo.bannerImg}
          alt={`FunFlips ${currentCategoryInfo.title} Banner`}
          className="w-full h-auto min-h-[200px] md:min-h-0 object-cover block"
        />
      </div>

      {/* Main Contents Section */}
      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 mt-8 sm:mt-10 md:mt-14 relative z-20">

        {/* Dynamic Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="text-brand-orange text-xs sm:text-sm uppercase tracking-widest font-black block mb-1.5 sm:mb-2">Explore the Lineup</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
            Our {currentCategoryInfo.title} Collection
          </h2>
          <div className="w-16 h-1.5 bg-brand-orange mx-auto mt-3 sm:mt-4 rounded-full"></div>
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          key={activeCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10"
        >
          {activeProducts.map((product, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              key={product.id}
              className="group relative bg-white rounded-[2rem] sm:rounded-[2.5rem] border border-brand-navy/10 p-5 sm:p-6 md:p-8 flex flex-col items-center gap-6 transition-all duration-500 hover:border-brand-yellow hover:shadow-2xl"
            >
              
              {/* Product Image Top Section */}
              <div className="w-full relative flex items-center justify-center overflow-visible py-6 sm:py-8 min-h-[180px] sm:min-h-[220px]">
                {/* Decorative background blob */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full blur-3xl pointer-events-none transition-all duration-500 group-hover:scale-125 transform-gpu ${product.blobColor}`}></div>
                
                {/* Product Image */}
                <img
                  src={product.img}
                  alt={product.name}
                  loading="lazy"
                  className="h-40 sm:h-48 object-contain relative z-10 transform transition-transform duration-700 group-hover:-translate-y-4 group-hover:scale-110 transform-gpu group-hover:rotate-3 drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)]"
                />

                {/* Veg Indicator Icon */}
                <div className="absolute top-0 left-0 border border-green-600 bg-white p-1 rounded-md z-20 shadow-sm flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
                </div>

                {/* Badge Tag */}
                <span className="absolute top-0 right-0 bg-brand-navy text-white text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full z-20 shadow-md">
                  {product.tag}
                </span>
              </div>

              {/* Product Info Bottom Section */}
              <div className="w-full flex flex-col justify-center text-center z-10 flex-grow">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-brand-navy-dark uppercase tracking-wide group-hover:text-brand-orange transition-colors duration-300 mb-3">
                  {product.name}
                </h3>
                <p className="text-xs sm:text-sm md:text-base font-sans font-medium text-gray-600 leading-relaxed mb-6 flex-grow">
                  {product.desc}
                </p>
                
                <div className="pt-5 border-t border-brand-beige-dark w-full">
                  {/* Order Button */}
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className={`w-full px-6 py-4 text-white font-display uppercase tracking-widest text-sm rounded-2xl shadow-lg transition-all duration-300 active:scale-95 hover:-translate-y-1 ${product.btnClass}`}
                  >
                    Snack Now!
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Puffs Category Special Ingredient Feature Section - Open Window Layout */}
        {activeCategory === 'puffs' && (
          <div className="mt-16 sm:mt-24 pt-8 border-t border-brand-beige-dark/80 relative z-20 w-full">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-brand-orange text-xs sm:text-sm uppercase tracking-widest font-black block mb-1 sm:mb-2">
                Puff Goodness Guaranteed
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
                Feel the Flavour. <span className="text-brand-orange">Taste the Fun</span>
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto mt-3 rounded-full"></div>
            </div>

            {/* 3 Open Window Highlights (No hover effects, spans full width) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 md:gap-16 w-full max-w-7xl mx-auto px-4">
              {/* Item 1: Baked Not Fried */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/hundread.png"
                    alt="Baked Not Fried"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Baked Not<br />Fried
                </h3>
              </div>

              {/* Item 2: Tasty & Delicious */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/tasty.png"
                    alt="Tasty & Delicious"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Tasty &amp;<br />Delicious
                </h3>
              </div>

              {/* Item 3: Rich in Whole Grains */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/grains.png"
                    alt="Rich in Whole Grains"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Rich in<br />Whole Grains
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Chips Category Special Feature Section - Open Window Layout */}
        {activeCategory === 'chips' && (
          <div className="mt-16 sm:mt-24 pt-8 border-t border-brand-beige-dark/80 relative z-20 w-full">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-brand-orange text-xs sm:text-sm uppercase tracking-widest font-black block mb-1 sm:mb-2">
                Chips Goodness Guaranteed
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
                Feel the Flavour. <span className="text-brand-orange">Taste the Fun</span>
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto mt-3 rounded-full"></div>
            </div>

            {/* 3 Open Window Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 md:gap-16 w-full max-w-7xl mx-auto px-4">
              {/* Item 1: Finest Quality Potatoes */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/Potatoes.png"
                    alt="Finest Quality Potatoes"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Finest Quality<br />Potatoes
                </h3>
              </div>

              {/* Item 2: Tasty & Delicious */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/tasty.png"
                    alt="Tasty & Delicious"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Tasty &amp;<br />Delicious
                </h3>
              </div>

              {/* Item 3: Tested for Perfect Crunch */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/Perfect Crunch.png"
                    alt="Tested for Perfect Crunch"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Tested for<br />Perfect Crunch
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Funnz Category Special Feature Section - Open Window Layout */}
        {activeCategory === 'funnz' && (
          <div className="mt-16 sm:mt-24 pt-8 border-t border-brand-beige-dark/80 relative z-20 w-full">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-brand-orange text-xs sm:text-sm uppercase tracking-widest font-black block mb-1 sm:mb-2">
                Funnz Goodness Guaranteed
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
                Feel the Flavour. <span className="text-brand-orange">Taste the Fun</span>
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto mt-3 rounded-full"></div>
            </div>

            {/* 3 Open Window Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 md:gap-16 w-full max-w-7xl mx-auto px-4">
              {/* Item 1: Made from wholesome Maize */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/corn.png"
                    alt="Made from wholesome Maize"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Made from<br />wholesome Maize
                </h3>
              </div>

              {/* Item 2: Tasty & Delicious */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/tasty.png"
                    alt="Tasty & Delicious"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Tasty &amp;<br />Delicious
                </h3>
              </div>

              {/* Item 3: Tested for Perfect Crunch */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/Perfect Crunch.png"
                    alt="Tested for Perfect Crunch"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Tested for<br />Perfect Crunch
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Stix Category Special Feature Section - Open Window Layout */}
        {activeCategory === 'six' && (
          <div className="mt-16 sm:mt-24 pt-8 border-t border-brand-beige-dark/80 relative z-20 w-full">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-brand-orange text-xs sm:text-sm uppercase tracking-widest font-black block mb-1 sm:mb-2">
                Stix Goodness Guaranteed
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
                Feel the Flavour. <span className="text-brand-orange">Taste the Fun</span>
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto mt-3 rounded-full"></div>
            </div>

            {/* 3 Open Window Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 md:gap-16 w-full max-w-7xl mx-auto px-4">
              {/* Item 1: Goodness of Corn */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/corn.png"
                    alt="Goodness of Corn"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Goodness of<br />Corn
                </h3>
              </div>

              {/* Item 2: Tasty & Delicious */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/tasty.png"
                    alt="Tasty & Delicious"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Tasty &amp;<br />Delicious
                </h3>
              </div>

              {/* Item 3: Tested for Perfect Crunch */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/Perfect Crunch.png"
                    alt="Tested for Perfect Crunch"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Tested for<br />Perfect Crunch
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Exotic Puffs Category Special Feature Section - Open Window Layout */}
        {activeCategory === 'exotic-puffs' && (
          <div className="mt-16 sm:mt-24 pt-8 border-t border-brand-beige-dark/80 relative z-20 w-full">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-brand-orange text-xs sm:text-sm uppercase tracking-widest font-black block mb-1 sm:mb-2">
                Exotic Puffs Goodness Guaranteed
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
                Feel the Flavour. <span className="text-brand-orange">Taste the Fun</span>
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto mt-3 rounded-full"></div>
            </div>

            {/* 4 Open Window Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 w-full max-w-7xl mx-auto px-4">
              {/* Item 1: Made of Corn */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/corn.png"
                    alt="Made of Corn"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Made of<br />Corn
                </h3>
              </div>

              {/* Item 2: Rich in Whole Grains */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/Whole Grains.png"
                    alt="Rich in Whole Grains"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  Rich in<br />Whole Grains
                </h3>
              </div>

              {/* Item 3: 100% Baked (Not Fried) */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/Not Fried.png"
                    alt="100% Baked (Not Fried)"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  100% Baked<br />(Not Fried)
                </h3>
              </div>

              {/* Item 4: With Exotic Flavours */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 flex items-center justify-center mb-3 overflow-visible">
                  <img
                    src="/ingrident-logo/Flavours.png"
                    alt="With Exotic Flavours"
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-display font-black uppercase text-brand-navy-dark leading-snug">
                  With Exotic<br />Flavours
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Pick Your Snacks Category Selector Section */}
        <div className="mt-16 sm:mt-24 pt-12 border-t border-brand-beige-dark/80 relative z-20 w-full">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-brand-orange text-xs sm:text-sm uppercase tracking-widest font-black block mb-1 sm:mb-2">
              Explore All Categories
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase text-brand-navy-dark tracking-wide">
              Pick Your Snacks
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-brand-orange to-brand-yellow mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 max-w-7xl mx-auto">
            {Object.entries(categoryData).map(([key, cat]) => {
              const isActive = activeCategory === key;
              const categoryLink = `/products/${key}`;

              return (
                <Link
                  key={key}
                  to={categoryLink}
                  className={`group relative bg-white rounded-3xl p-4 sm:p-5 border-2 flex flex-col items-center justify-between text-center transition-all duration-500 cursor-pointer shadow-md hover:shadow-2xl hover:-translate-y-2 ${
                    isActive
                      ? 'border-brand-orange shadow-brand-orange/20 ring-4 ring-brand-orange/15 scale-[1.02]'
                      : 'border-brand-beige-dark hover:border-brand-yellow'
                  }`}
                >
                  {/* Active Badge */}
                  {isActive && (
                    <span className="absolute -top-3 bg-brand-orange text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-md z-30">
                      Active
                    </span>
                  )}

                  {/* Icon/Image Box with Colored Glow Blob */}
                  <div className="relative w-full h-28 sm:h-32 flex items-center justify-center mb-3 overflow-visible">
                    <div className={`absolute w-20 h-20 rounded-full blur-xl opacity-50 group-hover:scale-125 transition-transform duration-500 ${
                      key === 'puffs' ? 'bg-orange-400/30' :
                      key === 'chips' ? 'bg-amber-400/30' :
                      key === 'funnz' ? 'bg-sky-400/30' :
                      key === 'six' ? 'bg-rose-400/30' : 'bg-purple-400/30'
                    }`} />

                    <img
                      src={cat.iconImg || cat.img}
                      alt={cat.title}
                      loading="lazy"
                      className="h-24 sm:h-28 object-contain relative z-10 transform transition-all duration-500 group-hover:scale-115 group-hover:-translate-y-2 transform-gpu drop-shadow-md"
                    />
                  </div>

                  {/* Title and Arrow */}
                  <div className="w-full flex flex-col items-center">
                    <h3 className={`text-base sm:text-lg font-display font-black uppercase tracking-wide transition-colors ${
                      isActive ? 'text-brand-orange' : 'text-brand-navy-dark group-hover:text-brand-orange'
                    }`}>
                      {cat.title}
                    </h3>
                    <span className="text-[11px] font-sans font-bold text-gray-500 mt-1 uppercase tracking-wider group-hover:text-brand-navy flex items-center gap-1">
                      Explore <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </div>

      {/* Quick Commerce Purchase Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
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
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] w-[calc(100vw-1.5rem)] max-w-md max-h-[90vh] overflow-y-auto p-5 sm:p-6 md:p-8 relative border border-brand-navy/10 shadow-2xl z-10"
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
                <h3 className="text-2xl font-display font-black text-brand-navy-dark uppercase tracking-wide mb-6 px-4 leading-tight">
                  {selectedProduct.name}
                </h3>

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

                  {/* JioMart */}
                  <a
                    href="https://www.jiomart.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-blue-100 bg-blue-50/50 hover:bg-blue-100 hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 active:scale-95 shadow-sm"
                  >
                    <span className="text-xs uppercase tracking-widest text-blue-800 font-black mb-0.5">JioMart</span>
                    <span className="text-[9px] font-sans font-bold text-blue-600 tracking-wide">ONLINE GROCERY</span>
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
