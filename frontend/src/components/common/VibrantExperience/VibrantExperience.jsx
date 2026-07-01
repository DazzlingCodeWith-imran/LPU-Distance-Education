import React from 'react';
import './VibrantExperience.css'; // Ultra Premium Linked CSS

const VibrantExperience = () => {
  const experiences = [
    {
      id: 1,
      title: "Personal Contact Programmes",
      desc: "Interactive face-to-face sessions with expert university faculty for deep concept clarity and enhanced peer learning.",
      imgSrc: "https://www.lpude.in/images/exp-new.jpg",
      tag: "Academic Excellence"
    },
    {
      id: 2,
      title: "Placement Assistance",
      desc: "A dedicated placement cell actively connecting students with 2225+ top-tier global recruiters and career mentoring.",
      imgSrc: "https://www.lpude.in/images/placements.jpg",
      tag: "Career Success"
    },
    {
      id: 3,
      title: "Convocation",
      desc: "Grand annual convocation ceremonies on campus celebrating your proud academic achievements and milestones.",
      imgSrc: "https://www.lpude.in/images/convocation-2024.jpg",
      tag: "Grand Celebrations"
    }
  ];

  return (
    <section className="vibrant-experience-section py-5 position-relative overflow-hidden">
      {/* Subtle Ambient Background Accents */}
      <div className="vibrant-bg-glow-orange"></div>

      <div className="container position-relative z-2">
        
        {/* Luxury Typography Header */}
        <div className="text-center mb-5">
          <span className="vibrant-mini-tag">Campus Life & Beyond</span>
          <h2 className="vibrant-main-title mt-2">Vibrant LPUDE <span>Experience</span></h2>
          <div className="vibrant-lux-line mx-auto"></div>
        </div>

        {/* Premium Grid Layout */}
        <div className="row g-4 justify-content-center">
          {experiences.map((item) => (
            <div key={item.id} className="col-lg-4 col-md-6">
              <div className="lux-experience-card">
                
                {/* Elite Image Stage Area */}
                <div className="experience-image-stage">
                  <img 
                    src={item.imgSrc} 
                    alt={item.title} 
                    className="experience-core-img" 
                    loading="lazy" 
                  />
                  
                  {/* Absolute Positioned Mini Category Tag */}
                  <span className="experience-inner-tag">{item.tag}</span>
                  
                  {/* Subtle Gradient Veil Overlay */}
                  <div className="experience-curtain-overlay"></div>
                </div>

                {/* Typography details block */}
                <div className="experience-details-block">
                  <h3 className="experience-card-heading">{item.title}</h3>
                  <p className="experience-card-paragraph">{item.desc}</p>
                  
                  {/* Premium Micro Interaction Indicator */}
                  <div className="experience-action-link">
                    <span>Explore Detail</span>
                    <svg className="link-arrow-svg" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </div>

                {/* Dynamic Left Vertical Accent Bar */}
                <div className="lux-left-glow-bar"></div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VibrantExperience;