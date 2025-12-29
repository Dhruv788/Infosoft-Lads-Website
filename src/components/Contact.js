import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Send data to backend
      const response = await axios.post('/api/user-data', formData);
      
      if (response.data.success) {
        setSubmitStatus('success');
        alert(`Thank you ${formData.name}! Your message has been received. We'll contact you at ${formData.email} soon.`);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
        alert('There was an error sending your message. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      alert('There was an error sending your message. Please try again.');
      console.error('Error:', error);
    }
  };

  return (
    <div className="contact">
      <h2>Contact Us</h2>
      
      <div className="contact-info">
        <div className="contact-item">
          <h3>Address</h3>
          <p>123 Business Avenue<br />
          Tech Park, Suite 500<br />
          San Francisco, CA 94105</p>
        </div>
        <div className="contact-item">
          <h3>Phone</h3>
          <p>+1 (555) 123-4567</p>
        </div>
        <div className="contact-item">
          <h3>Email</h3>
          <p>info@infosoftlads.com</p>
        </div>
      </div>
      
      <h3>Send us a Message</h3>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Your Name" 
          value={formData.name}
          onChange={handleChange}
          required 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Your Email" 
          value={formData.email}
          onChange={handleChange}
          required 
        />
        <input 
          type="text" 
          name="subject" 
          placeholder="Subject" 
          value={formData.subject}
          onChange={handleChange}
        />
        <textarea 
          name="message" 
          placeholder="Your Message" 
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit" className="btn">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;