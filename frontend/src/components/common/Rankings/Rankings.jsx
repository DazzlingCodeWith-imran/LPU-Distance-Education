import React from 'react';
import './Rankings.css'; // Apni CSS file ko link karein

const Rankings = () => {
  const rankingCards = [
    {
      id: 1,
      imgSrc: "https://www.lpude.in/images/home-slider/the-2025-rank.webp",
      alt: "THE Rankings 2026",
      title: "THE Rankings 2026",
      desc: "5th amongst top universities of India"
    },
    {
      id: 2,
      imgSrc: "https://www.lpude.in/images/home-slider/wrui-2023.jpg",
      alt: "WURI 2024",
      title: "WURI 2024",
      desc: "4th in India among govt & private universities"
    },
    {
      id: 3,
      imgSrc: "https://www.lpude.in/images/nirf-2025.jpg",
      alt: "NIRF 2025",
      title: "NIRF 2025",
      desc: "Ranked 31st amongst all universities"
    }
  ];

  return (
    <section className="premium-rankings-section py-5">
      <div className="container">
        
        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="ranking-mini-tag">Global Benchmarks</span>
          <h2 className="ranking-main-heading mt-2">
            Rankings & <span>Recognitions</span>
          </h2>
          <div className="ranking-heading-line mx-auto mt-3"></div>
        </div>

        {/* Responsive Grid Layout */}
        <div className="row g-4 justify-content-center max-w-container">
          {rankingCards.map((card) => (
            <div key={card.id} className="col-12 col-md-6 col-lg-4">
              <div className="premium-ranking-card">
                
                {/* Top Border Glow Decorator */}
                <div className="card-top-glow"></div>
                
                {/* Image Wrap Box */}
                <div className="ranking-img-wrapper">
                  <img 
                    src={card.imgSrc} 
                    alt={card.alt} 
                    className="ranking-display-img"
                  />
                </div>

                {/* Content Box */}
                <div className="ranking-card-body">
                  <h4 className="ranking-title">{card.title}</h4>
                  <p className="ranking-highlight-desc">{card.desc}</p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Rankings;