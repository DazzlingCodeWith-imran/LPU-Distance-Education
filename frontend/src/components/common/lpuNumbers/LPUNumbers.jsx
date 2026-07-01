import React from 'react';
import './LPUNumbers.css'; // Ultra Premium CSS file linked below

const LpuInNumbers = () => {
  const statsData = [
    {
      id: 1,
      number: "2225+",
      label: "Recruiters",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-lucide-icon">
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          <rect width="20" height="14" x="2" y="6" rx="2"></rect>
        </svg>
      )
    },
    {
      id: 2,
      number: "6000+",
      label: "Fortune 500 Offers",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-lucide-icon">
          <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
          <circle cx="12" cy="8" r="6"></circle>
        </svg>
      )
    },
    {
      id: 3,
      number: "400+",
      label: "IIT/IIM/NIT Recruiters Also Hire",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-lucide-icon">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
          <path d="M10 6h4"></path>
          <path d="M10 10h4"></path>
          <path d="M10 14h4"></path>
          <path d="M10 18h4"></path>
        </svg>
      )
    },
    {
      id: 4,
      number: "23",
      label: "DE Programmes",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-lucide-icon">
          <path d="M12 7v14"></path>
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
        </svg>
      )
    },
    {
      id: 5,
      number: "1 Lac+",
      label: "e-Connect Users",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-lucide-icon">
          <rect width="20" height="14" x="2" y="3" rx="2"></rect>
          <line x1="8" x2="16" y1="21" y2="21"></line>
          <line x1="12" x2="12" y1="17" y2="21"></line>
        </svg>
      )
    },
    {
      id: 6,
      number: "22440+",
      label: "Students in Events",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-lucide-icon">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      )
    }
  ];

  return (
    <section className="ultra-stats-section py-5 position-relative overflow-hidden">
      {/* Background Decorative Premium Lights */}
      <div className="bg-glow-orb-1"></div>
      <div className="bg-glow-orb-2"></div>

      <div className="container position-relative z-1">
        
        {/* Header Block */}
        <div className="text-center mb-5">
          <span className="stats-mini-badge">LPU Academic Track Record</span>
          <h2 className="stats-main-headline mt-2">LPU in Numbers</h2>
          <div className="stats-indicator-line mx-auto"></div>
        </div>

        {/* Numbers Grid Layout */}
        <div className="row g-4 row-cols-2 row-cols-md-3 row-cols-lg-6 justify-content-center">
          {statsData.map((stat) => (
            <div key={stat.id} className="col">
              <div className="ultra-stat-card text-center">
                
                {/* Glowing Icon Container Frame */}
                <div className="stat-icon-wrapper mb-3 mx-auto">
                  {stat.icon}
                </div>

                {/* Counter Metric */}
                <h3 className="stat-counter-number m-0">{stat.number}</h3>
                
                {/* Descriptive Caption Text */}
                <p className="stat-counter-label mt-2 px-1">{stat.label}</p>

                {/* Hover Subtle Border Glow Tracer */}
                <div className="card-hover-border"></div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LpuInNumbers;