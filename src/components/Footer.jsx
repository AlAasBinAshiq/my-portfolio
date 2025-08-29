import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copyright">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
        <div className="social-links">
          <a href="#" className="social-link">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="#" className="social-link">
            <i className="fab fa-github"></i>
          </a>
         
        </div>
        <a href="#top" className="back-to-top">
          Back to Top
        </a>
      </div>
    </footer>
  );
};

export default Footer;