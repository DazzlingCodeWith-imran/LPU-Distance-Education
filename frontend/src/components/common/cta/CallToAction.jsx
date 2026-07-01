import React from 'react';
import './CallToAction.css';

const CallToAction = () => {
  return (
    <section className="premium-cta-section py-5">
      <div className="container position-relative">
        
        {/* Glow Effects */}
        <div className="cta-glow-1"></div>
        <div className="cta-glow-2"></div>
        <div className="cta-glow-3"></div>

        <div className="row justify-content-center text-center position-relative z-1">
          <div className="col-12 col-xl-10">
            
            <span className="cta-tag mb-3 d-inline-block">
              <i className="bi bi-shield-check-fill me-1"></i> 
              100% FREE EXPERT COUNSELING
            </span>

            <h2 className="cta-heading mb-3">
              LPU Distance Education —{' '}
              <span>Affordable Online Degree Programs</span>
            </h2>

            <p className="cta-description mx-auto mb-4">
              Get personalized guidance from education experts for the best LPU Distance program 
              that matches your career goals. Ideal for working professionals.
            </p>

            <div className="cta-btn-wrapper">
              <a href="tel:9316200006" className="btn premium-cta-btn">
                <i className="bi bi-telephone-fill"></i> 
                Request Call Back Now
              </a>
              <span className="cta-btn-subtext mt-2 d-block">
                <i className="bi bi-clock-history"></i> 
                Response within 10 minutes
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;