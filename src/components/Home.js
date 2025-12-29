import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Infosoft Lads</h1>
        <p>Providing innovative IT solutions and professional services for businesses of all sizes.</p>
      </div>
      
      <div className="services">
        <h2>Our Services</h2>
        <div className="contact-info">
          <div className="contact-item">
            <h3>Web Development</h3>
            <p>Custom websites and web applications tailored to your business needs.</p>
          </div>
          <div className="contact-item">
            <h3>Software Solutions</h3>
            <p>Comprehensive software development and consulting services.</p>
          </div>
          <div className="contact-item">
            <h3>IT Consulting</h3>
            <p>Expert advice to help your business leverage technology effectively.</p>
          </div>
        </div>
      </div>
      
      <div className="projects">
        <h2>Our Recent Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <img src="https://placehold.co/400x250/3498db/ffffff?text=E-Commerce+Platform" alt="E-Commerce Platform" />
            <h3>E-Commerce Platform</h3>
            <p>Complete online shopping solution with payment integration and inventory management.</p>
          </div>
          <div className="project-card">
            <img src="https://placehold.co/400x250/e74c3c/ffffff?text=Banking+App" alt="Banking Application" />
            <h3>Banking Application</h3>
            <p>Secure mobile banking solution with real-time transactions and account management.</p>
          </div>
          <div className="project-card">
            <img src="https://placehold.co/400x250/2ecc71/ffffff?text=Healthcare+System" alt="Healthcare Management System" />
            <h3>Healthcare System</h3>
            <p>Patient management system with appointment scheduling and medical records.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;