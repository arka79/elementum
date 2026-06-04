
import React from 'react';

const AboutTwo = () => {
  return (
    <section className="about-two section-padding">
      <div className="container about-grid reverse">
        <div className="about-left">
          <div className="image-wrapper">
            <div className="coral-triangles"></div>
            <img src="https://picsum.photos/id/102/500/500" alt="Work" className="circular-img" />
          </div>
        </div>
        <div className="about-right">
          <h2 className="about-title">
            <span className="highlight-green">See</span> how we can <br />
            help you process
          </h2>
          <p className="about-text">
            Efficiency isn't just about speed; it's about the flow of ideas from conception to execution.
          </p>
          <a href="#" className="read-more">Read More</a>
        </div>
      </div>
    </section>
  );
};

export default AboutTwo;

