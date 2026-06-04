
import React from 'react';

const Testimonials = () => {
  return (
    <section className="testimonials section-padding">
      <div className="container">
        <h2 className="testimonial-title text-center">
          <span className="highlight-green">What</span> our customer <br />
          says <span className="underline-yellow">About Us</span>
        </h2>

        <div className="testimonial-container">
          <div className="testimonial-card">
            <div className="quote-mark">“</div>
            <p className="testimonial-text">
              Elementum completely transformed our brand identity. Their ability to blend luxury with functionality is unmatched in the industry.
            </p>
          </div>
          
          <div className="floating-avatars">
            <div className="av-top-left"><img src="https://i.pravatar.cc/150?u=10" alt="u" /></div>
            <div className="av-top-right"><img src="https://i.pravatar.cc/150?u=11" alt="u" /></div>
            <div className="av-bottom-right large"><img src="https://i.pravatar.cc/150?u=12" alt="u" /></div>
            <div className="av-bottom-left"><img src="https://i.pravatar.cc/150?u=13" alt="u" /></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
