'use client';

import React, { useEffect, useState } from 'react';

const FloatingElements = () => {
  const [showBtt, setShowBtt] = useState(false);

  useEffect(() => {
    // Scroll listener for Back to Top
    const handleScroll = () => {
      setShowBtt(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);

    // Custom cursor logic
    if (window.matchMedia("(pointer: fine)").matches) {
      document.body.classList.add('has-mouse');
      const cur = document.getElementById('cur');
      const curR = document.getElementById('curR');
      let mx = 0, my = 0, rx = 0, ry = 0;
      
      const handleMouseMove = (e: MouseEvent) => {
        mx = e.clientX;
        my = e.clientY;
        if (cur) {
          cur.style.left = mx + 'px';
          cur.style.top = my + 'px';
        }
      };
      
      document.addEventListener('mousemove', handleMouseMove);
      
      let animationFrameId: number;
      const loop = () => {
        rx += (mx - rx) * 0.13;
        ry += (my - ry) * 0.13;
        if (curR) {
          curR.style.left = rx + 'px';
          curR.style.top = ry + 'px';
        }
        animationFrameId = requestAnimationFrame(loop);
      };
      loop();
      
      const handleMouseEnter = () => cur?.classList.add('big');
      const handleMouseLeave = () => cur?.classList.remove('big');
      
      const interactiveEls = document.querySelectorAll('a, button, [role="button"], .c-opt, .mega-item, .svc-card-skewed, .op-card-wrap');
      interactiveEls.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });

      // Global Scroll Reveal (rv class)
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      document.querySelectorAll('.rv').forEach(el => revealObserver.observe(el));

      return () => {
        window.removeEventListener('scroll', handleScroll);
        document.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
        interactiveEls.forEach(el => {
          el.removeEventListener('mouseenter', handleMouseEnter);
          el.removeEventListener('mouseleave', handleMouseLeave);
        });
        revealObserver.disconnect();
      };
    }


    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div id="cur" aria-hidden="true"></div>
      <div id="curR" aria-hidden="true"></div>
      <button 
        id="btt" 
        className={showBtt ? 'show' : ''} 
        onClick={scrollToTop} 
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
};

export default FloatingElements;
