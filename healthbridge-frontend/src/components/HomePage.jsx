import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [userRole, setUserRole] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token) {
      navigate('/');
      return;
    }
    
    setUserRole(role);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const specialties = [
    {
      name: 'Orthopedics',
      icon: '🦴',
      color: 'orthopedics',
      description: 'Bone, Joint & Muscle Care',
      gradient: 'linear-gradient(135deg, #fef3c7, #fbbf24)'
    },
    {
      name: 'Oncology',
      icon: '🎗️',
      color: 'oncology',
      description: 'Cancer Treatment & Care',
      gradient: 'linear-gradient(135deg, #d1fae5, #10b981)'
    },
    {
      name: 'Cardiology',
      icon: '❤️',
      color: 'cardiology',
      description: 'Heart & Cardiovascular Care',
      gradient: 'linear-gradient(135deg, #fce7f3, #ec4899)'
    },
    {
      name: 'Gastroenterology',
      icon: '🫁',
      color: 'gastroenterology',
      description: 'Digestive System Care',
      gradient: 'linear-gradient(135deg, #dbeafe, #3b82f6)'
    },
    {
      name: 'Neurology',
      icon: '🧠',
      color: 'neurology',
      description: 'Brain & Nervous System',
      gradient: 'linear-gradient(135deg, #ede9fe, #8b5cf6)'
    },
    {
      name: 'Nephrology',
      icon: '🫘',
      color: 'nephrology',
      description: 'Kidney & Urinary Care',
      gradient: 'linear-gradient(135deg, #ccfbf1, #14b8a6)'
    }
  ];

  const handleSpecialtyClick = (specialty) => {
    if (userRole === 'ROLE_USER') {
      navigate('/book-appointment', { state: { specialty: specialty.name } });
    } else {
      alert(`${specialty.name} department - More information coming soon!`);
    }
  };

  return (
    <div className="homepage">
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <div className="brand-icon">🏥</div>
            <span className="brand-text">HealthBridge</span>
          </div>
          
          <div className="nav-links">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          
          <div className="nav-actions">
            <span className="user-info">Welcome, {userRole?.replace('ROLE_', '')}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Consult Our Trusted Doctors,{' '}
              <span className="hero-highlight">Book Appointments Instantly</span>
            </h1>
            <p className="hero-subtitle">
              Connecting Patients, Doctors, and Admins Seamlessly – Because Every Health Journey Matters.
            </p>
            
            {userRole === 'ROLE_USER' && (
              <div className="hero-actions">
                <button 
                  onClick={() => navigate('/book-appointment')}
                  className="cta-button primary"
                >
                  Book Appointment Now
                </button>
                <button 
                  onClick={() => navigate('/my-appointments')}
                  className="cta-button secondary"
                >
                  View My Appointments
                </button>
              </div>
            )}
          </div>
          
          <div className="hero-image">
            <div className="floating-card card-1">
              <div className="card-icon">👨⚕️</div>
              <div className="card-text">Expert Doctors</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">📅</div>
              <div className="card-text">Easy Booking</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">🏥</div>
              <div className="card-text">Quality Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* Centres of Excellence */}
      <section className="specialties-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Centres of Excellence</h2>
            <p className="section-subtitle">
              World-class medical care across multiple specialties with state-of-the-art facilities
            </p>
          </div>
          
          <div className="specialties-grid">
            {specialties.map((specialty, index) => (
              <div
                key={specialty.name}
                className={`specialty-card ${specialty.color}`}
                onClick={() => handleSpecialtyClick(specialty)}
                style={{ 
                  background: specialty.gradient,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="specialty-icon">{specialty.icon}</div>
                <h3 className="specialty-name">{specialty.name}</h3>
                <p className="specialty-description">{specialty.description}</p>
                <div className="specialty-arrow">→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="section-container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Expert Doctors</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50k+</div>
              <div className="stat-label">Happy Patients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="brand-icon">🏥</div>
            <span className="brand-text">HealthBridge</span>
          </div>
          <p className="footer-text">
            Your trusted healthcare companion for a better tomorrow
          </p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;