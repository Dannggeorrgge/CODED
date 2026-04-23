'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TextRevealProps {
  text: string;
  signatureId?: string;
  className?: string;
}

const TextReveal: React.FC<TextRevealProps> = ({ text, className }) => {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [words, setWords] = useState<string[]>([]);

  useEffect(() => {
    setWords(text.split(/\s+/));
  }, [text]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      let progress = (windowHeight - rect.top) / (windowHeight * 0.7);
      progress = Math.max(0, Math.min(1, progress));

      const wordElements = containerRef.current.querySelectorAll('.reveal-word');
      wordElements.forEach((word, index) => {
        const wordStart = index / wordElements.length;
        (word as HTMLElement).style.opacity = progress > wordStart ? '1' : '0.15';
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [words]);

  return (
    <h2 ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span key={idx} className="reveal-word" style={{ opacity: 0.15 }}>
          {word}{' '}
        </span>
      ))}
    </h2>
  );
};

export default TextReveal;
