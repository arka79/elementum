
import React from 'react';

const Services = () => {
  const services = [
    { cat: "Collaborative & partnership", title: "We talk about our weight" },
    { cat: "Digital Innovation", title: "Piloting digital confidence" },
    { cat: "Strategic Growth", title: "Expanding your horizons" },
    { cat: "Creative Direction", title: "Defining visual languages" },
  ];

  return (
    <section className="services section-padding" id="services">
      <div className="container">
        <h2 className="services-title">
          What we <span className="highlight-green">can</span> <br />
          <span className="underline-yellow">offer</span> you!
        </h2>
        
        <div className="services-list">
          {services.map((s, i) => (
            <div key={i} className="service-row">
              <div className="service-cat">{s.cat}</div>
              <div className="service-title">{s.title}</div>
              <div className="service-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
