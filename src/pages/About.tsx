import { IoDiamondOutline, IoStarOutline, IoShieldCheckmarkOutline } from 'react-icons/io5';

const About = () => {
  return (
    <div className="about-page">
      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="container about-hero-content">
          <h1>Our Legacy of Elegance</h1>
          <p>Crafting timeless masterpieces since 1995</p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="about-story section-padding">
        <div className="container">
          <div className="story-grid">
            <div className="story-image-container">
              <img src="https://images.unsplash.com/photo-1599643478514-4a820c56a820?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Sifa Jewellery Craftsmanship" className="story-image" />
              <div className="story-badge">
                <span className="years">25+</span>
                <span className="text">Years of Trust</span>
              </div>
            </div>
            <div className="story-text">
              <h2 className="section-title">The Sifa Story</h2>
              <h3 className="story-subtitle">Where tradition meets modern elegance.</h3>
              <div className="section-divider" style={{ margin: '20px 0' }}></div>
              <p>Founded on the principles of purity, trust, and exquisite craftsmanship, Sifa Jewellery has been a beacon of luxury for over two decades. What started as a small boutique has grown into a premier destination for those who appreciate the finer things in life.</p>
              <p>We specialize in premium 1gm gold and diamond collections, meticulously designed to offer the luxurious look of solid gold at an accessible price point, without ever compromising on quality or durability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="about-values section-padding bg-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">The pillars that define our craftsmanship.</p>
            <div className="section-divider"></div>
          </div>
          
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon-wrapper">
                <IoDiamondOutline />
              </div>
              <h3>Unmatched Quality</h3>
              <p>Every piece is crafted with precision, using the finest materials to ensure lasting beauty.</p>
            </div>
            <div className="value-card">
              <div className="value-icon-wrapper">
                <IoStarOutline />
              </div>
              <h3>Artisanal Design</h3>
              <p>Our master craftsmen blend traditional techniques with contemporary aesthetics.</p>
            </div>
            <div className="value-card">
              <div className="value-icon-wrapper">
                <IoShieldCheckmarkOutline />
              </div>
              <h3>Absolute Trust</h3>
              <p>We believe in complete transparency and guarantee the purity of all our ornaments.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
