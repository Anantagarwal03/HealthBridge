import React from 'react';
import LoginTabs from './LoginTabs';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Consult Our Trusted Doctors, Book Appointments Instantly
            </h1>
            <p className="hero-subtitle">
              Connecting Patients, Doctors, and Admins Seamlessly — Because Every Health Journey Matters.
            </p>
          </div>
          
          <div className="hero-login">
            <LoginTabs />
          </div>
        </div>
        
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Doctor consulting with smiling elderly patient" 
            className="doctor-image"
          />
          <div className="image-overlay"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;