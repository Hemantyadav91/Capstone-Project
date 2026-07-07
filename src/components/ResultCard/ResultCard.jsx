import React, { useState } from 'react';
import './ResultCard.css';

function ResultCard({ optimizedPrompt, onRegenerate, isLoading }) {
  const [copied, setCopied] = useState(false);

  // Copy text to clipboard and trigger checkmark state
  const handleCopy = async () => {
    if (!optimizedPrompt) return;
    try {
      await navigator.clipboard.writeText(optimizedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Download optimized prompt as a local .txt file
  const handleDownload = () => {
    if (!optimizedPrompt) return;
    try {
      const element = document.createElement("a");
      const file = new Blob([optimizedPrompt], { type: 'text/plain;charset=utf-8' });
      element.href = URL.createObjectURL(file);
      element.download = "promptcraft-optimized-prompt.txt";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (err) {
      console.error('Failed to download file:', err);
    }
  };

  return (
    <div className="result-card card glass animate-scale">
      <div className="result-card-header">
        <div className="result-card-title-group">
          {/* Sparkle SVG indicating optimized output */}
          <svg className="result-icon animate-pulse" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
          </svg>
          <h3>Optimized Prompt</h3>
        </div>
        
        {/* Action Button Controls */}
        <div className="result-card-actions">
          {/* Download Action */}
          <button 
            onClick={handleDownload} 
            className="btn btn-secondary btn-sm action-btn" 
            title="Download prompt as TXT file"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            <span>Download</span>
          </button>
          
          {/* Copy Clipboard Action */}
          <button 
            onClick={handleCopy} 
            className={`btn btn-secondary btn-sm action-btn ${copied ? 'btn-copied' : ''}`} 
            title="Copy optimized prompt to clipboard"
          >
            {copied ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span className="success-text">Copied!</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span>Copy</span>
              </>
            )}
          </button>

          {/* Regenerate Action */}
          <button 
            onClick={onRegenerate} 
            disabled={isLoading} 
            className="btn btn-primary btn-sm action-btn regenerate-btn" 
            title="Regenerate optimization with same parameters"
          >
            <svg className={isLoading ? 'spin-icon' : ''} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
              <path d="M16 16h5v5"/>
            </svg>
            <span>Regenerate</span>
          </button>
        </div>
      </div>
      
      {/* Display Box */}
      <div className="prompt-display-container">
        <pre className="prompt-display-text">{optimizedPrompt}</pre>
      </div>
    </div>
  );
}

export default ResultCard;
