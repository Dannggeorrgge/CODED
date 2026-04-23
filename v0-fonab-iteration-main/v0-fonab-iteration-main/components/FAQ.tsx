'use client';

import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems = [
    {
      q: 'Do you only work with businesses in Port Harcourt?',
      a: 'We are headquartered in PH, but our mechanism is built on Google Cloud Platform, allowing us to deploy revenue infrastructure for businesses across Lagos, Abuja, and globally. Location is irrelevant to automation.'
    },
    {
      q: 'What is the difference between a bot and FONAB Infrastructure?',
      a: 'A generic bot just answers questions. FONAB is an outcome-based mechanism: it uses a Retention Pipeline to create demand and an Automated Triage layer to secure booked calls in under 30 seconds. We solve for revenue, not just "chat".'
    },
    {
      q: 'Will this work during power or network outages?',
      a: 'Yes. The mechanism operates entirely on GCP (Google Cloud) with 99.9% uptime. Even if your physical office is offline, your automated capture and triage system continues to book calls 24/7.'
    },
    {
      q: 'How does this sit on top of my current systems?',
      a: 'In order to get you from A to B, we don\'t rebuild your business. We install a triage layer that integrates with your existing WhatsApp, Instagram, and Website. It runs on top of what you already have, fixing the response speed without replacing your team.'
    },
    {
      q: 'What is the boundary of this service?',
      a: 'We fix inbound speed and lead leakage. This mechanism is engineered to capture and qualify demand. It does not rebuild your entire sales operation, but it ensures your sales team only speaks to high-intent, qualified bookings.'
    }

  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq">
      <div className="rv">
        <div className="ew">Clarity</div>
        <h2>Common <em>Questions.</em></h2>
      </div>
      <div className="faq-wrap rv d1">
        {faqItems.map((item, idx) => (
          <div key={idx} className={`fqi ${openIndex === idx ? 'op' : ''}`}>
            <button 
              className="fqq" 
              onClick={() => toggleFaq(idx)} 
              aria-expanded={openIndex === idx}
            >
              {item.q} <span className="fqp">+</span>
            </button>
            <div className="fqa">
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
