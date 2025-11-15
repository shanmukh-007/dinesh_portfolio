import React from 'react';
import './Certificates.css';

function Certificates() {
  const certificates = [
    {
      title: 'React Developer Certification',
      issuer: 'Meta',
      date: '2024',
      description: 'Advanced React development and best practices'
    },
    {
      title: 'Full Stack Web Development',
      issuer: 'Coursera',
      date: '2023',
      description: 'Complete full stack development bootcamp'
    },
    {
      title: 'JavaScript Algorithms',
      issuer: 'freeCodeCamp',
      date: '2023',
      description: 'Data structures and algorithms in JavaScript'
    },
    {
      title: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2024',
      description: 'Cloud computing fundamentals and AWS services'
    }
  ];

  return (
    <section id="certificates" className="certificates">
      <h2>Certificates</h2>
      <div className="certificates-grid">
        {certificates.map((cert, index) => (
          <div key={index} className="certificate-card">
            <div className="certificate-badge">🏆</div>
            <h3>{cert.title}</h3>
            <p className="certificate-issuer">{cert.issuer}</p>
            <p className="certificate-date">{cert.date}</p>
            <p className="certificate-description">{cert.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
