import React from 'react';

const CaseStudies = () => {
  return (
    <div className="about">
      <h2>Case Studies</h2>
      <div className="projects-grid">
        <div className="project-card">
          <img src="https://placehold.co/400x250/3498db/ffffff?text=Financial+App" alt="Financial Application" />
          <h3>Financial Institution Digital Transformation</h3>
          <p>We helped a regional bank modernize their legacy systems, resulting in 40% faster transaction processing and improved customer satisfaction.</p>
        </div>
        <div className="project-card">
          <img src="https://placehold.co/400x250/e74c3c/ffffff?text=Healthcare+Portal" alt="Healthcare Portal" />
          <h3>Healthcare Patient Portal</h3>
          <p>Developed a comprehensive patient portal for a healthcare network, increasing patient engagement by 60% and reducing administrative costs.</p>
        </div>
        <div className="project-card">
          <img src="https://placehold.co/400x250/2ecc71/ffffff?text=Retail+Platform" alt="Retail Platform" />
          <h3>Retail E-commerce Platform</h3>
          <p>Built a scalable e-commerce solution for a retail chain, leading to 150% increase in online sales and improved inventory management.</p>
        </div>
        <div className="project-card">
          <img src="https://placehold.co/400x250/f39c12/ffffff?text=Logistics+System" alt="Logistics System" />
          <h3>Supply Chain Optimization</h3>
          <p>Implemented an AI-powered logistics system for a manufacturing company, reducing delivery times by 35% and operational costs by 25%.</p>
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;