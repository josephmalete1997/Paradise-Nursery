import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="company-name"><i className="fas fa-leaf"></i> Paradise Nursery</h1>
          <div className="company-description">
            <p>
              Welcome to Paradise Nursery, where we bring nature's beauty directly to your home. 
              Our carefully curated collection of houseplants transforms any space into a lush, 
              green sanctuary. From easy-care succulents perfect for beginners to statement plants 
              that command attention, we have something for every plant lover.
            </p>
            <p>
              Each plant in our collection is hand-selected for quality and health, ensuring you 
              receive vibrant, thriving plants that will flourish in your care. Whether you're 
              looking to purify your air, add a pop of green to your workspace, or create an 
              indoor jungle, Paradise Nursery is your trusted partner in plant parenthood.
            </p>
          </div>
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
