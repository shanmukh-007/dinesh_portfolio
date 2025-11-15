import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      title: 'Web Development',
      description: 'Building responsive and modern web applications using latest technologies.',
      icon: '🌐'
    },
    {
      title: 'Mobile Development',
      description: 'Creating cross-platform mobile applications with React Native.',
      icon: '📱'
    },
    {
      title: 'Backend Development',
      description: 'Developing robust server-side applications and RESTful APIs.',
      icon: '⚙️'
    },
    {
      title: 'UI/UX Design',
      description: 'Designing intuitive and user-friendly interfaces.',
      icon: '🎨'
    }
  ];

  return (
    <section id="services" className="services">
      <h2>Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
