import React from 'react';
import { IoSwapHorizontalOutline, IoDiamondOutline } from 'react-icons/io5';
import { FaCertificate } from 'react-icons/fa';
import { TbTruckDelivery } from 'react-icons/tb';

const SifaAssurance = () => {
  return (
    <section className="assurance-section">
      <div className="container">
        <div className="section-header assurance-header" style={{ marginBottom: '15px' }}>
          <h2 className="section-title">The Sifa Assurance</h2>
          <p className="section-subtitle">Crafted by experts, cherished by you.</p>
          <div className="section-divider"></div>
        </div>
        
        <div className="assurance-grid">
          <div className="assurance-item">
            <div className="assurance-icon-wrapper">
              <IoSwapHorizontalOutline className="assurance-icon" />
            </div>
            <h3>Sifa Exchange</h3>
          </div>
          <div className="assurance-item">
            <div className="assurance-icon-wrapper">
              <FaCertificate className="assurance-icon" />
            </div>
            <h3>Purity Guarantee</h3>
          </div>
          <div className="assurance-item">
            <div className="assurance-icon-wrapper">
              <TbTruckDelivery className="assurance-icon" />
            </div>
            <h3>Easy Replacements</h3>
          </div>
          <div className="assurance-item">
            <div className="assurance-icon-wrapper">
              <IoDiamondOutline className="assurance-icon" />
            </div>
            <h3>Lifetime Maintenance</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SifaAssurance;
