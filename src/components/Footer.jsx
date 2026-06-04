
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h3>Company</h3>
          <a href="#home">Home</a>
          <a href="#studio">Studio</a>
          <a href="#service">Service</a>
          <a href="#blog">Blog</a>
        </div>
        <div className="footer-col">
          <h3>Terms & Policies</h3>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Explore</a>
          <a href="#">Accessibility</a>
        </div>
        <div className="footer-col">
          <h3>Follow Us</h3>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">Youtube</a>
          <a href="#">Twitter</a>
        </div>
        <div className="footer-col">
          <h3>Contact Info</h3>
          <p>1459 W Fulton St<br />STE 2D<br />Chicago, IL</p>
          <p>(123) 456-7890</p>
          <p>info@elementum.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>©2025 Elementum. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
