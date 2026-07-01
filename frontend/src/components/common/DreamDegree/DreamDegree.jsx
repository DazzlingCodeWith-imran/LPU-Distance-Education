import React from 'react';
import './DreamDegree.css'; // Ultra Premium Linked CSS

const DreamDegree = () => {
  return (
    <section className="ultra-degree-section py-5 position-relative overflow-hidden">
      {/* Soft Orange Theme Backdrop Orbs */}
      <div className="degree-mesh-glow-1"></div>
      <div className="degree-mesh-glow-2"></div>

      <div className="container position-relative z-2">
        <div className="row align-items-center justify-content-center">
          
          {/* Left Text Column: Compelling Pitch & CTA */}
          <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0 order-2 order-lg-1">
            <span className="degree-upper-badge">UGC-DEB Recognized Degree</span>
            
            <h2 className="degree-main-headline mt-3">
              Get Your Dream Degree <span>from LPU Punjab</span>
            </h2>
            
            <p className="degree-description mt-3">
              Earn a UGC-recognized degree from Lovely Professional University through distance education in Punjab. Enjoy the **same degree value** as regular campus programs — completely valid for government jobs, corporate careers, and higher education globally.
            </p>

            {/* High Converting Ultra-Premium Shimmer CTA Button */}
            <div className="degree-btn-wrapper mt-4 pt-2">
              <button className="btn ultra-lux-cta-btn" aria-label="Apply Now for Degree">
                <span className="btn-text-content">Apply Now — Start Your Journey</span>
                <span className="lux-shimmer-sweep"></span>
                <svg className="lux-arrow-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column: Premium Glowing Framed Degree Image */}
          <div className="col-lg-5 offset-lg-1 text-center order-1 order-lg-2 mb-4 mb-lg-0">
            <div className="premium-degree-frame-wrapper">
              
              {/* Luxury Frame Borders */}
              <div className="frame-corner corner-tl"></div>
              <div className="frame-corner corner-tr"></div>
              <div className="frame-corner corner-bl"></div>
              <div className="frame-corner corner-br"></div>
              
              {/* Inner Glowing Shadow Frame */}
              <div className="degree-image-pod shadow-lg">
                <img 
                  src="https://www.lpude.in/images/degree.jpg" 
                  alt="LPU Distance Education Degree Certificate Punjab" 
                  className="degree-img-fluid"
                  loading="lazy"
                />
                {/* Subtle Interactive Reflection Layer */}
                <div className="glass-lens-overlay"></div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DreamDegree;