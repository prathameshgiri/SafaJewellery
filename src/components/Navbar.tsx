import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoSearchOutline, IoHeartOutline, IoCartOutline } from 'react-icons/io5';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <div className="container topbar-content">
          <span>Get Free Shipping on All Orders PAN-INDIA.</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="container navbar-content">
          <div className="logo-container">
            <span className="logo-text">SIFA</span>
            <span className="logo-subtext">Jewellery Pvt. Ltd.</span>
          </div>
          
          <div className={`nav-links ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
            <Link to="/" className="active-link" onClick={toggleMobileMenu}>HOME</Link>
            <Link to="/about" onClick={toggleMobileMenu}>About</Link>
            <Link to="/" onClick={toggleMobileMenu}>1Gram Gold</Link>
            <Link to="/" onClick={toggleMobileMenu}>Our Collections</Link>
            <div className="nav-divider"></div>
            <a href="#" className="auth-link" onClick={toggleMobileMenu}>Sign In</a>
            <button className="btn-primary" onClick={toggleMobileMenu}>Sign Up</button>
          </div>

          <div className="nav-icons">
            <button className="icon-btn"><IoSearchOutline /></button>
            <button className="icon-btn"><IoHeartOutline /></button>
            <button className="icon-btn cart-icon">
              <IoCartOutline />
              <span className="cart-badge">0</span>
            </button>
            
            {/* Hamburger Icon */}
            <button 
              className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} 
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
