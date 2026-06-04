
import React from 'react';

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <div className="coral-squig">
          <svg width="60" height="30" viewBox="0 0 60 30">
            <path d="M0 15 Q 15 0 30 15 T 60 15" stroke="#FF6B6B" strokeWidth="3" fill="none" />
          </svg>
        </div>
        
        <h2 className="newsletter-title">Subscribe to <br /> our newsletter</h2>
        <p className="newsletter-subtitle">Stay updated with our latest projects and insights.</p>
        
        <button className="subscribe-btn">Subscribe Now</button>
        
        <div className="purple-blob right"></div>
      </div>
    </section>
  );
};

export default Newsletter;
