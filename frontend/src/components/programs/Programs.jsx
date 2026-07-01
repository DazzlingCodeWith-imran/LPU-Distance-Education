import React, { useState } from 'react';
import './Programs.css'; // Premium CSS file linked below

const ProgramsFilter = () => {
  // Initial active state 'PG' rakha hai (Aap isko apne hisab se 'UG' ya 'Diploma' bhi kar sakte hain)
  const [activeTab, setActiveTab] = useState('PG');

  // Complete Dataset combining all your courses
  const allPrograms = [
    // === POST GRADUATE (PG) PROGRAMS ===
    { id: 1, type: "PG", code: "MBA", name: "Master of Business Administration", duration: "2 Years", fee: "₹16,500/sem", specs: "12 Specializations", img: "https://www.lpude.in/images/explore-program/mba.jpg" },
    { id: 2, type: "PG", code: "MCA", name: "Master of Computer Applications", duration: "2 Years", fee: "₹16,500/sem", specs: "5 Specializations", img: "https://www.lpude.in/images/explore-program/mca.jpg" },
    { id: 3, type: "PG", code: "M.Com", name: "Master of Commerce", duration: "2 Years", fee: "₹10,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/mcom.jpg" },
    { id: 4, type: "PG", code: "M.Sc. IT", name: "M.Sc. Information Technology", duration: "2 Years", fee: "₹16,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/msc-it.jpg" },
    { id: 5, type: "PG", code: "MA English", name: "M.A. English", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-english.jpg" },
    { id: 6, type: "PG", code: "MA History", name: "M.A. History", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-history.jpg" },
    { id: 7, type: "PG", code: "MA Hindi", name: "M.A. Hindi", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-hindi.jpg" },
    { id: 8, type: "PG", code: "MA Punjabi", name: "M.A. Punjabi", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-punjabi.jpg" },
    { id: 9, type: "PG", code: "MA Pol. Sci.", name: "M.A. Political Science", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-political-science.jpg" },
    { id: 10, type: "PG", code: "MA Maths", name: "M.A. Mathematics", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-mathematics.jpg" },
    { id: 11, type: "PG", code: "MA Sociology", name: "M.A. Sociology", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-sociology.jpg" },
    { id: 12, type: "PG", code: "MA Education", name: "M.A. Education", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-education.jpg" },
    { id: 13, type: "PG", code: "MA Economics", name: "M.A. Economics", duration: "2 Years", fee: "₹8,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/ma-economics.jpg" },
    { id: 14, type: "PG", code: "MLIS", name: "Master of Library & Information Science", duration: "1 Year", fee: "₹7,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/mlis.jpg" },

    // === UNDER GRADUATE (UG) PROGRAMS ===
    { id: 15, type: "UG", code: "BBA", name: "Bachelor of Business Administration", duration: "3 Years", fee: "₹11,500/sem", specs: "Standard / Retail", img: "https://www.lpude.in/images/explore-program/mba.jpg" },
    { id: 16, type: "UG", code: "BCA", name: "Bachelor of Computer Applications", duration: "3 Years", fee: "₹12,500/sem", specs: "Tech Focused", img: "https://www.lpude.in/images/explore-program/mca.jpg" },
    { id: 17, type: "UG", code: "B.Com", name: "Bachelor of Commerce", duration: "3 Years", fee: "₹8,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/mcom.jpg" },
    { id: 18, type: "UG", code: "B.Sc. IT", name: "B.Sc. Information Technology", duration: "3 Years", fee: "₹12,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/msc-it.jpg" },
    { id: 19, type: "UG", code: "BA", name: "Bachelor of Arts", duration: "3 Years", fee: "₹6,000/sem", specs: "Multiple Combinations", img: "https://www.lpude.in/images/explore-program/ma-english.jpg" },
    { id: 20, type: "UG", code: "BLIS", name: "Bachelor of Library & Information Science", duration: "1 Year", fee: "₹7,000/sem", specs: null, img: "https://www.lpude.in/images/explore-program/mlis.jpg" },

    // === DIPLOMA PROGRAMS ===
    { id: 21, type: "Diploma", code: "DBA", name: "Diploma in Business Administration", duration: "1 Year", fee: "₹13,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/dba.jpg" },
    { id: 22, type: "Diploma", code: "DCA", name: "Diploma in Computer Applications", duration: "1 Year", fee: "₹13,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/dca.jpg" },
    { id: 23, type: "Diploma", code: "DLIS", name: "Diploma in Library & Information Science", duration: "1 Year", fee: "₹7,500/sem", specs: null, img: "https://www.lpude.in/images/explore-program/dlis.jpg" }
  ];

  // Pure JavaScript array filter logic jo state badalne par turant update hota hai
  const filteredPrograms = allPrograms.filter(prog => prog.type === activeTab);

  return (
    <section className="premium-programs-section py-5" id="programs">
      <div className="container">
        
        {/* Top Header Section */}
        <div className="text-center mb-5">
          <span className="programs-upper-tag">Premium Learning Hub</span>
          <h2 className="programs-main-title mt-2">
            LPU Online & Distance <span>Education Programs</span>
          </h2>
          <p className="programs-subtitle mx-auto mt-2">
            Choose from 23+ UGC-DEB recognized online & distance programs for students and working professionals across Punjab
          </p>
        </div>

        {/* Dynamic Filter Pills Block */}
        <div className="programs-filter-wrapper mb-5">
          <button 
            className={`filter-pill-btn ${activeTab === 'PG' ? 'active-pill' : ''}`}
            onClick={() => setActiveTab('PG')}
          >
            PG Programs <span className="pill-subtext">(After Graduation)</span>
          </button>
          
          <button 
            className={`filter-pill-btn ${activeTab === 'UG' ? 'active-pill' : ''}`}
            onClick={() => setActiveTab('UG')}
          >
            UG Programs <span className="pill-subtext">(After 12th)</span>
          </button>
          
          <button 
            className={`filter-pill-btn ${activeTab === 'Diploma' ? 'active-pill' : ''}`}
            onClick={() => setActiveTab('Diploma')}
          >
            Diploma Programs <span className="pill-subtext">(After 12th)</span>
          </button>
        </div>

        {/* Live Filtered Output Grid Layout */}
        <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 key-frame-container">
          {filteredPrograms.map((program) => (
            <div key={program.id} className="col program-fade-in-animation">
              <article className="premium-program-card">
                
                {/* Image Showcase Frame */}
                <div className="card-image-box">
                  <img src={program.img} alt={program.code} className="program-card-img" loading="lazy" />
                  {program.specs && (
                    <span className="spec-badge-overlay">{program.specs}</span>
                  )}
                </div>

                {/* Content Block Details */}
                <div className="program-card-body">
                  <h3 className="program-code m-0">{program.code}</h3>
                  <p className="program-fullname text-truncate">{program.name}</p>
                  
                  {/* Metadata Grid (Duration & Sem Fees) */}
                  <div className="program-meta-grid">
                    <div className="meta-item">
                      <span className="meta-icon">⏱</span>
                      <span className="meta-text">{program.duration}</span>
                    </div>
                    <div className="meta-item font-semibold-fee">
                      <span className="meta-icon text-orange">💰</span>
                      <span className="meta-text">{program.fee}</span>
                    </div>
                  </div>

                  {/* High Converting Dynamic CTA Button */}
                  <button className="btn premium-card-apply-btn w-100" aria-label={`Apply for ${program.code}`}>
                    <span>Apply for {program.code}</span>
                    <svg className="arrow-svg" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </button>
                </div>

              </article>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProgramsFilter;