import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h2>Shop</h2>
          <ul>
            <li><a href="#all-products">All Products</a></li>
            <li><a href="#new-arrivals">New Arrivals</a></li>
            <li><a href="#best-sellers">Best Sellers</a></li>
            <li><a href="#categories">Categories</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Support</h2>
          <ul>
            <li><a href="#buyer-central">Buyer Central</a></li>
            <li><a href="#help-center">Help Center</a></li>
            <li><a href="#shipping-returns">Shipping & Returns</a></li>
            <li><a href="#contact-us">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Company</h2>
          <ul>
            <li><a href="#about-us">About Us</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#become-a-supplier">Become a Supplier</a></li>
            <li><a href="#privacy-policy">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-section social-media">
          <h2>Amazon</h2>
          <div className="social-icons">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://twitter.com" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2025 Amazon-Store. Designed by SA.</p>
      </div>
    </footer>
  );
};

export default Footer;