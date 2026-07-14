import HeroSection from '../components/HeroSection';
import ProductSection from '../components/ProductSection';
import ChooseYourLook from '../components/ChooseYourLook';

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      
      {/* Info Section Below Hero */}
      <section className="info-section">
        <div className="container animate-fade-in info-content-wrapper">
          <h2 className="info-title">1GM GOLD</h2>
          <p className="info-desc">
            Explore our exquisite collection of 1gm Gold Jewellery. Experience the same luxurious look and premium designs as solid gold without compromising on style. From beautiful Mangalsutras to elegant Earrings, Rings, and Necklaces, our 1-gram gold ornaments are intricately crafted, highly durable, and extremely affordable. Shop online or visit our store for the latest 1gm gold collections exclusively at Sifa Jewellery.
          </p>
        </div>
      </section>

      <ProductSection />
      <ChooseYourLook />
    </div>
  );
};

export default Home;
