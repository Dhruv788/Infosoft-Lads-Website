import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Infosoft Lads</h3>
          <p>Providing innovative IT solutions since 2015.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <p><Link to="/" style={{ color: '#bbb' }}>Home</Link></p>
          <p><Link to="/services" style={{ color: '#bbb' }}>Our Services</Link></p>
          <p><Link to="/clients" style={{ color: '#bbb' }}>Our Clients</Link></p>
          <p><Link to="/casestudies" style={{ color: '#bbb' }}>Case Studies</Link></p>
          <p><Link to="/about" style={{ color: '#bbb' }}>About Us</Link></p>
          <p><Link to="/contact" style={{ color: '#bbb' }}>Contact Us</Link></p>
        </div>
        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>123 Business Avenue</p>
          <p>San Francisco, CA 94105</p>
          <p>+1 (555) 123-4567</p>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-media">
            <a href="#" className="social-icon">in</a> {/* LinkedIn */}
            <a href="#" className="social-icon">f</a> {/* Facebook */}
            <a href="#" className="social-icon">t</a> {/* Twitter/X */}
            <a href="#" className="social-icon">ig</a> {/* Instagram */}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Infosoft Lads. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;