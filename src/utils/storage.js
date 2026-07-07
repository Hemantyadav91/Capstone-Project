export const STORAGE_KEYS = {
  HISTORY: 'promptcraft_history',
  THEME: 'promptcraft_theme'
};

/**
 * Loads prompt history from local storage.
 * @returns {Array} Array of history entries
 */
export function getHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to parse history:', err);
    return [];
  }
}

/**
 * Saves a new entry to prompt history, maintaining a max length of 5.
 * @param {Object} entry - { originalPrompt, optimizedPrompt, category }
 * @returns {Array} Updated history array
 */
export function saveToHistory(entry) {
  try {
    const current = getHistory();
    // Add unique ID and timestamp
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(undefined, { 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      ...entry
    };
    
    // Put at the beginning, limit to latest 5
    const updated = [newEntry, ...current].slice(0, 5);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to save to history:', err);
    return getHistory();
  }
}

/**
 * Deletes a single entry from history.
 * @param {string} id - The entry ID
 * @returns {Array} Updated history array
 */
export function deleteFromHistory(id) {
  try {
    const current = getHistory();
    const updated = current.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to delete history entry:', err);
    return getHistory();
  }
}

/**
 * Clears all history entries.
 */
export function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (err) {
    console.error('Failed to clear history:', err);
  }
}
