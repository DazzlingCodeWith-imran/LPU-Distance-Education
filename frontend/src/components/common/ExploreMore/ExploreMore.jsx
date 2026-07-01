import React from 'react';
import './ExploreMore.css';

const exploreData = [
  {
    title: "Our Programs",
    desc: "Explore 23+ UGC-DEB approved distance education programs designed for career growth.",
    link: "/programs",
    cta: "View Our Programs",
    iconCode: "🎓"
  },
  {
    title: "Admissions",
    desc: "Simple 4-step seamless admission process. Lock your seat and apply online today.",
    link: "/admissions",
    cta: "View Admissions",
    iconCode: "📝"
  },
  {
    title: "Contact Us",
    desc: "Get 1-on-1 free academic counseling and end-to-end admission guidance.",
    link: "/contact",
    cta: "View Contact Us",
    iconCode: "📞"
  }
];

const ExploreMore = () => {
  return (
    <section className="ultra-explore-section">
      <div className="explore-container">
        
        {/* Modern Center Header Block */}
        <div className="explore-header">
          <span className="explore-tagline">Next Steps</span>
          <h2 className="explore-main-title">Explore <span className="title-highlight">More</span></h2>
          <div className="explore-accent-bar"></div>
        </div>

        {/* Premium Grid Layout */}
        <div className="explore-grid">
          {exploreData.map((item, idx) => (
            <a key={idx} href={item.link} className="explore-premium-card">
              
              {/* Dynamic Abstract Card Indicator Shape */}
              <div className="card-bg-glow-shape"></div>
              
              {/* Icon Holder */}
              <div className="explore-icon-box">
                <span className="icon-graphic">{item.iconCode}</span>
              </div>

              {/* Text Meta Content Area */}
              <div className="explore-card-body">
                <h3 className="explore-card-title">{item.title}</h3>
                <p className="explore-card-desc">{item.desc}</p>
              </div>

              {/* Interactive Footer Link */}
              <div className="explore-card-footer">
                <span className="explore-cta-text">{item.cta}</span>
                <div className="arrow-circle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>

            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExploreMore;