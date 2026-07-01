import React, { useState, useRef } from 'react';
import './WorkshopsSeminars.css'; // Premium Linked CSS

const WorkshopsSeminars = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef(null);

  const seminarData = [
    { id: 1, title: "Management Seminar", imgSrc: "https://www.lpude.in/images/full/seminar-1.jpg", category: "Business" },
    { id: 2, title: "IT Workshop", imgSrc: "https://www.lpude.in/images/full/seminar-2.jpg", category: "Technology" },
    { id: 3, title: "Commerce Seminar", imgSrc: "https://www.lpude.in/images/full/seminar-3.jpg", category: "Finance" },
    { id: 4, title: "Arts & Humanities Workshop", imgSrc: "https://www.lpude.in/images/full/seminar-4.jpg", category: "Creative" },
    { id: 5, title: "Library Science Seminar", imgSrc: "https://www.lpude.in/images/full/seminar-5.jpg", category: "Research" }
  ];

  const handleNext = () => {
    // Dynamic boundary check (adjust total slides visible based on requirements)
    setCurrentIndex((prev) => Math.min(prev + 1, seminarData.length - 3));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const getTransformStyle = () => {
    const cardWidth = 340; // 320px item card width + 20px dynamic layout gap
    return {
      transform: `translate3d(-${currentIndex * cardWidth}px, 0px, 0px)`,
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    };
  };

  return (
    <section className="ultra-workshops-section py-5 position-relative overflow-hidden">
      {/* Delicate Orange Ambient Glow Backdrops */}
      <div className="workshops-bg-glow"></div>

      <div className="container position-relative z-2">
        
        {/* Luxury Section Header */}
        <div className="text-center mb-5">
          <span className="workshops-mini-tag">Skill Development</span>
          <h2 className="workshops-main-title mt-2">Workshops & <span>Seminars</span></h2>
          <div className="workshops-lux-line mx-auto"></div>
        </div>

        {/* Carousel Framework Shell */}
        <div className="ultra-carousel-wrapper">
          
          {/* Luxury Navigation Buttons */}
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
            className={`lux-nav-btn btn-right ${currentIndex >= seminarData.length - 3 ? 'btn-disabled' : ''}`}
            disabled={currentIndex >= seminarData.length - 3}
            aria-label="Next Slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
          </button>

          {/* Hidden Mask Viewport */}
          <div className="carousel-mask-container" ref={trackRef}>
            <div className="carousel-moving-track" style={getTransformStyle()}>
              {seminarData.map((seminar) => (
                <div key={seminar.id} className="lux-seminar-card">
                  
                  {/* Premium Image Framework */}
                  <div className="seminar-image-frame">
                    <img src={seminar.imgSrc} alt={seminar.title} className="seminar-core-img" loading="lazy" />
                    <span className="seminar-floating-badge">{seminar.category}</span>
                    <div className="seminar-lens-overlay"></div>
                  </div>

                  {/* Premium Details Box */}
                  <div className="seminar-details-box text-center">
                    <h3 className="seminar-card-title">{seminar.title}</h3>
                    <div className="seminar-micro-divider mx-auto"></div>
                  </div>

                  {/* Top Premium Theme Orange Accent Strip */}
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

export default WorkshopsSeminars;