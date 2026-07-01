import React from 'react';
import './Announcements.css'; // Apni CSS file ko import karein

const Announcements = () => {
  const noticeData = [
    { id: 1, text: "Placement Drive by <strong>TCS</strong> for MBA & BCA students — Register by ", highlight: "10th Feb 2026", isNew: true },
    { id: 2, text: "Campus Recruitment Drive by <strong>Infosys</strong> — ", highlight: "15th Feb 2026", isNew: false },
    { id: 3, text: "Wipro Pool Campus Drive for MCA/BCA — ", highlight: "Apply Now", isNew: true },
    { id: 4, text: "Deloitte Virtual Hiring for MBA Finance students", highlight: "", isNew: false },
    { id: 5, text: "HCL Technologies Recruitment Drive — ", highlight: "20th Feb 2026", isNew: false },
    { id: 6, text: "Amazon Walk-in Drive for B.Com graduates — ", highlight: "March 2026", isNew: false }
  ];

  return (
    <section className="premium-announcements-section py-5">
      <div className="container">
        
        {/* Header Section */}
        <div className="d-flex align-items-center gap-3 mb-4 section-header-wrapper">
          <div className="icon-box-orange">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff6f00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 11 18-5v12L3 14v-3z"></path>
              <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
            </svg>
          </div>
          <h2 className="announcement-main-title m-0">
            Latest <span>Announcements</span>
          </h2>
        </div>

        {/* Premium Announcements Card Board */}
        <div className="announcement-board-card">
          <div className="announcement-list-container custom-scroll-premium">
            
            {noticeData.map((notice) => (
              <div key={notice.id} className="announcement-row-item">
                <div className="notice-content-layout">
                  
                  {/* Text Description */}
                  <p className="notice-text mb-0">
                    <span dangerouslySetInnerHTML={{ __html: notice.text }} />
                    {notice.highlight && (
                      <span className="orange-text-glow">{notice.highlight}</span>
                    )}
                  </p>

                  {/* Dynamic Premium Badges */}
                  {notice.isNew && (
                    <span className="premium-mini-badge">New</span>
                  )}

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Premium View All Button */}
        <div className="mt-4 text-center">
          <button className="btn premium-view-all-btn">
            <span>View Previous Announcements</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Announcements;