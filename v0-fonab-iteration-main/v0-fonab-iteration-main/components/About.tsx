'use client';

import React from 'react';
import TextReveal from './TextReveal';
import { openScanModal, openLegalModal } from '@/utils/modals';

const About = () => {
  return (
    <section id="about">
      <div className="about-container">
        <div className="ew" style={{ justifyContent: 'center' }}>The Mission</div>
        <TextReveal 
          className="text-reveal"
          text='"Just as vital nutrients don&apos;t work in isolation, neither does your revenue infrastructure. We watched too many businesses lose money because they couldn’t respond fast enough to demand. FONAB was built to close that gap. We get local businesses from manual follow-up to booked calls 24/7. If you&apos;re here, you already know the revenue you&apos;re losing. We provide the mechanism to capture it."'
        />

        
        <div className="op-card-wrap in" id="aboutSig" tabIndex={0}>
          <div className="op-avatar-base">
            <span>D</span>
          </div>
          <div className="op-card-expanded">
            <div className="op-exp-top">
              <div className="op-avatar-sm">D</div>
            </div>
            <div className="op-exp-content">
              <h3 className="op-name">Daniel George</h3>
              <p className="op-username">@danngeorrgee</p>
              <p className="op-desc">Pharmacist. Automation Architect. Founder, FONAB Infrastructure.</p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <button 
                  className="bs" 
                  style={{ flex: 1, padding: '10px', fontSize: '10px', gap: '4px', cursor: 'pointer' }} 
                  onClick={() => window.open('mailto:fonabservices@gmail.com')}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                  Message
                </button>
                <button 
                  className="bp" 
                  style={{ flex: 1, padding: '10px', fontSize: '10px', gap: '4px', cursor: 'pointer' }} 
                  onClick={() => openScanModal()}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                  Book Audit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default About;
