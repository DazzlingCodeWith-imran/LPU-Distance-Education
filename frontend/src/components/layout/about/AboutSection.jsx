import React from 'react';
import './AboutSection.css'; 

const AboutSection = () => {
  return (
    <section className="premium-about-section py-5 px-3">
      <div className="container text-center">
        
        {/* Subtle Mini Tag */}
        <span className="section-subtitle text-uppercase mb-2 d-inline-block">
          Welcome to Authorized Admission Center
        </span>

        {/* Main Premium Heading */}
        <h2 className="section-title mb-4">
          LPU Distance Education <span>in Punjab</span>
        </h2>

        {/* Minimal Divider Line */}
        <div className="title-divider mb-4 mx-auto"></div>

        {/* Main Catchy Paragraph */}
        <p className="section-description mx-auto lead mb-4">
          Explore comprehensive <strong>LPU distance courses</strong>, robust <strong>LPU online courses</strong>, and flexible distance learning programs from <strong>Lovely Professional University</strong> — India's prestigious NAAC A++ graded university. Achieve your goals with specialized programs tailored for career growth.
        </p>

        {/* Highlighting Trust Badges / Quick Metrics */}
        <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3 mt-4 section-badges">
          <span className="badge-item"><i className="bi bi-patch-check-fill"></i> LPU Online MBA / MCA / BBA / BCA</span>
          <span className="badge-item"><i className="bi bi-mortarboard-fill"></i> 20+ Flexible Degrees</span>
          <span className="badge-item"><i className="bi bi-geo-alt-fill"></i> Across Jalandhar, Ludhiana, Amritsar & Patiala</span>
          <span className="badge-item highlight"><i className="bi bi-briefcase-fill"></i> Ideal for Working Professionals</span>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;