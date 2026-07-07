import React, { useState } from 'react';
import './PromptForm.css';

// Categories configured according to requirements
const CATEGORIES = [
  { value: 'General', label: 'General Optimization' },
  { value: 'Coding', label: 'Coding & Development' },
  { value: 'Writing', label: 'Creative & Technical Writing' },
  { value: 'Study', label: 'Study & Learning Plans' },
  { value: 'Image Generation', label: 'Image Generation Prompts' },
  { value: 'Marketing', label: 'Marketing & Copywriting' },
  { value: 'Email', label: 'Professional Emails' },
  { value: 'Business', label: 'Business & Operations' },
  { value: 'Social Media', label: 'Social Media Posts' }
];

const CREATIVITY_LEVELS = [
  { value: 'low', label: 'Low (Precise & Factual)' },
  { value: 'medium', label: 'Medium (Balanced)' },
  { value: 'high', label: 'High (Creative & Expressive)' }
];

const LENGTH_OPTIONS = [
  { value: 'short', label: 'Short' },
  { value: 'medium', label: 'Medium' },
  { value: 'detailed', label: 'Detailed' }
];

function PromptForm({ 
  onSubmit, 
  isLoading, 
  initialPrompt = '', 
  initialCategory = 'General', 
  initialCreativity = 'medium', 
  initialLength = 'medium' 
}) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [category, setCategory] = useState(initialCategory);
  const [creativity, setCreativity] = useState(initialCreativity);
  const [length, setLength] = useState(initialLength);

  // Synchronize internal state with initial value props (e.g. when restoring from history)
  React.useEffect(() => {
    setPrompt(initialPrompt);
    setCategory(initialCategory);
    setCreativity(initialCreativity);
    setLength(initialLength);
  }, [initialPrompt, initialCategory, initialCreativity, initialLength]);
  const [error, setError] = useState('');

  // Handle prompt input change and clear validation errors dynamically
  const handlePromptChange = (e) => {
    setPrompt(e.target.value);
    if (error && e.target.value.trim().length >= 10) {
      setError('');
    }
  };

  // Reset the form back to initial state
  const handleClear = () => {
    setPrompt('');
    setCategory('General');
    setCreativity('medium');
    setLength('medium');
    setError('');
  };

  // Form submission validation
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    
    if (!trimmed) {
      setError('Prompt cannot be empty. Please type or paste a draft prompt.');
      return;
    }
    
    if (trimmed.length < 10) {
      setError('Please provide a slightly more descriptive prompt (minimum 10 characters).');
      return;
    }
    
    setError('');
    onSubmit({
      prompt: trimmed,
      category,
      creativity,
      length
    });
  };

  return (
    <form className="prompt-form card glass animate-slide-up" onSubmit={handleSubmit}>
      {/* Input Textarea Group */}
      <div className="form-group">
        <label htmlFor="user-prompt" className="form-label">
          <span>Enter your draft prompt</span>
          <span className={`character-count ${prompt.length >= 950 ? 'count-warning' : ''}`}>
            {prompt.length} / 1000 characters
          </span>
        </label>
        <textarea
          id="user-prompt"
          className={`prompt-textarea ${error ? 'textarea-error' : ''}`}
          placeholder="Paste your rough prompt here... e.g., 'write a python script to scrape data from a webpage' or 'generate an outline for a blog post about renewable energy'."
          value={prompt}
          onChange={handlePromptChange}
          disabled={isLoading}
          maxLength={1000}
        />
        {error && (
          <p className="error-message" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </p>
        )}
      </div>

      {/* Selectors Grid */}
      <div className="form-options">
        {/* Category Option */}
        <div className="option-group">
          <label htmlFor="prompt-category" className="form-label-small">Category</label>
          <select
            id="prompt-category"
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={isLoading}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        {/* Creativity Level Option */}
        <div className="option-group">
          <label htmlFor="prompt-creativity" className="form-label-small">Creativity</label>
          <select
            id="prompt-creativity"
            className="form-select"
            value={creativity}
            onChange={(e) => setCreativity(e.target.value)}
            disabled={isLoading}
          >
            {CREATIVITY_LEVELS.map((level) => (
              <option key={level.value} value={level.value}>{level.label}</option>
            ))}
          </select>
        </div>

        {/* Output Length Option */}
        <div className="option-group">
          <label htmlFor="prompt-length" className="form-label-small">Output Length</label>
          <select
            id="prompt-length"
            className="form-select"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            disabled={isLoading}
          >
            {LENGTH_OPTIONS.map((len) => (
              <option key={len.value} value={len.value}>{len.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Form Action Buttons */}
      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary clear-btn"
          onClick={handleClear}
          disabled={isLoading || !prompt}
          aria-label="Clear all inputs"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18"/>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
          </svg>
          Clear
        </button>
        <button
          type="submit"
          className="btn btn-primary submit-btn"
          disabled={isLoading}
          aria-label="Optimize prompt"
        >
          {isLoading ? (
            <>
              <span className="spinner-icon"></span>
              Optimizing...
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
              </svg>
              Optimize Prompt
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default PromptForm;
