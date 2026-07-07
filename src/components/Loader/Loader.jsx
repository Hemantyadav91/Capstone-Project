import React, { useState, useEffect } from 'react';
import './Loader.css';

// Text steps showing the prompt engineering process
const LOADING_STEPS = [
  "Analyzing prompt intent...",
  "Structuring constraints & guidelines...",
  "Injecting expert persona & role...",
  "Formatting layout & template variables...",
  "Eliminating ambiguity & redundancies...",
  "Reviewing grammar & readability..."
];

function Loader() {
  const [stepIndex, setStepIndex] = useState(0);

  // Transition through loading texts every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prevIndex) => (prevIndex + 1) % LOADING_STEPS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-card card glass animate-scale" role="status" aria-live="polite">
      {/* Premium pulsing ring animation */}
      <div className="loader-visual">
        <div className="loader-pulse-ring"></div>
        <div className="loader-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
          </svg>
        </div>
      </div>
      <h3 className="loader-title">Crafting Your Prompt</h3>
      <p className="loader-step animate-fade" key={stepIndex}>
        {LOADING_STEPS[stepIndex]}
      </p>
      {/* Sliding color gradient progress indicator */}
      <div className="loader-progress-bar">
        <div className="loader-progress-fill"></div>
      </div>
    </div>
  );
}

export default Loader;
