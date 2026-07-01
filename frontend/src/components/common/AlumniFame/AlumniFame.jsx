import React, { useRef } from 'react';
import './AlumniFame.css';

const alumniData = [
  { id: 1, name: "Abhishek Verma", degree: "MA (Psychology) — 2023", desc: "International Level Archer & Arjuna Awardee", img: "https://www.lpuonline.com/images/fame/abhishek.jpg" },
  { id: 2, name: "Pooja", degree: "MA (Psychology) — 2024", desc: "First Indian Para-Olympian Woman in Archery", img: "https://www.lpuonline.com/images/fame/pooja.jpg" },
  { id: 3, name: "Jagdish Singh", degree: "MBA — 2023", desc: "Lieutenant Colonel, Indian Army", img: "https://www.lpuonline.com/images/fame/jagdish.jpg" },
  { id: 4, name: "Vishwanath Yadav", degree: "MBA — 2023", desc: "Deputy General Manager, State Bank Of India", img: "https://www.lpuonline.com/images/fame/vishwanath.jpg" },
  { id: 5, name: "Dr. Rakesh Aggarwal", degree: "MBA — 2014", desc: "Inspector General of Police, Govt of Punjab", img: "https://www.lpuonline.com/images/dr-rakesh-aggarwal.jpg" },
  { id: 6, name: "Dr. Tarundeep Kaur", degree: "MBA — 2020", desc: "Additional Income Tax Commissioner, Govt of India", img: "https://www.lpuonline.com/images/dr-trundeep-kaur.jpg" },
  { id: 7, name: "Sukhmeet Singh", degree: "BA — 2019", desc: "International Level Rower & Gold Medalist in Asian Games", img: "https://www.lpuonline.com/images/sukhmeet-singh.jpg" },
  { id: 8, name: "Dr. Anil Kumar Yadav", degree: "MA Education — 2020", desc: "General Manager, Reserve Bank of India", img: "https://www.lpuonline.com/images/anil-yadav.jpg" },
  { id: 9, name: "Vishal Kumar Dudeja", degree: "MBA — 2023", desc: "Deputy Manager, State Bank Of India", img: "https://www.lpuonline.com/images/fame/vishal.jpg" },
  { id: 10, name: "Vishal Gaurav", degree: "MA (English) — 2024", desc: "Assistant Vice President, Capital Small Finance Bank", img: "https://www.lpuonline.com/images/fame/vishal-gaurav.jpg" },
  { id: 11, name: "Sanjay Chakraborty", degree: "MA (Economics) — 2024", desc: "Global Sales & Marketing Director, Pictor Diagnostics", img: "https://www.lpuonline.com/images/fame/sanjay.jpg" },
  { id: 12, name: "Dr. Sundar Srinivasan", degree: "MBA — 2022", desc: "General Manager, Samsung Electronics (R&D), Bangalore", img: "https://www.lpuonline.com/images/fame1.jpg" },
  { id: 13, name: "Gurpreet Singh", degree: "MBA — 2020", desc: "International Level Olympian Shooter & Arjuna Awardee", img: "https://www.lpuonline.com/images/gurpreet-singh.jpg" },
  { id: 14, name: "Gurdev Singh Mann", degree: "BA — 2019", desc: "Member of Legislative Assembly (MLA), Nabha, Punjab", img: "https://www.lpuonline.com/images/gurdev.jpg" },
  { id: 15, name: "Lakshmi Sharma", degree: "BA — 2020", desc: "Treasury Officer, Finance Dept, Govt of Punjab", img: "https://www.lpuonline.com/images/lakshmi-sharma.jpg" },
  { id: 16, name: "Pushpender Gangwar", degree: "MSc. IT — 2020", desc: "Deputy Commandant, Border Security Force (BSF)", img: "https://www.lpuonline.com/images/pushpender-gangwar.jpg" }
];

const AlumniFame = () => {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 300; // Ek click pe dynamic premium shift
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="fame-section">
      <div className="fame-container">
        
        {/* Header Section */}
        <div className="fame-header">
          <span className="fame-subtitle">Our Pride & Inspiration</span>
          <h2 className="fame-title">Hall of Fame — <span className="highlight">Our Prominent Alumni</span></h2>
          <div className="title-bar"></div>
        </div>

        {/* Carousel Wrapper */}
        <div className="fame-carousel-wrapper">
          
          {/* Navigation Buttons */}
          <button className="nav-btn prev" onClick={() => scroll('left')} aria-label="Previous">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          
          <button className="nav-btn next" onClick={() => scroll('right')} aria-label="Next">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
          </button>

          {/* Cards Track */}
          <div className="fame-track" ref={sliderRef}>
            {alumniData.map((alumni) => (
              <div key={alumni.id} className="alumni-card">
                <div className="image-container">
                  <img src={alumni.img} alt={alumni.name} loading="lazy" />
                  <div className="image-overlay"></div>
                  <span className="degree-tag">{alumni.degree.split('—')[1]}</span>
                </div>
                <div className="info-container">
                  <h3 className="alumni-name">{alumni.name}</h3>
                  <p className="alumni-degree">{alumni.degree.split('—')[0]}</p>
                  <p className="alumni-desc">{alumni.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AlumniFame;