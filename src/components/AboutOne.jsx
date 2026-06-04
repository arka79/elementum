
import React from 'react';

const AboutOne = () => {
  return (
    <section className="about-one section-padding">
      <div className="container about-grid">
        <div className="about-left">
          <h2 className="about-title">
            <span className="underline-yellow">Tomorrow</span> should <br />
            be better than <span className="highlight-green">today</span>
          </h2>
          <p className="about-text">
            Our approach blends technical precision with artistic intuition to create outcomes that feel inevitable yet surprising.
          </p>
          <a href="#" className="read-more">Read More</a>
        </div>
        <div className="about-right">
          <div className="image-wrapper">
            <div className="coral-polygon"></div>
            <img src="https://picsum.photos/id/101/500/500" alt="Office" className="circular-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOne;
