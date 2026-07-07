import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer glass">
      <div className="footer-container container">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} <span className="footer-brand">PromptCraft AI</span>. All rights reserved.
        </p>
        <p className="footer-project">
          Google & Kaggle AI Agents Intensive &bull; Capstone Project
        </p>
      </div>
    </footer>
  );
}

export default Footer;
