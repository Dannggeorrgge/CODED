'use client';

import React from 'react';

const LeadGen = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Check your email for access to the demo.');
  };

  return (
    <section id="leadgen">
      <div className="rv">
        <div className="lg-container">
          <div className="lg-content">
            <h2>Watch The Mechanism In Action</h2>
            <p>Get a free walkthrough showing exactly how we install the three core layers of your Revenue Engine. Watch how autonomous infrastructure captures enquiries 24/7 without a single manual handoff.</p>
            <p style={{ color: 'var(--g1)', fontWeight: 600 }}>Humans are slow. This mechanism isn&apos;t.</p>

            <form className="lg-form" onSubmit={handleSubmit}>
              <label htmlFor="email-leadgen" className="sr-only">Email address for demo access</label>
              <input 
                id="email-leadgen" 
                type="email" 
                className="lg-input" 
                placeholder="Enter your email" 
                aria-label="Email address" 
                required 
              />
              <button type="submit" className="lg-btn">Get Access →</button>
            </form>
          </div>
          <div className="lg-video">
            <div className="lg-video-placeholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              <div>
                <div style={{ fontWeight: 600 }}>Demo Video Placeholder</div>
                <div style={{ fontSize: '12px' }}>Replace with your YouTube embed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadGen;
