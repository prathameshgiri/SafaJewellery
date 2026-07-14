import React, { useRef, useState, useEffect } from 'react';
import { productsData } from '../data/products';
import { IoHeartOutline, IoStar, IoBagHandleOutline, IoArrowForward, IoArrowBack } from 'react-icons/io5';

const categories = [
  { id: 1, name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b4549e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 2, name: 'Earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 3, name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478514-4a820c56a820?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 4, name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 5, name: 'Mangalsutras', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 6, name: 'Pendants', image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
];

const ProductSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      
      if (maxScroll > 0) {
        const progress = scrollLeft / maxScroll;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth / 2 : clientWidth / 2;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const currentRef = scrollRef.current;
    if (currentRef) {
      currentRef.addEventListener('scroll', handleScroll);
      // Initialize on mount
      handleScroll();
      
      // Update on resize
      window.addEventListener('resize', handleScroll);
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section className="product-section">
      <div className="container">
        
        {/* Categories Section */}
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Explore our wide range of exquisitely crafted jewellery collections.</p>
          <div className="section-divider"></div>
        </div>
        
        <div className="category-scroll-container" ref={scrollRef}>
          <div className="category-grid">
            {categories.map((cat) => (
              <div key={cat.id} className="category-card">
                <div className="category-image-container">
                  <img src={cat.image} alt={cat.name} className="category-image" />
                </div>
                <span className="category-title">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Mobile Scroll Indicator */}
        <div className="category-scroll-indicator">
          <div className="scroll-arrow left-arrow" onClick={() => scroll('left')} style={{ cursor: 'pointer' }}>
            <IoArrowBack />
          </div>
          <div className="scroll-track">
            <div 
              className="scroll-thumb"
              style={{ transform: `translateX(${scrollProgress * 30}px)` }}
            ></div>
          </div>
          <div className="scroll-arrow right-arrow" onClick={() => scroll('right')} style={{ cursor: 'pointer' }}>
            <IoArrowForward />
          </div>
        </div>

        {/* Trending Section */}
        <div className="section-header" style={{ marginTop: '50px' }}>
          <h2 className="section-title">Trending Now</h2>
          <p className="section-subtitle">Discover our most loved and popular jewellery pieces this season.</p>
          <div className="section-divider"></div>
        </div>

        <div className="product-grid">
          {productsData.filter(p => p.category === 'Trending').map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.title} className="product-image" />
                <button className="product-wishlist-btn">
                  <IoHeartOutline />
                </button>
                <button className="product-cart-btn">
                  <IoBagHandleOutline />
                </button>
              </div>
              
              <div className="product-details">
                <div className="product-header">
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-rating">
                    <IoStar className="star-icon" />
                    <span>{product.rating.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="product-price-row">
                  <span className="current-price">Rs.{product.currentPrice}</span>
                  <span className="original-price">Rs.{product.originalPrice}</span>
                  <span className="discount-badge">{product.discount}</span>
                </div>
                
                <div className="product-actions">
                  <button className="btn-add-cart">Add to Cart</button>
                  <button className="btn-buy-now">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Best Sellers Section */}
        <div className="section-header" style={{ marginTop: '70px' }}>
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-subtitle">Our most frequently bought pieces by customers nationwide.</p>
          <div className="section-divider"></div>
        </div>

        <div className="product-grid">
          {productsData.filter(p => p.category === 'Best Seller').map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.title} className="product-image" />
                <button className="product-wishlist-btn">
                  <IoHeartOutline />
                </button>
                <button className="product-cart-btn">
                  <IoBagHandleOutline />
                </button>
              </div>
              <div className="product-details">
                <div className="product-header">
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-rating">
                    <IoStar className="star-icon" />
                    <span>{product.rating.toFixed(2)}</span>
                  </div>
                </div>
                <div className="product-price-row">
                  <span className="current-price">Rs.{product.currentPrice}</span>
                  <span className="original-price">Rs.{product.originalPrice}</span>
                  <span className="discount-badge">{product.discount}</span>
                </div>
                <div className="product-actions">
                  <button className="btn-add-cart">Add to Cart</button>
                  <button className="btn-buy-now">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dailywear Section */}
        <div className="section-header" style={{ marginTop: '70px' }}>
          <h2 className="section-title">Dailywear Jewellery</h2>
          <p className="section-subtitle">Lightweight, elegant, and perfect for your everyday look.</p>
          <div className="section-divider"></div>
        </div>

        <div className="product-grid">
          {productsData.filter(p => p.category === 'Dailywear').map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.title} className="product-image" />
                <button className="product-wishlist-btn">
                  <IoHeartOutline />
                </button>
                <button className="product-cart-btn">
                  <IoBagHandleOutline />
                </button>
              </div>
              <div className="product-details">
                <div className="product-header">
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-rating">
                    <IoStar className="star-icon" />
                    <span>{product.rating.toFixed(2)}</span>
                  </div>
                </div>
                <div className="product-price-row">
                  <span className="current-price">Rs.{product.currentPrice}</span>
                  <span className="original-price">Rs.{product.originalPrice}</span>
                  <span className="discount-badge">{product.discount}</span>
                </div>
                <div className="product-actions">
                  <button className="btn-add-cart">Add to Cart</button>
                  <button className="btn-buy-now">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductSection;
