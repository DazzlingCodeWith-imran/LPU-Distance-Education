import React from 'react';
import './CampusVisit.css';

const CampusVisit = () => {
  return (
    <section className="premium-campus-section">
      <div className="premium-container">
        <div className="premium-card">
          
          {/* Image Section - Desktop me dikhega, Phone me completely hide ho jayega */}
          <div className="premium-card__image-wrapper">
            <img 
              src="https://www.lpude.in/images/campus-visits.jpg" 
              alt="Lovely Professional University Campus" 
              className="premium-card__image"
            />
            <div className="premium-card__image-overlay"></div>
          </div>

          {/* Content Section */}
          <div className="premium-card__content">
            <span className="premium-card__tag">Explore LPU</span>
            <h2 className="premium-card__title">
              Visit Our <span className="text-highlight">Campus</span>
            </h2>
            <p className="premium-card__description">
              Experience the world-class infrastructure, state-of-the-art labs, 
              and vibrant campus life at Lovely Professional University. 
              Schedule a campus visit today to explore your future.
            </p>
            <button className="premium-card__btn">
              <span>Schedule a Visit</span>
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CampusVisit;