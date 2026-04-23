'use client';

import React from 'react';
import { openScanModal } from '@/utils/modals';

const Services = () => {
  const serviceCards = [
    { id: 'svc-1', icon: '🏨', title: 'Hotels', leak: 'Missed night bookings.', fix: 'Instant automated reservations.' },
    { id: 'svc-2', icon: '🏥', title: 'Clinics', leak: 'Repetitive Q&A blocking staff.', fix: 'AI patient intake and scheduling.' },
    { id: 'svc-3', icon: '🏠', title: 'Real Estate', leak: 'High-value prospects ghosting.', fix: 'Instant viewing schedules.' },
    { id: 'svc-4', icon: '🎓', title: 'Education', leak: 'Empty seats from slow follow-up.', fix: 'Automated enrollment capture.' },
    { id: 'svc-5', icon: '💼', title: 'Service Businesses', leak: 'Manual lead management delays.', fix: 'Automated capture straight into CRM.' },
    { id: 'svc-6', icon: '🏢', title: 'SMEs', leak: 'Scattered operations and missed messages.', fix: 'Unified autonomous workflow.' },
    { id: 'svc-7', icon: '📱', title: 'SM Creators', leak: 'DMs unmonetized and overflowing.', fix: 'Instant DM-to-sale funnels.' },
  ];

  const scrollToSvc = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="services">
      <div className="rv" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div className="ew" style={{ justifyContent: 'center' }}>High-Value Conversions</div>
        <h2>Where We Remove The <em>Human Bottleneck.</em></h2>
        <p style={{ color: 'var(--tx2)', maxWidth: '600px', fontSize: '14px', marginTop: '12px', marginLeft: 'auto', marginRight: 'auto' }}>Most businesses lose 80% of leads because they don't respond in under 5 minutes. We install instant lead capture and triage that routes intent immediately without human handling.</p>
      </div>



      <div className="radar-demo-wrap rv d1">
        <div className="radar-row">
          <div className="radar-icon-container ric-1" onClick={() => scrollToSvc('svc-1')}>
            <div className="ric-box">🏨</div><div className="ric-txt">Hotels</div>
          </div>
          <div className="radar-icon-container ric-3" onClick={() => scrollToSvc('svc-2')}>
            <div className="ric-box">🏥</div><div className="ric-txt">Clinics</div>
          </div>
          <div className="radar-icon-container ric-2" onClick={() => scrollToSvc('svc-3')}>
            <div className="ric-box">🏠</div><div className="ric-txt">Real Estate</div>
          </div>
        </div>
        <div className="radar-row center">
          <div className="radar-icon-container ric-4" onClick={() => scrollToSvc('svc-4')}>
            <div className="ric-box">🎓</div><div className="ric-txt">Education</div>
          </div>
          <div className="radar-icon-container ric-5" onClick={() => scrollToSvc('svc-5')}>
            <div className="ric-box">💼</div><div className="ric-txt">Service Biz</div>
          </div>
        </div>
        <div className="radar-row center" style={{ marginTop: '-20px', gap: '40px' }}>
          <div className="radar-icon-container ric-6" onClick={() => scrollToSvc('svc-6')}>
            <div className="ric-box">🏢</div><div className="ric-txt">SMEs</div>
          </div>
          <div className="radar-icon-container ric-7" onClick={() => scrollToSvc('svc-7')}>
            <div className="ric-box">📱</div><div className="ric-txt">Creators</div>
          </div>
        </div>
        
        <div className="radar-origin">
          <div className="radar-sweep"><div className="radar-sweep-line"></div></div>
          <div className="radar-circle rc-1"></div>
          <div className="radar-circle rc-2"></div>
          <div className="radar-circle rc-3"></div>
          <div className="radar-circle rc-4"></div>
          <div className="radar-circle rc-5"></div>
        </div>
        <div className="radar-fade-bottom"></div>
      </div>

      <div className="svc-grid">
        {serviceCards.map((svc, idx) => (
          <div 
            key={svc.id} 
            className={`svc-card-skewed rv ${idx % 3 === 1 ? 'd1' : idx % 3 === 2 ? 'd2' : ''}`} 
            id={svc.id}
            onClick={openScanModal}
          >
            <div>
              <div className="svc-sk-header">
                <span className="svc-sk-icon">{svc.icon}</span>
                <h3 className="svc-sk-title">{svc.title}</h3>
              </div>
              <div className="svc-sk-body">
                <p><strong className="leak-red">Leak:</strong> {svc.leak}</p>
                <p><strong>Fix:</strong> Capture and triage in under 30s. No manual handoff.</p>
              </div>

            </div>
            <div className="svc-sk-footer">Deploy Engine →</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

