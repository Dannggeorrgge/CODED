'use client';

import React, { useEffect, useRef, useState } from 'react';
import { openScanModal } from '@/utils/modals';

const Pricing = () => {
  const [isMonthly, setIsMonthly] = useState(true);
  const starfieldRef = useRef<HTMLCanvasElement>(null);
  const pricingRef = useRef<HTMLElement>(null);
  
  // Starfield effect
  useEffect(() => {
    const canvas = starfieldRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;
    let stars: { x: number, y: number, baseX: number, baseY: number, size: number }[] = [];
    let mouseX: number | null = null;
    let mouseY: number | null = null;

    const initStars = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      stars = [];
      for (let i = 0; i < 150; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        stars.push({
          x, y, baseX: x, baseY: y,
          size: Math.random() * 2 + 0.5
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = null;
      mouseY = null;
    };

    const animateStars = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(247, 241, 225, 0.7)';
      stars.forEach(star => {
        if (mouseX !== null && mouseY !== null) {
          let dx = mouseX - star.baseX;
          let dy = mouseY - star.baseY;
          let dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            let force = (200 - dist) / 200;
            star.x = star.baseX - dx * force * 0.5;
            star.y = star.baseY - dy * force * 0.5;
          } else {
            star.x += (star.baseX - star.x) * 0.1;
            star.y += (star.baseY - star.y) * 0.1;
          }
        } else {
          star.x += (star.baseX - star.x) * 0.1;
          star.y += (star.baseY - star.y) * 0.1;
        }
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(animateStars);
    };

    window.addEventListener('resize', initStars);
    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }
    
    initStars();
    animateStars();

    return () => {
      window.removeEventListener('resize', initStars);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  // Glowing border effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.querySelectorAll('.glow-effect');
      cards.forEach(card => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        
        let angle = Math.atan2(y - cy, x - cx) * 180 / Math.PI + 90;
        (card as HTMLElement).style.setProperty('--start', angle.toString());
        
        const proximity = 150;
        const isActive = (e.clientX > rect.left - proximity && e.clientX < rect.right + proximity &&
                          e.clientY > rect.top - proximity && e.clientY < rect.bottom + proximity);
        (card as HTMLElement).style.setProperty('--active', isActive ? '1' : '0');
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="pricing" ref={pricingRef}>
      <canvas ref={starfieldRef} id="starfield"></canvas>
      <div className="pricing-header-wrap rv">
        <div className="ew" style={{ justifyContent: 'center' }}>Installation</div>
        <h2 style={{ textAlign: 'center' }}>Choose Your <em>Entry.</em></h2>
      </div>

      <div className="pricing-toggle-wrap rv d1">
        <div className="pricing-toggle">
          <div 
            className="pt-pill" 
            style={{ 
              transform: isMonthly ? 'translateX(0)' : 'translateX(130px)' 
            }}
          ></div>
          <button 
            className={`pt-btn ${isMonthly ? 'active' : ''}`} 
            onClick={() => setIsMonthly(true)}
          >
            Pay Upfront
          </button>
          <button 
            className={`pt-btn ${!isMonthly ? 'active' : ''}`} 
            onClick={() => setIsMonthly(false)}
          >
            Retainer <span className="pt-save">(Monthly)</span>
          </button>
        </div>
      </div>

      <div className="og">
        <div className="oc glow-effect rv d1">
          <div className="glow-bg"></div>
          <div className="glow-bg-static"></div>
          <div className="oc-inner">
            <div className="oph">The Opener</div>
            <div className="on">Content Starter</div>
            <div className="obl">We get you the attention you need to start the engine. Viral-engineered reels delivered in 48 hours.</div>
            <div className="o-price">
              ₦250,000
              <span>/starter</span>
            </div>
            <ul className="oli">
              <li>Retention-engineered video production</li>
              <li>Sits on top of your current socials</li>
              <li>Boundary: Fixes attention, not conversion</li>
            </ul>
            <button className="obtn mt-auto" onClick={openScanModal}>Get The Opener</button>
          </div>
        </div>
        
        <div className="oc glow-effect rv d2">
          <div className="glow-bg"></div>
          <div className="glow-bg-static"></div>
          <div className="oc-inner">
            <div className="oph">The Foundation</div>
            <div className="on">Website Housing</div>
            <div className="obl">Your digital headquarters. We build a high-performance base for your business to live on.</div>
            <div className="o-price">₦350,000<span>/setup</span></div>
            <ul className="oli">
              <li>High-conversion layout</li>
              <li>Google Ranking (SEO) ready</li>
              <li>Boundary: Fixes credibility, not follow-up</li>
            </ul>
            <button className="obtn mt-auto" onClick={openScanModal}>Build Foundation</button>
          </div>
        </div>

        <div className="oc glow-effect hot rv d3">
          <div className="glow-bg"></div>
          <div className="glow-bg-static"></div>
          <div className="oc-inner">
            <div className="oph">The Result — One Outcome</div>
            <div className="on">Revenue Engine</div>
            <div className="obl">We get you from manual demand and follow-up to booked calls 24/7 and steady growth without extra staff.</div>
            <div className="o-price">Custom<span>/build</span></div>
            <ul className="oli">
              <li>Automated Triage System</li>
              <li>Zero-Delay Lead Capture</li>
              <li>WhatsApp & Instagram Integration</li>
              <li>Boundary: Fixes inbound lead retention</li>
            </ul>
            <button className="obtn mt-auto" onClick={openScanModal}>Deploy The Outcome</button>
          </div>
        </div>
      </div>

    </section>
  );
};


export default Pricing;
