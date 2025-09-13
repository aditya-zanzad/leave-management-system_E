import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Homepage.css';

const Homepage = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <div className="homepage-container">
      <header className="homepage-header">
        <div className="header-content">
          <h1>LeaveEase</h1>
          <p>Streamlined Leave Management System</p>
        </div>
      </header>

      <main className="homepage-main">
        <section className="hero-section">
          <div className="hero-content">
            <h2>Manage Leave Requests Effortlessly</h2>
            <p>
              Our platform simplifies the process of requesting, approving, and tracking leave 
              for employees and managers. Focus on what matters while we handle your leave management.
            </p>
            
            <div className="cta-buttons">
              <button className="cta-btn login-btn" onClick={handleLoginClick}>
                Sign In
              </button>
              <button className="cta-btn register-btn" onClick={handleRegisterClick}>
                Create Account
              </button>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="placeholder-image">
              <i className="fas fa-calendar-alt"></i>
            </div>
          </div>
        </section>

        <section className="features-section">
          <h3>Why Choose LeaveEase?</h3>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h4>Time Saving</h4>
              <p>Reduce administrative work with our automated leave management system.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h4>Track Balances</h4>
              <p>Easily monitor your remaining vacation, sick, and personal days.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h4>Mobile Friendly</h4>
              <p>Access the system from any device, anywhere, at any time.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="homepage-footer">
        <p>&copy; 2023 LeaveEase. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Homepage;