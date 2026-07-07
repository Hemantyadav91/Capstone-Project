import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <header className="hero container animate-fade">
      <div className="hero-content">
        <div className="hero-badge badge badge-primary animate-slide-up">
          Powered by Gemini AI
        </div>
        <h1 className="hero-title animate-slide-up">
          Transform Simple Prompts <br />
          into <span className="hero-gradient-text">Powerful AI Prompts</span>
        </h1>
        <p className="hero-subtitle animate-slide-up">
          Optimize your text prompts for coding, creative writing, study plans, image generation, marketing copy, and business workflows using Google Gemini.
        </p>
      </div>
    </header>
  );
}

export default Hero;
