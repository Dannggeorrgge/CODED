import React from 'react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Architect',
      role: 'Infrastructure Lead',
      bio: 'Specializes in autonomous system architecture and deployment pipelines.'
    },
    {
      name: 'Operator',
      role: 'AI Operations',
      bio: 'Builds and optimizes machine learning models for lead capture and automation.'
    },
    {
      name: 'Awareness Auditor',
      role: 'Client Success',
      bio: 'Ensures every client implementation delivers measurable revenue impact.'
    }
  ];

  return (
    <section id="team">
      <div className="rv">
        <div className="team-header">
          <span className="team-label">Our Team</span>
          <h2 className="team-title">Meet The Team Behind FONAB</h2>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="team-card">
              <div 
                className="team-image" 
                style={{ 
                  background: 'linear-gradient(135deg, rgba(75,155,68,.2) 0%, rgba(75,155,68,.05) 100%)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'var(--mu2)', 
                  fontSize: '40px' 
                }}
              >
                👤
              </div>
              <div className="team-info">
                <div className="team-name">{member.name}</div>
                <span className="team-role">{member.role}</span>
                <p className="team-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
