import Hero from '../components/Hero';
import Roadmap from '../components/Roadmap';
import ProductShowcase from '../components/ProductShowcase';
import Existence from '../components/Existence';
import InstagramReels from '../components/InstagramReels';
import ProductCarousel from '../components/ProductCarousel';

const Home = () => {
  return (
    <div className="w-full bg-brand-beige">
      {/* 1. Hero Image Slider */}
      <Hero />

      {/* 2. Our Journey */}
      <Roadmap />

      {/* 3. Product Showcase */}
      <ProductShowcase />

      {/* 4. Existence */}
      <Existence />

      {/* 5. Instagram Reels */}
      <InstagramReels />

      {/* 6. Product Carousel */}
      <ProductCarousel />
    </div>
  );
};

export default Home;
