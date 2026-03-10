import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__social">
          <a href="#" className="social-link" aria-label="GitHub">github</a>
          <a href="#" className="social-link" aria-label="LinkedIn">linkedin</a>
          <a href="#" className="social-link" aria-label="Twitter">twitter</a>
        </div>
        <p className="footer__copy">&copy; 2026 Your Name. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
