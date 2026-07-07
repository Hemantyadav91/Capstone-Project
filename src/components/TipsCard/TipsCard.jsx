import React from 'react';
import './TipsCard.css';

function TipsCard({ tips }) {
  // Guard clause in case API result is empty
  if (!tips || tips.length === 0) return null;

  return (
    <div className="tips-card card glass animate-scale">
      <div className="tips-header">
        {/* Lightbulb SVG indicator */}
        <svg className="tips-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
          <path d="M9 18h6"/>
          <path d="M10 22h4"/>
        </svg>
        <h3>Pro Usage Tips</h3>
      </div>
      
      {/* List representing tip bullet items */}
      <ul className="tips-list">
        {tips.map((item, index) => (
          <li key={index} className="tips-item">
            <span className="tips-bullet"></span>
            <p className="tips-text">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TipsCard;
