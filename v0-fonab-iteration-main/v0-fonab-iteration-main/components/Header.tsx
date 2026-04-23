'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { openScanModal, openArchModal, openLegalModal } from '@/utils/modals';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <header id="nav" className={isScrolled ? 'sc' : ''}>
        <Link href="#hero" className="nlogo" aria-label="FONAB Home">
          <div className="nmark">F</div>
          <div>
            <div className="nname">FONAB</div>
            <div className="nsub">Services Ltd</div>
          </div>
        </Link>
        
        <nav className="nlinks">
          <div className="nav-item">
            <Link href="#architecture" className="nav-link">
              The Mechanism
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Link>
            <div className="mega-menu">
              <div className="mega-item" style={{ cursor: 'pointer' }} onClick={() => openArchModal('demand')}>
                <div className="mega-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                  </svg>
                </div>
                <div className="mega-text">
                  <h4>Retention Pipeline</h4>
                  <p>Viral demand engine.</p>
                </div>
              </div>
              <div className="mega-item" style={{ cursor: 'pointer' }} onClick={() => openArchModal('capture')}>
                <div className="mega-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <div className="mega-text">
                  <h4>Automated Triage</h4>
                  <p>Instant lead qualification.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="nav-item">
            <Link href="#services" className="nav-link">
              Outcomes
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Link>
            <div className="mega-menu">
              <Link href="#services" className="mega-item">
                <div className="mega-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  </svg>
                </div>
                <div className="mega-text">
                  <h4>High-Value Capture</h4>
                  <p>Zero lead leakage.</p>
                </div>
              </Link>
              <Link href="#services" className="mega-item">
                <div className="mega-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div className="mega-text">
                  <h4>24/7 Booking</h4>
                  <p>Calls booked while you sleep.</p>
                </div>
              </Link>
            </div>
          </div>
          
          <Link href="#pricing" className="nav-link">Entry Points</Link>
          <Link href="#about" className="nav-link">The Mission</Link>
          <a href="https://calendly.com/danngeorrgee/15min-fonab-audit" target="_blank" rel="noopener noreferrer" className="ncta">Book a Call →</a>
        </nav>
        
        <button 
          className={`nbr ${isMenuOpen ? 'active' : ''}`} 
          id="nbr" 
          aria-label="Open Menu"
          onClick={toggleMenu}
        >
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22" style={{ strokeDasharray: '12 63' }}></path>
            <path d="M7 16 27 16"></path>
          </svg>
        </button>
      </header>

      <div className={`mob-menu ${isMenuOpen ? 'active' : ''}`} id="mobMenu">
        <div className="mob-close-row">
          <div className="mob-logo-small">FONAB</div>
          <button className="mob-close-btn" onClick={closeMenu}>✕ Close</button>
        </div>
        <div className="mob-group">
          <div className="mob-title">Navigate</div>
          <nav className="mob-links">
            <Link href="#architecture" onClick={closeMenu}>The Mechanism</Link>
            <Link href="#services" onClick={closeMenu}>Outcomes</Link>
            <Link href="#pricing" onClick={closeMenu}>Entry Points</Link>
            <Link href="#about" onClick={closeMenu}>The Mission</Link>
          </nav>
        </div>

        <div className="mob-group">
          <div className="mob-title">Action</div>
          <nav className="mob-links">
            <button 
              style={{ color: 'var(--g1)', background: 'none', border: 'none', textAlign: 'left', padding: '11px 0', width: '100%', cursor: 'pointer' }} 
              onClick={() => { closeMenu(); openScanModal(); }}
            >
              Run My Revenue Scan →
            </button>
          </nav>
        </div>
        <div className="mob-group">
          <div className="mob-title">Legal</div>
          <nav className="mob-links">
            <button onClick={() => { closeMenu(); openLegalModal('terms'); }} style={{ background: 'none', border: 'none', textAlign: 'left', padding: '11px 0', width: '100%', cursor: 'pointer' }}>Terms & Conditions</button>
            <button onClick={() => { closeMenu(); openLegalModal('privacy'); }} style={{ background: 'none', border: 'none', textAlign: 'left', padding: '11px 0', width: '100%', cursor: 'pointer' }}>Privacy Policy</button>
          </nav>
        </div>
      </div>
    </>
  );
};


export default Header;
