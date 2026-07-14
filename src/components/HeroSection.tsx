import { IoSwapHorizontalOutline } from 'react-icons/io5';
import { TbTruckDelivery } from 'react-icons/tb';
import { FaCertificate } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container hero-content animate-fade-in">
        
        <div className="hero-image-container">
          <img src="/hero_necklace.png" alt="Luxurious Gold Necklace" className="hero-image" />
        </div>

        <div className="hero-text-container">
          <h1 className="hero-title">Fulfilling Your Golden Desires</h1>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-title">Gold Rings</span>
              <span className="stat-value">2000+</span>
            </div>
            <div className="stat-item">
              <span className="stat-title">Earrings</span>
              <span className="stat-value">3500+</span>
            </div>
            <div className="stat-item">
              <span className="stat-title">Pendants</span>
              <span className="stat-value">1400+</span>
            </div>
            <div className="stat-item">
              <span className="stat-title">Necklaces</span>
              <span className="stat-value">1000+</span>
            </div>
            <div className="stat-item">
              <span className="stat-title">Chains</span>
              <span className="stat-value">1500+</span>
            </div>
            <div className="stat-item">
              <span className="stat-title">Mangalsutras</span>
              <span className="stat-value">2000+</span>
            </div>
          </div>

          <div className="hero-footer">
            <span><IoSwapHorizontalOutline size={18} /> 14 days return</span>
            <div className="hero-footer-divider"></div>
            <span><TbTruckDelivery size={18} /> Free insured shipping</span>
            <div className="hero-footer-divider"></div>
            <span><FaCertificate size={16} /> Hallmark Jewellery</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
