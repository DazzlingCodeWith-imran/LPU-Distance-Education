import React from 'react';
import './PremiumCTA.css';

const PremiumCTA = () => {
  return (
    <section className="ultra-cta-section">
      <div className="ultra-cta-container">
        
        {/* Decorative background element for premium depth */}
        <div className="ultra-cta-mesh"></div>
        
        <div className="ultra-cta-layout">
          
          {/* Left Column: Heading & Value Prop */}
          <div className="ultra-cta-content">
            <span className="ultra-cta-badge">Immediate Support</span>
            <h2 className="ultra-cta-title">
              Still Have <span className="text-glow">Questions?</span>
            </h2>
            <p className="ultra-cta-description">
              Don't navigate your future alone. Get instant, 1-on-1 free counseling 
              from our certified academic experts and secure the right career path today.
            </p>
            
            {/* Quick trust trust factors */}
            <div className="ultra-cta-trust-tags">
              <span className="trust-tag">✓ 100% Free Consultation</span>
              <span className="trust-tag">✓ Zero Obligations</span>
            </div>
          </div>

          {/* Right Column: Premium Action Card */}
          <div className="ultra-cta-action-zone">
            <div className="premium-action-card">
              <div className="pulse-indicator-wrapper">
                <span className="pulse-dot"></span>
                <span className="pulse-text">Counselors Online Now</span>
              </div>
              
              <p className="action-card-text">Connect directly via official helpline</p>
              
              <button className="ultra-premium-btn">
                <span className="btn-icon">📞</span>
                <span className="btn-text">Talk to an Expert</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PremiumCTA;