import React from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import SpecialtiesGrid from './SpecialtiesGrid';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <HeroSection />
      <SpecialtiesGrid />
    </div>
  );
};

export default LandingPage;