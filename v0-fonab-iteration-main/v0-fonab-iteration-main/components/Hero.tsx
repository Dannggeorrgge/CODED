'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { openScanModal } from '@/utils/modals';

const Hero = () => {
  const globeRef = useRef<HTMLCanvasElement>(null);
  const [typewriterText, setTypewriterText] = useState('');
  
  // Typewriter effect
  useEffect(() => {
    const twWords = ['Hotels in PH', 'Clinics in Abuja', 'Agencies in Lagos'];
    let twI = 0;
    let twC = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const type = () => {
      const currentWord = twWords[twI];
      if (isDeleting) {
        setTypewriterText(currentWord.substring(0, twC - 1));
        twC--;
      } else {
        setTypewriterText(currentWord.substring(0, twC + 1));
        twC++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && twC === currentWord.length) {
        speed = 2500;
        isDeleting = true;
      } else if (isDeleting && twC === 0) {
        isDeleting = false;
        twI = (twI + 1) % twWords.length;
        speed = 500;
      }

      timeoutId = setTimeout(type, speed);
    };

    timeoutId = setTimeout(type, 1500);
    return () => clearTimeout(timeoutId);
  }, []);

  // Globe Canvas effect
  useEffect(() => {
    const canvas = globeRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;
    let nodes: { x: number, y: number, z: number }[] = [];
    const radius = 250;
    const nodeCount = 400;
    let angleX = 0, angleY = 0;
    let animationFrameId: number;

    const initGlobe = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      nodes = [];
      const phi = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < nodeCount; i++) {
        let y = 1 - (i / (nodeCount - 1)) * 2;
        let r = Math.sqrt(1 - y * y);
        let theta = phi * i;
        let x = Math.cos(theta) * r;
        let z = Math.sin(theta) * r;
        nodes.push({ x, y, z });
      }
    };

    const rotateX3D = (x: number, y: number, z: number, angle: number) => ({
      x,
      y: y * Math.cos(angle) - z * Math.sin(angle),
      z: y * Math.sin(angle) + z * Math.cos(angle)
    });

    const rotateY3D = (x: number, y: number, z: number, angle: number) => ({
      x: x * Math.cos(angle) + z * Math.sin(angle),
      y,
      z: -x * Math.sin(angle) + z * Math.cos(angle)
    });

    const renderGlobe = () => {
      ctx.clearRect(0, 0, width, height);
      angleX += 0.002;
      angleY += 0.003;

      const projectedNodes = nodes.map(node => {
        let p = rotateX3D(node.x, node.y, node.z, angleX);
        p = rotateY3D(p.x, p.y, p.z, angleY);
        let z = p.z + 2;
        let xProj = (p.x / z) * radius + width / 2;
        let yProj = (p.y / z) * radius + height / 2;
        return { xProj, yProj, z };
      });

      projectedNodes.forEach(p => {
        if (p.z > 2) return;
        let opacity = Math.max(0, (2 - p.z) / 2);
        ctx.beginPath();
        ctx.arc(p.xProj, p.yProj, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(75, 155, 68, ${opacity * 0.8})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(renderGlobe);
    };

    window.addEventListener('resize', initGlobe);
    initGlobe();
    renderGlobe();

    return () => {
      window.removeEventListener('resize', initGlobe);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="hero">
      <canvas ref={globeRef} id="globe-canvas"></canvas>
      <div className="hero-overlay"></div>
      <div className="hgrid"></div>
      
      <div className="hey">
        <span className="ld"></span>
        We help Nigerian businesses go from&nbsp;
        <span id="typewriter" style={{ color: 'var(--g1)' }}>{typewriterText}</span>
        <span className="tw-cursor"></span>
      </div>
      
      <h1 className="hh">
        We get local businesses to book calls 24/7<br />
        <em style={{ marginTop: '8px', display: 'block' }}>without hiring extra staff.</em>
      </h1>
      <span className="pre-qualifier">A promise of outcome: One system. One result. Zero human delay.</span>
      
      <p className="hs2">
        Most businesses try to use staff to follow up and hope they don't miss a lead.<br />
        <span style={{ color: 'var(--g1)' }}>Humans are slow. Automation isn't.</span><br />
        We install an automated triage system that sits on top of your current flow.
      </p>
      
      <div className="hctas">
        <button className="bp" onClick={openScanModal}>Run Revenue Scan →</button>
        <Link href="#architecture" className="bs">See The Mechanism</Link>
      </div>


      
      <div style={{ marginTop: '60px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '24px', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: 700, color: 'var(--g1)' }}>₦450M+</div>
          <div style={{ fontSize: '12px', color: 'var(--tx)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '8px' }}>Revenue Captured</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: 700, color: 'var(--g1)' }}>50+</div>
          <div style={{ fontSize: '12px', color: 'var(--tx)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '8px' }}>Nigerian Businesses</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: 700, color: 'var(--g1)' }}>14 Days</div>
          <div style={{ fontSize: '12px', color: 'var(--tx)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '8px' }}>Deployment</div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
