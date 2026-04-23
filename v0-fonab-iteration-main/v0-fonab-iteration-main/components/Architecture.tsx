'use client';

import React, { useEffect, useRef, useState } from 'react';

const Architecture = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stickyRef = useRef<HTMLDivElement>(null);
  
  const gradients = [
    "linear-gradient(to bottom right, #0D1009, #4B9B44)", 
    "linear-gradient(to bottom right, #0D1009, #283020)", 
    "linear-gradient(to bottom right, #111409, #2B7A0B)"  
  ];

  useEffect(() => {
    const items = document.querySelectorAll('.arch-item');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = parseInt(entry.target.getAttribute('data-index') || '0');
          setActiveIndex(idx);
        }
      });
    }, {
      rootMargin: "-40% 0px -40% 0px", 
      threshold: 0
    });

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="architecture">
      <div className="rv">
        <div className="ew">The Mechanism</div>
        <h2>Revenue Infrastructure.</h2>
      </div>

      <div className="arch-container">
        <div className="arch-text-col">
          <div className={`arch-item ${activeIndex === 0 ? 'active' : ''}`} data-index="0">
            <h3>Retention Pipeline</h3>
            <p>Most content fails because it doesn't hold attention. We deploy a pipeline engineered specifically for retention. We use AI to publish professional-grade commercials 24/7 that sit on top of your current inbound flow. This works because it removes the need for a manual production team.</p>
            <div className="arch-item-list">
              <span>Viral-engineered video assets</span>
              <span>Autonomous scheduling</span>
              <span>Zero production hours</span>
            </div>
            <div className="arch-outcome">Outcome: Warmer leads before they even speak to you.</div>
          </div>

          <div className={`arch-item ${activeIndex === 1 ? 'active' : ''}`} data-index="1">
            <h3>Automated Triage</h3>
            <p>Humans are slow; automation isn't. Our triage layer captures and qualifies enquiries in under 30 seconds. This works because it eliminates the "human delay" where 80% of leads are lost. We route intent immediately without human handling.</p>
            <div className="arch-item-list">
              <span>30-Second Response Triage</span>
              <span>Intent Qualification Layer</span>
              <span>WhatsApp & IG Auto-Routing</span>
            </div>
            <div className="arch-outcome">Outcome: Every lead is secured before they ghost.</div>
          </div>

          <div className={`arch-item ${activeIndex === 2 ? 'active' : ''}`} data-index="2">
            <h3>Revenue Multiplication</h3>
            <p>Compounding your growth by removing manual attribution. We trace every Naira back to its source, allowing you to multiply what works and kill what doesn't. This works because it turns your business into a data-driven asset.</p>
            <div className="arch-item-list">
              <span>End-to-End Attribution</span>
              <span>Automated Retention Loops</span>
              <span>High-Value Expansion</span>
            </div>
            <div className="arch-outcome">Outcome: Higher lifetime value per customer.</div>
          </div>
        </div>


        <div className="arch-visual-col">
          <div 
            ref={stickyRef} 
            className="arch-sticky" 
            id="archSticky" 
            style={{ background: gradients[activeIndex] }}
          >
            <div className={`v-card ${activeIndex === 0 ? 'active' : ''}`} data-vindex="0">
              <div className="v-icon" style={{ color: 'var(--g1)', borderColor: 'rgba(75, 155, 68, 0.3)' }}>◎ LAYER 01</div>
              <div className="v-title" style={{ color: 'var(--tx)' }}>ATTRACT</div>
              <div className="v-subtitle">Relentlessly.</div>
            </div>
            <div className={`v-card ${activeIndex === 1 ? 'active' : ''}`} data-vindex="1">
              <div className="v-icon" style={{ color: 'var(--cr)', borderColor: 'rgba(247, 241, 225, 0.3)' }}>◎ LAYER 02</div>
              <div className="v-title" style={{ color: 'var(--tx)' }}>CONVERT</div>
              <div className="v-subtitle">Immediately.</div>
            </div>
            <div className={`v-card ${activeIndex === 2 ? 'active' : ''}`} data-vindex="2">
              <div className="v-icon" style={{ color: 'var(--mu2)', borderColor: 'rgba(138, 144, 120, 0.3)' }}>◎ LAYER 03</div>
              <div className="v-title" style={{ color: 'var(--tx)' }}>MULTIPLY</div>
              <div className="v-subtitle">Every Stream.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
