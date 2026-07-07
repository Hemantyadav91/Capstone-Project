import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import PromptForm from './components/PromptForm/PromptForm';
import Loader from './components/Loader/Loader';
import ResultCard from './components/ResultCard/ResultCard';
import ExplanationCard from './components/ExplanationCard/ExplanationCard';
import TipsCard from './components/TipsCard/TipsCard';
import History from './components/History/History';
import Footer from './components/Footer/Footer';
import { optimizePrompt } from './services/gemini';
import { getHistory, saveToHistory, deleteFromHistory, clearHistory } from './utils/storage';
import './App.css';

function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('promptcraft_theme') || 'light';
  });
  
  // Optimization and UI State
  const [isLoading, setIsLoading] = useState(false);
  const [optimizedResult, setOptimizedResult] = useState(null);
  const [error, setError] = useState(null);
  const [lastParams, setLastParams] = useState(null); // Keep last parameters for regeneration
  
  // History list state
  const [historyList, setHistoryList] = useState([]);
  
  // Toast notifications list state
  const [toasts, setToasts] = useState([]);

  // Load theme and history logs on initial mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('promptcraft_theme', theme);
    setHistoryList(getHistory());
  }, [theme]);

  // Toggle between light and dark themes
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Helper to add toast messages
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Automatically dismiss toast after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  // Central submission handler linking UI form to Gemini API
  const handleOptimizePrompt = useCallback(async (params) => {
    setIsLoading(true);
    setError(null);
    setOptimizedResult(null); // Reset previous outputs
    setLastParams(params);    // Cache params for potential regeneration
    
    try {
      const result = await optimizePrompt(params);
      setOptimizedResult(result);
      
      // Save successfully optimized prompts to Local Storage history
      const updatedHistory = saveToHistory({
        originalPrompt: params.prompt,
        optimizedPrompt: result.optimizedPrompt,
        category: params.category,
        explanation: result.explanation,
        tips: result.tips,
        creativity: params.creativity,
        length: params.length
      });
      setHistoryList(updatedHistory);
      showToast('Prompt optimized successfully!', 'success');
    } catch (err) {
      const errMsg = err.message || 'An unexpected error occurred while optimizing.';
      setError(errMsg);
      showToast(errMsg, 'error');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  // Triggered by the regenerate action in the result panel
  const handleRegenerate = useCallback(() => {
    if (lastParams) {
      handleOptimizePrompt(lastParams);
    }
  }, [lastParams, handleOptimizePrompt]);

  // Restores a historical prompt into current active result view & populates form fields
  const handleReuseHistory = useCallback((historyItem) => {
    setOptimizedResult({
      optimizedPrompt: historyItem.optimizedPrompt,
      explanation: historyItem.explanation || [],
      tips: historyItem.tips || []
    });
    
    setLastParams({
      prompt: historyItem.originalPrompt,
      category: historyItem.category,
      creativity: historyItem.creativity || 'medium',
      length: historyItem.length || 'medium'
    });
    
    showToast('Prompt history restored!', 'info');
  }, [showToast]);

  // Deletes an individual history item
  const handleDeleteHistory = useCallback((id) => {
    const updated = deleteFromHistory(id);
    setHistoryList(updated);
    showToast('Item deleted from history.', 'info');
  }, [showToast]);

  // Clears all history entries
  const handleClearHistory = useCallback(() => {
    clearHistory();
    setHistoryList([]);
    showToast('History logs cleared.', 'info');
  }, [showToast]);

  return (
    <div className="app">
      {/* Top sticky navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      {/* Scrollable page body */}
      <main className="main-content container animate-fade">
        <Hero />
        
        {/* Prompt Input Form */}
        <PromptForm 
          onSubmit={handleOptimizePrompt} 
          isLoading={isLoading} 
          initialPrompt={lastParams?.prompt || ''}
          initialCategory={lastParams?.category || 'General'}
          initialCreativity={lastParams?.creativity || 'medium'}
          initialLength={lastParams?.length || 'medium'}
        />
        
        {/* Pulsate loader visual */}
        {isLoading && <Loader />}
        
        {/* Error Boundary Output */}
        {error && (
          <div className="error-card card glass animate-scale" role="alert">
            <div className="error-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <h3>Optimization Failed</h3>
            </div>
            <p className="error-text">{error}</p>
          </div>
        )}

        {/* Dynamic results outputs panel */}
        {optimizedResult && !isLoading && (
          <div className="results-section">
            <ResultCard 
              optimizedPrompt={optimizedResult.optimizedPrompt} 
              onRegenerate={handleRegenerate}
              isLoading={isLoading}
            />
            <div className="details-grid">
              <ExplanationCard explanation={optimizedResult.explanation} />
              <TipsCard tips={optimizedResult.tips} />
            </div>
          </div>
        )}

        {/* History logging feed */}
        <History 
          historyList={historyList}
          onReuse={handleReuseHistory}
          onDelete={handleDeleteHistory}
          onClear={handleClearHistory}
        />
      </main>

      {/* Kaggle Capstone project Footer */}
      <Footer />

      {/* Floating active toasts portal */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`} role="status">
            {toast.type === 'success' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            )}
            {toast.type === 'error' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            )}
            {toast.type === 'info' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
            )}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
