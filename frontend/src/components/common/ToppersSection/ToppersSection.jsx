import React from 'react';
import './ToppersSection.css';

const toppersData = [
  { id: 1, name: "Gagandeep Singh", cgpa: "9.0", course: "MA Sociology", year: "2023", img: "https://www.lpude.in/images/toppers/gagandeep-singh.webp" },
  { id: 2, name: "Nancy Behal", cgpa: "9.2", course: "MA Punjabi", year: "2022", img: "https://www.lpude.in/images/toppers/nancy-behal.webp" },
  { id: 3, name: "Pooja Bhatt", cgpa: "9.19", course: "M.Com", year: "2023", img: "https://www.lpude.in/images/toppers/pooja-bhatt.webp" },
  { id: 4, name: "Bikram Kumar", cgpa: "9.13", course: "MA Sociology", year: "2022", img: "https://www.lpude.in/images/toppers/bikram-kumar.webp" },
  { id: 5, name: "Manju", cgpa: "8.94", course: "MA Hindi", year: "2022", img: "https://www.lpude.in/images/toppers/manju.webp" },
  { id: 6, name: "Sukhwinder Kaur", cgpa: "8.94", course: "MA Hindi", year: "2023", img: "https://www.lpude.in/images/toppers/sukhwinder-kaur.webp" },
  { id: 7, name: "Simerjeet Kaur", cgpa: "8.94", course: "MA History", year: "2022", img: "https://www.lpude.in/images/toppers/simerjeet-kaur.webp" },
  { id: 8, name: "Anmol Malhotra", cgpa: "8.86", course: "MA Economics", year: "2022", img: "https://www.lpude.in/images/toppers/anmol-malhotra.webp" },
  { id: 9, name: "Parmpreet Kaur", cgpa: "8.81", course: "M.Com", year: "2022", img: "https://www.lpude.in/images/toppers/parmpreet-kaur.webp" },
  { id: 10, name: "Aim Chand", cgpa: "9.13", course: "MLIS", year: "2023", img: "https://www.lpude.in/images/toppers/aim-chand.webp" },
  { id: 11, name: "Rachana Devi", cgpa: "9.0", course: "BLIS", year: "2023", img: "https://www.lpude.in/images/toppers/rachana-devi.webp" },
  { id: 12, name: "Raminderjeet Kaur", cgpa: "9.0", course: "MA Psychology", year: "2022", img: "https://www.lpude.in/images/toppers/raminderjeet-kaur.webp" }
];

const ToppersSection = () => {
  return (
    <section className="premium-toppers-section">
      <div className="toppers-container">
        
        {/* Header Block */}
        <div className="toppers-header">
          <span className="toppers-tagline">Academic Excellence</span>
          <h2 className="toppers-main-title">Meet Our <span className="title-orange">Top Achievers</span></h2>
          <div className="accent-line"></div>
        </div>

        {/* Premium Clean Grid */}
        <div className="toppers-grid">
          {toppersData.map((topper) => (
            <div key={topper.id} className="topper-premium-card">
              
              {/* Profile Frame with CGPA Badge */}
              <div className="topper-avatar-frame">
                <img src={topper.img} alt={topper.name} className="topper-img" loading="lazy" />
                <div className="topper-gradient-shade"></div>
                <div className="cgpa-badge">
                  <span className="cgpa-label">CGPA</span>
                  <span className="cgpa-value">{topper.cgpa}</span>
                </div>
              </div>

              {/* Bio Meta details */}
              <div className="topper-details">
                <h3 className="topper-name">{topper.name}</h3>
                <div className="topper-academic-meta">
                  <span className="topper-course">{topper.course}</span>
                  <span className="topper-year">Class of {topper.year}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ToppersSection;