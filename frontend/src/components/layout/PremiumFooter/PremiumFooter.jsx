import React from 'react';
import './PremiumFooter.css';

const PremiumFooter = () => {
  return (
    <footer className="ultra-premium-footer" itemScope itemType="https://schema.org/WPFooter">
      <div className="footer-inner-wrapper">
        
        {/* Top Tier: Logo Identity + Main Link Pillars */}
        <div className="footer-main-grid">
          
          {/* Column 1: Brand Profile & Custom Logo Placeholder */}
          <div className="footer-brand-column">
            <div className="footer-logo-block">
              {/* Replace the SVG/Img source below with your actual corporate logo path */}
              <div className="corporate-logo-placeholder">
                <span className="logo-symbol">LPU</span>
                <span className="logo-text-segment">Distance<span className="orange-dot">.</span></span>
              </div>
            </div>
            <p className="brand-intel-text">
              Empowering professional ambitions across North India with UGC-DEB approved premium flexible degree setups.
            </p>
            <div className="brand-trust-shield">
              <span className="shield-icon">🛡️</span>
              <span className="shield-text">Official Admission Partner Network</span>
            </div>
          </div>

          {/* Column 2: Current Students */}
          <div className="footer-link-column">
            <h3 className="footer-column-heading">Current Students</h3>
            <ul className="footer-navigation-links">
              <li><a href="/blog/how-to-apply-lpu-distance-education">Student Portal</a></li>
              <li><a href="/blog/lpu-distance-education-study-material">Study Material</a></li>
              <li><a href="/blog/lpu-distance-education-fees-2026">Exam Schedule</a></li>
              <li><a href="/blog/lpu-distance-education-review-2026">Results</a></li>
              <li><a href="/blog/how-to-apply-lpu-distance-education">Re-Registration</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <nav className="footer-link-column" aria-label="Footer navigation">
            <h3 className="footer-column-heading">Quick Links</h3>
            <ul className="footer-navigation-links">
              <li><a href="/">LPU Distance Education Punjab</a></li>
              <li><a href="/about">About LPU Distance</a></li>
              <li><a href="/programs">Distance Education Programs</a></li>
              <li><a href="/admissions">Admissions 2026</a></li>
              <li><a href="/placements">Placements Bureau</a></li>
              <li><a href="/blog">Blog — City Guides</a></li>
              <li><a href="/faq">FAQs Hub</a></li>
              <li><a href="/contact">Contact Us Punjab</a></li>
            </ul>
          </nav>

          {/* Column 4: Popular Programs */}
          <div className="footer-link-column">
            <h3 className="footer-column-heading">Popular Programs</h3>
            <ul className="footer-navigation-links">
              <li><a href="/mba-distance-education">LPU Distance Education MBA</a></li>
              <li><a href="/mca-distance-education">LPU Distance Education MCA</a></li>
              <li><a href="/bba-distance-education">LPU Distance Education BBA</a></li>
              <li><a href="/bca-distance-education">LPU Distance Education BCA</a></li>
              <li><a href="/bcom-distance-education">LPU Distance Education B.Com</a></li>
              <li><a href="/mcom-distance-education">LPU Distance Education M.Com</a></li>
            </ul>
          </div>

          {/* Column 5: Structural Contacts Schema */}
          <div className="footer-link-column" itemScope itemType="https://schema.org/LocalBusiness">
            <h3 className="footer-column-heading">Contact Info — Jalandhar</h3>
            <ul className="footer-contact-sheet">
              <li className="contact-sheet-row">
                <svg className="contact-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <div className="contact-deep-links">
                  <a href="tel:18001025888" itemProp="telephone" className="phone-accent-link">Toll Free: 1800-1025-888</a>
                  <a href="tel:+919316200006" itemProp="telephone">Helpline: +91 93162 00006</a>
                </div>
              </li>
              <li className="contact-sheet-row">
                <svg className="contact-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <span itemProp="email">info@lpudistanceeducation.com</span>
              </li>
              <li className="contact-sheet-row">
                <svg className="contact-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span itemProp="address">Jalandhar-Delhi GT Road, Phagwara, Punjab 144411</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Middle Tier: Horizontal Categorized Search Engines Optimization Matrices */}
        <div className="footer-seo-directory-wrapper">
          
          {/* Punjab Region */}
          <div className="seo-directory-block">
            <h4 className="directory-sub-title">LPU Distance Education in Punjab</h4>
            <div className="directory-flex-cloud">
              <a href="/distance-education/ludhiana">Ludhiana</a>
              <a href="/distance-education/jalandhar">Jalandhar</a>
              <a href="/distance-education/chandigarh">Chandigarh</a>
              <a href="/distance-education/mohali">Mohali</a>
              <a href="/distance-education/amritsar">Amritsar</a>
              <a href="/distance-education/patiala">Patiala</a>
              <a href="/distance-education/sahnewal">Sahnewal</a>
              <a href="/distance-education/khanna">Khanna</a>
              <a href="/distance-education/moga">Moga</a>
              <a href="/distance-education/bathinda">Bathinda</a>
              <a href="/distance-education/hoshiarpur">Hoshiarpur</a>
              <a href="/distance-education/pathankot">Pathankot</a>
              <a href="/distance-education/phagwara">Phagwara</a>
              <a href="/distance-education/gurdaspur">Gurdaspur</a>
              <a href="/distance-education/rupnagar">Rupnagar</a>
              <a href="/distance-education/sangrur">Sangrur</a>
              <a href="/distance-education/kapurthala">Kapurthala</a>
              <a href="/distance-education/faridkot">Faridkot</a>
              <a href="/distance-education/muktsar">Muktsar</a>
              <a href="/distance-education/barnala">Barnala</a>
              <a href="/distance-education/mansa">Mansa</a>
              <a href="/distance-education/firozpur">Firozpur</a>
              <a href="/distance-education/fazilka">Fazilka</a>
              <a href="/distance-education/doraha">Doraha</a>
              <a href="/distance-education/jagraon">Jagraon</a>
              <a href="/distance-education/samrala">Samrala</a>
              <a href="/distance-education/mandigobindgarh">Mandi Gobindgarh</a>
            </div>
          </div>

          {/* Haryana Region */}
          <div className="seo-directory-block">
            <h4 className="directory-sub-title">LPU Distance Education in Haryana</h4>
            <div className="directory-flex-cloud">
              <a href="/distance-education/ambala">Ambala</a>
              <a href="/distance-education/karnal">Karnal</a>
              <a href="/distance-education/panipat">Panipat</a>
              <a href="/distance-education/kurukshetra">Kurukshetra</a>
              <a href="/distance-education/hisar">Hisar</a>
              <a href="/distance-education/rohtak">Rohtak</a>
              <a href="/distance-education/yamunanagar">Yamunanagar</a>
              <a href="/distance-education/panchkula">Panchkula</a>
              <a href="/distance-education/sonipat">Sonipat</a>
              <a href="/distance-education/faridabad">Faridabad</a>
              <a href="/distance-education/gurugram">Gurugram</a>
              <a href="/distance-education/sirsa">Sirsa</a>
              <a href="/distance-education/bhiwani">Bhiwani</a>
              <a href="/distance-education/kaithal">Kaithal</a>
              <a href="/distance-education/jind">Jind</a>
            </div>
          </div>

          {/* Himachal Region */}
          <div className="seo-directory-block">
            <h4 className="directory-sub-title">LPU Distance Education in Himachal Pradesh</h4>
            <div className="directory-flex-cloud">
              <a href="/distance-education/shimla">Shimla</a>
              <a href="/distance-education/dharamshala">Dharamshala</a>
              <a href="/distance-education/solan">Solan</a>
              <a href="/distance-education/mandi">Mandi</a>
              <a href="/distance-education/hamirpur">Hamirpur</a>
              <a href="/distance-education/una">Una</a>
              <a href="/distance-education/bilaspur">Bilaspur</a>
              <a href="/distance-education/kullu">Kullu</a>
            </div>
          </div>

          {/* J&K Region */}
          <div className="seo-directory-block">
            <h4 className="directory-sub-title">LPU Distance Education in Jammu &amp; Kashmir</h4>
            <div className="directory-flex-cloud">
              <a href="/distance-education/jammu">Jammu</a>
              <a href="/distance-education/srinagar">Srinagar</a>
              <a href="/distance-education/udhampur">Udhampur</a>
              <a href="/distance-education/kathua">Kathua</a>
              <a href="/distance-education/anantnag">Anantnag</a>
              <a href="/distance-education/baramulla">Baramulla</a>
              <a href="/distance-education/rajouri">Rajouri</a>
              <a href="/distance-education/poonch">Poonch</a>
              <a href="/distance-education/sopore">Sopore</a>
              <a href="/distance-education/leh">Leh</a>
            </div>
          </div>

          {/* Rajasthan Region */}
          <div className="seo-directory-block">
            <h4 className="directory-sub-title">LPU Distance Education in Rajasthan</h4>
            <div className="directory-flex-cloud">
              <a href="/distance-education/jaipur">Jaipur</a>
              <a href="/distance-education/jodhpur">Jodhpur</a>
              <a href="/distance-education/udaipur">Udaipur</a>
              <a href="/distance-education/kota">Kota</a>
              <a href="/distance-education/ajmer">Ajmer</a>
              <a href="/distance-education/bikaner">Bikaner</a>
              <a href="/distance-education/sri-ganganagar">Sri Ganganagar</a>
              <a href="/distance-education/alwar">Alwar</a>
              <a href="/distance-education/sikar">Sikar</a>
              <a href="/distance-education/hanumangarh">Hanumangarh</a>
            </div>
          </div>

          {/* Program Cross-references Directory Matrix */}
          <div className="seo-directory-block">
            <h4 className="directory-sub-title">LPU Programs by City</h4>
            <div className="directory-flex-grid-micro">
              <a href="/mba-distance-education-ludhiana">LPU MBA Ludhiana</a>
              <a href="/mba-distance-education-jalandhar">LPU MBA Jalandhar</a>
              <a href="/mba-distance-education-chandigarh">LPU MBA Chandigarh</a>
              <a href="/mba-distance-education-mohali">LPU MBA Mohali</a>
              <a href="/mba-distance-education-amritsar">LPU MBA Amritsar</a>
              <a href="/mba-distance-education-patiala">LPU MBA Patiala</a>
              <a href="/mba-distance-education-sahnewal">LPU MBA Sahnewal</a>
              <a href="/mba-distance-education-khanna">LPU MBA Khanna</a>
              <a href="/mba-distance-education-moga">LPU MBA Moga</a>
              <a href="/mba-distance-education-bathinda">LPU MBA Bathinda</a>
              <a href="/mba-distance-education-hoshiarpur">LPU MBA Hoshiarpur</a>
              <a href="/mba-distance-education-pathankot">LPU MBA Pathankot</a>
              <a href="/mba-distance-education-phagwara">LPU MBA Phagwara</a>
              <a href="/mba-distance-education-gurdaspur">LPU MBA Gurdaspur</a>
              <a href="/mba-distance-education-rupnagar">LPU MBA Rupnagar</a>
              <a href="/mba-distance-education-sangrur">LPU MBA Sangrur</a>
              <a href="/mba-distance-education-kapurthala">LPU MBA Kapurthala</a>
              <a href="/mba-distance-education-faridkot">LPU MBA Faridkot</a>
              <a href="/mba-distance-education-muktsar">LPU MBA Muktsar</a>
              <a href="/mba-distance-education-barnala">LPU MBA Barnala</a>
              <a href="/mba-distance-education-mansa">LPU MBA Mansa</a>
              <a href="/mba-distance-education-firozpur">LPU MBA Firozpur</a>
              <a href="/mba-distance-education-fazilka">LPU MBA Fazilka</a>
              <a href="/mba-distance-education-doraha">LPU MBA Doraha</a>
              <a href="/mba-distance-education-jagraon">LPU MBA Jagraon</a>
              <a href="/mba-distance-education-samrala">LPU MBA Samrala</a>
              <a href="/mba-distance-education-mandigobindgarh">LPU MBA Mandi Gobindgarh</a>
              <a href="/mba-distance-education-shimla">LPU MBA Shimla</a>
              <a href="/mba-distance-education-dharamshala">LPU MBA Dharamshala</a>
              <a href="/mba-distance-education-solan">LPU MBA Solan</a>
              <a href="/mba-distance-education-mandi">LPU MBA Mandi</a>
              <a href="/mba-distance-education-hamirpur">LPU MBA Hamirpur</a>
              <a href="/mba-distance-education-una">LPU MBA Una</a>
              <a href="/mba-distance-education-bilaspur">LPU MBA Bilaspur</a>
              <a href="/mba-distance-education-kullu">LPU MBA Kullu</a>
              <a href="/mba-distance-education-jammu">LPU MBA Jammu</a>
              <a href="/mba-distance-education-srinagar">LPU MBA Srinagar</a>
              <a href="/mba-distance-education-udhampur">LPU MBA Udhampur</a>
              <a href="/mba-distance-education-kathua">LPU MBA Kathua</a>
              <a href="/mba-distance-education-anantnag">LPU MBA Anantnag</a>
              <a href="/mba-distance-education-baramulla">LPU MBA Baramulla</a>
              <a href="/mba-distance-education-rajouri">LPU MBA Rajouri</a>
              <a href="/mba-distance-education-poonch">LPU MBA Poonch</a>
              <a href="/mba-distance-education-sopore">LPU MBA Sopore</a>
              <a href="/mba-distance-education-leh">LPU MBA Leh</a>
              <a href="/mba-distance-education-ambala">LPU MBA Ambala</a>
              <a href="/mba-distance-education-karnal">LPU MBA Karnal</a>
              <a href="/mba-distance-education-panipat">LPU MBA Panipat</a>
              <a href="/mba-distance-education-kurukshetra">LPU MBA Kurukshetra</a>
              <a href="/mba-distance-education-hisar">LPU MBA Hisar</a>
              <a href="/mba-distance-education-rohtak">LPU MBA Rohtak</a>
              <a href="/mba-distance-education-yamunanagar">LPU MBA Yamunanagar</a>
              <a href="/mba-distance-education-panchkula">LPU MBA Panchkula</a>
              <a href="/mba-distance-education-sonipat">LPU MBA Sonipat</a>
              <a href="/mba-distance-education-faridabad">LPU MBA Faridabad</a>
              <a href="/mba-distance-education-gurugram">LPU MBA Gurugram</a>
              <a href="/mba-distance-education-sirsa">LPU MBA Sirsa</a>
              <a href="/mba-distance-education-bhiwani">LPU MBA Bhiwani</a>
              <a href="/mba-distance-education-kaithal">LPU MBA Kaithal</a>
              <a href="/mba-distance-education-jind">LPU MBA Jind</a>
              <a href="/mba-distance-education-jaipur">LPU MBA Jaipur</a>
              <a href="/mba-distance-education-jodhpur">LPU MBA Jodhpur</a>
              <a href="/mba-distance-education-udaipur">LPU MBA Udaipur</a>
              <a href="/mba-distance-education-kota">LPU MBA Kota</a>
              <a href="/mba-distance-education-ajmer">LPU MBA Ajmer</a>
              <a href="/mba-distance-education-bikaner">LPU MBA Bikaner</a>
              <a href="/mba-distance-education-sri-ganganagar">LPU MBA Sri Ganganagar</a>
              <a href="/mba-distance-education-alwar">LPU MBA Alwar</a>
              <a href="/mba-distance-education-sikar">LPU MBA Sikar</a>
              <a href="/mba-distance-education-hanumangarh">LPU MBA Hanumangarh</a>
              <a href="/mca-distance-education-ludhiana">LPU MCA Ludhiana</a>
              <a href="/mca-distance-education-jalandhar">LPU MCA Jalandhar</a>
            </div>
          </div>

        </div>

        {/* Bottom Tier: Structural Legal Row */}
        <div className="footer-copyright-row">
          <p className="copyright-legal-text">
            © 2026 LPU Distance Education Expert Assistance Hub. Developed for student enrollment advisory. All rights reserved.
          </p>
          <div className="legal-policy-links">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-of-use">Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default PremiumFooter;