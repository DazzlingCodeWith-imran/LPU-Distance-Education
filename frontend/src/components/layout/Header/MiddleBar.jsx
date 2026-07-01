import React from 'react';
import "./MiddleBar.css"

const MiddleBar = () => {
  return (
    // 'd-none d-lg-block' se sirf desktop screen par dikhega premium wrapper ke sath
    <div className="d-none d-lg-block premium-middle-bar bg-white">
      <div className="container-fluid px-5">
        <div className="d-flex align-items-center justify-content-between">
          
          {/* Left Side Links & Badges */}
          <div className="d-flex align-items-center gap-4">
            <a href="#" className="mid-link">Study Material</a>
            <a href="#" className="mid-link">Public Notice</a>
            <a href="#" className="mid-link">Recognitions</a>
            
            {/* Green Badge Button */}
            <a href="#" className="mid-badge badge-green">
              <span className="live-dot"></span> Online Education
            </a>
            
            {/* Orange Badge Button 1 */}
            <a href="#" className="mid-badge badge-orange">
              DEB-ID
            </a>
            
            {/* Orange Badge Button 2 */}
            <a href="#" className="mid-badge badge-orange">
              12th Convocation
            </a>
            
            <a href="#" className="mid-link">Campus Visit</a>
            <a href="#" className="mid-link">Contact Us</a>
          </div>

          {/* Right Side Phone Number */}
          <div className="d-flex align-items-center phone-section">
            <div className="phone-icon-box">
              <i className="bi bi-telephone-fill"></i>
            </div>
            <div className="d-flex flex-column lh-sm">
              <span className="phone-label text-uppercase">Admissions Helpline</span>
              <span className="phone-number">93162-00006</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MiddleBar;