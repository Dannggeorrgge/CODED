import React from 'react';

interface RibbonProps {
  items: string[];
  reverse?: boolean;
  duration?: string;
  borderTop?: boolean;
}

const Ribbon: React.FC<RibbonProps> = ({ items, reverse = false, duration = '30s', borderTop = true }) => {
  return (
    <div className="mq2" aria-hidden="true" style={{ borderTop: borderTop ? undefined : 'none' }}>
      <div className="mt2" style={{ animationDirection: reverse ? 'reverse' : 'normal', animationDuration: duration }}>
        {/* Render twice for seamless loop */}
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="mi2">
            {item} <span className="sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ribbon;
