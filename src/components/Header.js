import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="navbar">
        <Link to="/" className="logo">Infosoft Lads</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/clients">Our Clients</Link>
          <Link to="/casestudies">Case Studies</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;