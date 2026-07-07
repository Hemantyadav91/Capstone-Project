import React from 'react';
import './History.css';

function History({ historyList, onReuse, onDelete, onClear }) {
  // Empty state handling
  if (!historyList || historyList.length === 0) {
    return (
      <div className="history-section card glass animate-scale">
        <div className="history-title-group">
          <svg className="history-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 8v4l3 3"/>
            <circle cx="12" cy="12" r="10"/>
          </svg>
          <h3>Recent Optimizations</h3>
        </div>
        <p className="history-empty">No optimization history found yet. Optimize a prompt to save your log!</p>
      </div>
    );
  }

  return (
    <div className="history-section card glass animate-scale">
      <div className="history-header">
        <div className="history-title-group">
          {/* History clock SVG logo */}
          <svg className="history-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 8v4l3 3"/>
            <circle cx="12" cy="12" r="10"/>
          </svg>
          <h3>Recent Optimizations</h3>
        </div>
        {/* Clear All Trigger */}
        <button onClick={onClear} className="history-clear-btn" title="Remove all items from browser local storage">
          Clear All
        </button>
      </div>

      <div className="history-list">
        {historyList.map((item) => (
          <div key={item.id} className="history-item">
            {/* Header info */}
            <div className="history-item-info">
              <span className="badge badge-primary history-item-badge">{item.category}</span>
              <span className="history-item-date">{item.date}</span>
            </div>
            
            {/* Snippet preview */}
            <p className="history-item-prompt">{item.originalPrompt}</p>
            
            {/* Item actions */}
            <div className="history-item-actions">
              <button 
                onClick={() => onReuse(item)} 
                className="history-btn reuse-btn" 
                title="Restore this result to view details and options"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                  <path d="M3 3v5h5"/>
                </svg>
                Restore
              </button>
              
              <button 
                onClick={() => onDelete(item.id)} 
                className="history-btn delete-btn" 
                title="Delete this item from history"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18"/>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                </svg>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
