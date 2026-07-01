import React, { useState, useRef } from 'react';
import './StudentInduction.css'; // Premium UI Linked CSS

const StudentInduction = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef(null);

  const inductionData = [
    { id: 1, title: "Student Induction Programme", imgSrc: "https://www.lpude.in/images/full/induction2.jpg", tag: "Fresh Beginnings" },
    { id: 2, title: "Orientation Session", imgSrc: "https://www.lpude.in/images/full/induction3.jpg", tag: "Academic Roadmap" },
    { id: 3, title: "Welcome Ceremony", imgSrc: "https://www.lpude.in/images/full/induction4.jpg", tag: "Campus Life" }
  ];

  const handleNext = () => {
    // Standard validation bounds for item shifting
    setCurrentIndex((prev) => Math.min(prev + 1, inductionData.length - 2));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const getTransformStyle = () => {
    // 48% basis calculation + 24px layout gaps spacing translation matrix
    const shiftOffset = trackRef.current ? (trackRef.current.offsetWidth * 0.49) + 16 : 320;
    return {
      transform: `translate3d(-${currentIndex * shiftOffset}px, 0px, 0px)`,
      transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)'
    };
  };

  return (
    <section className="ultra-induction-section py-5 position-relative overflow-hidden">
      {/* Premium Warm Lighting Effect behind Slider */}
      <div className="induction-bg-glow-ring"></div>

      <div className="container position-relative z-2">
        
        {/* Luxury Section Main Header */}
        <div className="text-center mb-5">
          <span className="induction-mini-badge">Onboarding Excellence</span>
          <h2 className="induction-main-title mt-2">Student <span>Induction</span></h2>
          <div className="induction-lux-line mx-auto"></div>
        </div>

        {/* Outer Max-Width Shell Frame wrapper */}
        <div className="ultra-carousel-wrapper max-width-matrix mx-auto">
          
          {/* Elite Circle Interactive Navigation Control Toggles */}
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
            className={`lux-nav-btn btn-right ${currentIndex >= inductionData.length - 2 ? 'btn-disabled' : ''}`}
            disabled={currentIndex >= inductionData.length - 2}
            aria-label="Next Slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
          </button>

          {/* Mask Frame Viewport */}
          <div className="carousel-mask-container" ref={trackRef}>
            <div className="carousel-moving-track" style={getTransformStyle()}>
              {inductionData.map((item) => (
                <div key={item.id} className="lux-induction-card">
                  
                  {/* High Definition Image Component Box */}
                  <div className="induction-image-pod">
                    <img src={item.imgSrc} alt={item.title} className="induction-core-img" loading="lazy" />
                    <span className="induction-floating-tag">{item.tag}</span>
                    <div className="induction-glass-tint"></div>
                  </div>

                  {/* Typography Content Box Area */}
                  <div className="induction-details-box text-center">
                    <h3 className="induction-card-title">{item.title}</h3>
                    <div className="induction-lux-indicator"></div>
                  </div>

                  {/* Micro Golden Highlight Border Line */}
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

export default StudentInduction;