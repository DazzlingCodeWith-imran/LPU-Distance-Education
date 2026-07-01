import React, { useState, useRef, useEffect } from 'react';
import './AwardsAccolades.css'; // Ultra Premium Linked CSS

const AwardsAccolades = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const trackRef = useRef(null);

  const awardsData = [
    { id: 1, title: "Knowledge Review 2023", desc: "Best Distance Education University", imgSrc: "https://www.lpude.in/images/knowledge-2023.jpg" },
    { id: 2, title: "Competition Success Review 2022", desc: "Top University for Distance Learning", imgSrc: "https://www.lpude.in/images/higher-2022-1.jpg" },
    { id: 3, title: "Higher Education Review 2019-20", desc: "Best Online Programs", imgSrc: "https://www.lpude.in/images/higher-2020.jpg" },
    { id: 4, title: "WES Award 2018", desc: "World Education Summit Award", imgSrc: "https://www.lpude.in/images/ranking8.jpg" },
    { id: 5, title: "India's Best University 2018", desc: "India's Best University Award", imgSrc: "https://www.lpude.in/images/ranking7.jpg" },
    { id: 6, title: "Career Connect 2017", desc: "Excellence in Career Connect", imgSrc: "https://www.lpude.in/images/ranking2.jpg" },
    { id: 7, title: "WES Innovation Award 2016", desc: "Innovation in Education Award", imgSrc: "https://www.lpude.in/images/ranking4.jpg" },
    { id: 8, title: "e-India 2012", desc: "e-India Excellence Award", imgSrc: "https://www.lpude.in/images/ranking3.jpg" }
  ];

  // Dynamic calculations for responsive item widths
  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, awardsData.length - 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  // Safe side checking for card boundaries
  const getTransformStyle = () => {
    const cardWidth = 300; // 280px width + 20px gap
    return {
      transform: `translate3d(-${currentIndex * cardWidth}px, 0px, 0px)`,
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    };
  };

  return (
    <section className="ultra-awards-section py-5 position-relative overflow-hidden">
      {/* Premium Backlight Ambient Radiance */}
      <div className="awards-bg-blur"></div>

      <div className="container position-relative z-2">
        
        {/* Luxury Minimal Header */}
        <div className="text-center mb-5">
          <span className="awards-mini-tag">Global Recognition</span>
          <h2 className="awards-main-title mt-2">Awards & Accolades</h2>
          <div className="awards-lux-line mx-auto"></div>
        </div>

        {/* Carousel Root Shell */}
        <div className="ultra-carousel-wrapper">
          
          {/* Navigation Controls */}
          <button 
            onClick={handlePrev} 
            className={`lux-nav-btn btn-left ${currentIndex === 0 ? 'btn-disabled' : ''}`}
            disabled={currentIndex === 0}
            aria-label="Previous Slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"></path></svg>
          </button>

          <button 
            onClick={handleNext} 
            className={`lux-nav-btn btn-right ${currentIndex >= awardsData.length - 4 ? 'btn-disabled' : ''}`}
            disabled={currentIndex >= awardsData.length - 4}
            aria-label="Next Slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6 6-6"></path></svg>
          </button>

          {/* Hidden Mask Viewport Box */}
          <div className="carousel-mask-container" ref={trackRef}>
            <div className="carousel-moving-track" style={getTransformStyle()}>
              {awardsData.map((award) => (
                <div key={award.id} className="lux-award-card">
                  
                  {/* Frosted Glass Frame for Image Logo */}
                  <div className="award-logo-frame">
                    <img src={award.imgSrc} alt={award.title} className="award-logo-img" loading="lazy" />
                    <div className="premium-shimmer-layer"></div>
                  </div>

                  {/* Typography Details Area */}
                  <div className="award-details-box text-center">
                    <h3 className="award-card-title">{award.title}</h3>
                    <p className="award-card-desc">{award.desc}</p>
                  </div>

                  {/* Top Premium Golden Accent Tag */}
                  <div className="lux-top-border"></div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AwardsAccolades;