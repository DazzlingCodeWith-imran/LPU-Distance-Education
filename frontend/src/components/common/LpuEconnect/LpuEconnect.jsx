import React from 'react';
import './LpuEconnect.css'; // High-End Theme Linked CSS

const LpuEconnect = () => {
  const portalFeatures = [
    {
      id: 1,
      title: "Online Classes",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="14" x="2" y="3" rx="2"></rect>
          <line x1="8" x2="16" y1="21" y2="21"></line>
          <line x1="12" x2="12" y1="17" y2="21"></line>
        </svg>
      )
    },
    {
      id: 2,
      title: "e-Study Material",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 7v14"></path>
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: "Recorded Lectures",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"></path>
          <rect x="2" y="6" width="14" height="12" rx="2"></rect>
        </svg>
      )
    },
    {
      id: 4,
      title: "Discussion Forums",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      )
    }
  ];

  return (
    <section className="ultra-econnect-section py-5 position-relative overflow-hidden">
      {/* Background Soft Glow Aura */}
      <div className="econnect-bg-glow"></div>

      <div className="container position-relative z-2">
        
        {/* Luxury Typography Header */}
        <div className="text-center mb-5">
          <span className="econnect-mini-badge">Digital Learning Hub</span>
          <h2 className="econnect-main-title mt-2">LPU <span>e-Connect</span></h2>
          <div className="econnect-lux-line mx-auto"></div>
        </div>

        {/* Master Architectural Showcase Board */}
        <div className="max-width-matrix mx-auto">
          <div className="lux-econnect-board">
            
            {/* Cinematic Banner Pod */}
            <div className="econnect-banner-stage">
              <img 
                src="https://www.lpude.in/images/econnect-banner.png" 
                alt="LPU e-Connect Online Platform" 
                className="econnect-core-banner-img"
              />
              <div className="econnect-banner-veil"></div>
            </div>

            {/* Platform Feature Workspace Area */}
            <div className="econnect-content-hub p-4 p-md-5 text-center">
              <p className="econnect-lead-paragraph mx-auto mb-5">
                LPU e-Connect is an integrated online learning management system providing <b>24/7 seamless access</b> to high-quality study materials, recorded academic lectures, live online classes, and collaborative discussion forums tailored for distance education success.
              </p>

              {/* Grid System Infrastructure */}
              <div className="row g-4 justify-content-center">
                {portalFeatures.map((feat) => (
                  <div key={feat.id} className="col-6 col-md-3">
                    <div className="lux-feature-pod">
                      
                      {/* Fluid Micro Icon Frame */}
                      <div className="feature-icon-wrapper mx-auto mb-3">
                        {feat.icon}
                      </div>

                      <h3 className="feature-pod-title">{feat.title}</h3>
                      
                      {/* Subtle Background Inner Accents */}
                      <div className="pod-hover-accent"></div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default LpuEconnect;