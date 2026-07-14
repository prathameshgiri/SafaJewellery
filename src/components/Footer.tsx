import { IoLogoFacebook, IoLogoInstagram, IoLogoTwitter, IoLogoYoutube, IoLocationOutline, IoCallOutline, IoMailOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wave-container">
        <svg className="footer-waves" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
          <defs>
            <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
          </defs>
          <g className="parallax">
            <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(8, 16, 23, 0.7)" />
            <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(8, 16, 23, 0.5)" />
            <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(8, 16, 23, 0.3)" />
            <use xlinkHref="#gentle-wave" x="48" y="7" fill="#081017" />
          </g>
        </svg>
      </div>
      
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col brand-col">
              <h2>Sifa Jewellery</h2>
              <p>Experience the epitome of luxury and craftsmanship with our exclusive 1gm gold and diamond collections. Elegance tailored for you.</p>
              <div className="social-links">
                <a href="#"><IoLogoFacebook /></a>
                <a href="#"><IoLogoInstagram /></a>
                <a href="#"><IoLogoTwitter /></a>
                <a href="#"><IoLogoYoutube /></a>
              </div>
            </div>
            
            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/">Our Collections</Link></li>
                <li><Link to="/">Store Locator</Link></li>
                <li><Link to="/">Contact Us</Link></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h3>Customer Care</h3>
              <ul>
                <li><a href="#">Track Order</a></li>
                <li><a href="#">Returns & Exchanges</a></li>
                <li><a href="#">Shipping Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div className="footer-col contact-col">
              <h3>Contact Us</h3>
              <div className="contact-item">
                <IoLocationOutline className="contact-icon" />
                <p>123 Diamond Street, Gold Souk, Mumbai 400001</p>
              </div>
              <div className="contact-item">
                <IoCallOutline className="contact-icon" />
                <p>+91 98765 43210</p>
              </div>
              <div className="contact-item">
                <IoMailOutline className="contact-icon" />
                <p>support@sifajewellery.com</p>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Sifa Jewellery. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
