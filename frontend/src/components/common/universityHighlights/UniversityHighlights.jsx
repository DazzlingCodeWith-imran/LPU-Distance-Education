import React from 'react';
import './UniversityHighlights.css'; // Premium CSS file linked below

const UniversityHighlights = () => {
  const highlightsData = [
    {
      id: 1,
      title: "PM Inaugurated 106th ISC",
      desc: "Prime Minister inaugurated the 106th Indian Science Congress hosted at LPU.",
      imgSrc: "https://www.lpude.in/images/home-slider/slide4.jpg"
    },
    {
      id: 2,
      title: "19th Asian Games",
      desc: "LPU students won medals at the 19th Asian Games, bringing glory to the university.",
      imgSrc: "https://www.lpude.in/images/19th-asian-games.jpg"
    },
    {
      id: 3,
      title: "Spectra 2024",
      desc: "LPU's mega cultural fest with national and international performers.",
      imgSrc: "https://www.lpude.in/images/spectra-2024.jpg"
    },
    {
      id: 4,
      title: "One India 2025",
      desc: "Celebrating India's diversity with cultural performances from all states.",
      imgSrc: "https://www.lpude.in/images/one-india2025.webp"
    },
    {
      id: 5,
      title: "15th Annual Sports Meet",
      desc: "Annual sports meet featuring 50+ disciplines and thousands of participants.",
      imgSrc: "https://www.lpude.in/images/15th-annual-sports-meet.jpg"
    },
    {
      id: 6,
      title: "One World 2025",
      desc: "International cultural festival with 60+ countries participating.",
      imgSrc: "https://www.lpude.in/images/one-world-2025.jpg"
    }
  ];

  return (
    <section className="premium-highlights-section py-5">
      <div className="container">
        
        {/* Section Title Header */}
        <div className="text-center mb-5">
          <span className="highlights-upper-tag">Life At Campus</span>
          <h2 className="highlights-main-title mt-2">
            University <span>Highlights</span>
          </h2>
          <div className="highlights-heading-line mx-auto mt-3"></div>
        </div>

        {/* Premium Grid Layout */}
        <div className="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-3">
          {highlightsData.map((item) => (
            <div key={item.id} className="col">
              <div className="premium-highlight-card">
                
                {/* Image Box Frame with Soft Dark Overlay */}
                <div className="highlight-img-box">
                  <img src={item.imgSrc} alt={item.title} className="highlight-img" loading="lazy" />
                  <div className="card-hover-overlay"></div>
                </div>

                {/* Text Content Block */}
                <div className="highlight-content-body">
                  <h3 className="highlight-title">{item.title}</h3>
                  <p className="highlight-desc">{item.desc}</p>
                  
                  {/* Subtle Accent Bottom Line indicator */}
                  <div className="card-bottom-bar"></div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default UniversityHighlights;