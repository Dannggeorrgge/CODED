import React from 'react';

const Clients = () => {
  return (
    <section id="clients">
      <div className="rv">
        <div className="clients-header">
          <span className="clients-label">Trusted By</span>
          <h2 className="clients-title">Leading Brands Across Industries</h2>
        </div>
        <div className="clients-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="client-logo">
              <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="50" y="22" fontFamily="Syne" fontSize="14" fontWeight="700" fill="var(--tx)" textAnchor="middle">Client {i}</text>
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
