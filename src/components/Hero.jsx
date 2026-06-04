
import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="decorative-left">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <path d="M10 50 Q 25 10 50 50 T 90 50" stroke="#FF6B6B" strokeWidth="3" fill="none" />
          </svg>
        </div>
        
        <div className="hero-main">
          <h1 className="hero-title">
            The <span className="underline-yellow">thinkers</span> and <br />
            doers were <span className="highlight-pink">changing</span> <br />
            the <span className="highlight-green">status</span> Quo with
          </h1>
          <p className="hero-description">
            We create digital experiences that challenge the ordinary and redefine the modern aesthetic.
          </p>
        </div>

        <div className="decorative-right">
          <div className="purple-blob"></div>
        </div>
      </div>

      <div className="avatar-row">
        {[...Array(7)].map((_, i) => (
          <div key={i} className={`avatar av-item-${i}`} style={{
            width: `${60 + (i % 3) * 20}px`,
            height: `${60 + (i % 3) * 20}px`,
            position: 'absolute',
            left: `${15 + i * 11}%`,
            bottom: `${Math.random() * 15 + 5}%`,
            transform: `translateY(${Math.random() * 40 - 20}px)`,
          }}>
            <img src={`https://picsum.photos/200?random=${i}`} alt="team" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
