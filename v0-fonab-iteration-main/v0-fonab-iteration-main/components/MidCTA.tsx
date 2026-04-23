'use client';

import React from 'react';

const MidCTA = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thanks! We\'ll send you details to schedule your revenue scan.');
  };

  return (
    <section id="midcta">
      <div className="rv">
        <div className="midcta-content">
          <span className="midcta-eyebrow">Ready to Transform?</span>
          <h2 className="midcta-heading">Get Your Revenue Scan Today</h2>
          <p className="midcta-desc">Discover exactly where your business is losing enquiries and what autonomous systems could do for you. It only takes 15 minutes.</p>
          <form className="midcta-form" onSubmit={handleSubmit}>
            <label htmlFor="email-midcta" className="sr-only">Email address for revenue scan</label>
            <input 
              id="email-midcta" 
              type="email" 
              className="lg-input" 
              placeholder="your@email.com" 
              aria-label="Email address" 
              required 
            />
            <button type="submit" className="lg-btn">Schedule Scan →</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default MidCTA;
