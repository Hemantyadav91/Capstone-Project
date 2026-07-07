import React from 'react';
import './ExplanationCard.css';

function ExplanationCard({ explanation }) {
  // Guard clause in case API result is empty
  if (!explanation || explanation.length === 0) return null;

  return (
    <div className="explanation-card card glass animate-scale">
      <div className="explanation-header">
        {/* Info circle SVG indicator */}
        <svg className="explanation-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
        <h3>Optimization Analysis</h3>
      </div>
      
      {/* List representing explanation bullet items */}
      <ul className="explanation-list">
        {explanation.map((item, index) => (
          <li key={index} className="explanation-item">
            <span className="explanation-bullet"></span>
            <p className="explanation-text">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExplanationCard;
