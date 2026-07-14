import React from 'react';
import { looksData } from '../data/products';

const ChooseYourLook = () => {
  return (
    <section className="choose-look-section">
      <div className="container">
        <div className="section-header" style={{ marginTop: '80px' }}>
          <h2 className="section-title">Choose Your Look</h2>
          <p className="section-subtitle">Find the perfect pieces for every occasion in your life.</p>
          <div className="section-divider"></div>
        </div>
        
        <div className="look-grid">
          {looksData.map((look) => (
            <div key={look.id} className="look-card">
              <img src={look.image} alt={look.title} className="look-img" />
              <div className="look-overlay">
                <h3>{look.title}</h3>
                <span style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '8px', display: 'block', letterSpacing: '1px' }}>{look.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseYourLook;
