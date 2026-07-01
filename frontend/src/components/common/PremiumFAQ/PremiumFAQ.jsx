import React, { useState } from 'react';
import './PremiumFAQ.css';

const faqData = [
  {
    q: "Is LPU Distance Education available in Punjab?",
    a: "Yes, LPU Distance Education programs are fully available across Punjab through our authorized admission center. Students from Jalandhar, Ludhiana, Amritsar, Patiala, and surrounding areas can enroll in all UGC-DEB approved programs including MBA, MCA, BBA, BCA, B.Com, M.Com, and more."
  },
  {
    q: "What is the fee for LPU Distance MBA in Punjab?",
    a: "The LPU Distance MBA fee is ₹16,500 per semester, totaling ₹66,000 for the complete 2-year program (4 semesters). This makes it one of the most affordable MBA programs available in Punjab."
  },
  {
    q: "Is LPU Distance Education degree valid for government jobs?",
    a: "Yes, all LPU Distance Education degrees are approved by UGC-DEB (University Grants Commission — Distance Education Bureau) and are valid for government jobs, higher education, promotions, and all official purposes across India."
  },
  {
    q: "What programs are offered by LPU Distance Education in Punjab?",
    a: "LPU Distance Education in Punjab offers 23+ programs: MBA (12 specializations), MCA (5 specializations), M.Com, M.Sc. IT, MA (English, Hindi, History, Punjabi, Sociology, Education, Economics, Political Science, Mathematics), MLIS, BBA, BCA, B.Com, B.Sc. IT, BA, BLIS, DBA, DCA, and DLIS."
  },
  {
    q: "How to apply for LPU Distance Education from Punjab?",
    a: "Applying from Punjab is simple: Fill the application form online or visit our center at Jalandhar-Delhi GT Road, Phagwara, submit your documents (marksheets, ID proof, photos), pay the semester fee, and receive your admission confirmation. We offer free counseling to help you choose the right program."
  },
  {
    q: "What is the eligibility for LPU Distance Education?",
    a: "Eligibility varies by program: PG programs (MBA, MCA, M.Com, MA) require graduation. UG programs (BBA, BCA, B.Com, BA) require 10+2. Diploma programs (DBA, DCA, DLIS) require 10+2. Contact us for specific program eligibility details."
  },
  {
    q: "Does LPU Distance Education provide placement assistance in Punjab?",
    a: "Yes, LPU provides placement assistance to all distance education students. With 2225+ recruiters and 6000+ Fortune 500 offers, LPU has a strong placement record. Students from Punjab can access the same placement support."
  },
  {
    q: "Where is the LPU Distance Education center in Punjab?",
    a: "Our admission center is located at Jalandhar-Delhi GT Road, Phagwara, Punjab 144411. We serve students from Jalandhar, Ludhiana, Amritsar, Patiala, and all across Punjab with complete admission assistance and free counseling."
  }
];

const PremiumFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="premium-faq-section" id="faq">
      <div className="faq-container">
        
        {/* Header UI */}
        <div className="faq-header">
          <span className="faq-tagline">Have Questions?</span>
          <h2 className="faq-main-title">Frequently Asked <span className="title-orange">Questions</span></h2>
          <p className="faq-subtitle">LPU Distance Education Punjab — Find everything you need to know</p>
          <div className="accent-bar"></div>
        </div>

        {/* Accordion Wrapper */}
        <div className="faq-accordion-list">
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                {/* Question Row */}
                <div className="faq-question-row">
                  <h3 className="faq-question-text">{item.q}</h3>
                  <div className="faq-icon-wrapper">
                    <span className="icon-line line-horizontal"></span>
                    <span className="icon-line line-vertical"></span>
                  </div>
                </div>

                {/* Answer Container (Smooth Height Animation) */}
                <div className="faq-answer-container">
                  <div className="faq-answer-content">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Premium CTA Button */}
        <div className="faq-footer-action">
          <a href="/faq" className="faq-premium-btn">
            <span>Read All 55+ FAQs</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
};

export default PremiumFAQ;