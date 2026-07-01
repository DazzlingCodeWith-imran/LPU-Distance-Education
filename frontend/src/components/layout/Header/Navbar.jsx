import React from 'react';
import logo from "../../../../src/assets/Logo/logo-sQ1tFhb1.png";
import "./Navbar.css"

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-xl navbar-light bg-white premium-navbar py-2">
      <div className="container-fluid px-md-4">
        
        {/* Brand Logos (Left Side) */}
        <div className="d-flex align-items-center gap-3">
          <a className="navbar-brand m-0" href="#">
            <img 
              src={logo} 
              alt="LPU Distance Education" 
              className="navbar-logo"
            />
          </a>
        </div>

        {/* Mobile Toggle Button (Hamburger) */}
        <button 
          className="navbar-toggler custom-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#mainNavbar" 
          aria-controls="mainNavbar" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Collapsible Content */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          
          {/* Navigation Links */}
          <ul className="navbar-nav mx-auto align-items-xl-center gap-1 gap-xl-2 my-3 my-xl-0 fw-medium">
            <li className="nav-item">
              <a className="nav-link custom-link active-link" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-link" href="#">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-link" href="#">Admissions</a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-link" href="#">Programs</a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-link" href="#">Placements</a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-link" href="#">Blog</a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-link" href="#">FAQs</a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-link" href="#">Contact Us</a>
            </li>
          </ul>

          {/* Social Icons & Action Button (Right Side) */}
          <div className="d-flex flex-column flex-xl-row align-items-start align-items-xl-center gap-3">
            
            {/* Premium Social Media Icons */}
            <div className="d-flex align-items-center gap-3 fs-5 px-2 px-xl-0 social-wrapper">
              <a href="#" className="social-icon fb"><i className="bi bi-facebook"></i></a>
              <a href="#" className="social-icon ig"><i className="bi bi-instagram"></i></a>
              <a href="#" className="social-icon li"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="social-icon yt"><i className="bi bi-youtube"></i></a>
            </div>

            {/* Premium Apply Now Button */}
            <a 
              href="#" 
              className="btn premium-btn fw-bold px-4 py-2 fs-6 rounded-3 text-center"
            >
              Apply Now
            </a>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;