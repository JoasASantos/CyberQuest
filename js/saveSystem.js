// ============================================
// CyberQuest - Save System & Ranking Module
// localStorage persistence and leaderboard
// ============================================

const SAVE_KEY = 'cyberquest_save';
const RANKING_KEY = 'cyberquest_ranking';
const MAX_RANKINGS = 10;

/**
 * SaveSystem - Handles game state persistence using localStorage
 * Also manages the player ranking/leaderboard
 */
export class SaveSystem {
  constructor() {
    this.available = this._checkAvailability();
  }

  /**
   * Check if localStorage is available
   * @returns {boolean}
   */
  _checkAvailability() {
    try {
      localStorage.setItem('__test', '1');
      localStorage.removeItem('__test');
      return true;
    } catch (e) {
      console.warn('SaveSystem: localStorage not available');
      return false;
    }
  }

  /**
   * Save the current game state
   * @param {object} gameState - Full game state object
   * @returns {boolean} True if saved successfully
   */
  save(gameState) {
    if (!this.available) return false;

    try {
      const data = {
        ...gameState,
        savedAt: Date.now(),
        version: 1,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('SaveSystem: Failed to save:', e);
      return false;
    }
  }

  /**
   * Load the saved game state
   * @returns {object|null} Game state or null if no save
   */
  load() {
    if (!this.available) return null;

    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;

      const data = JSON.parse(raw);
      return data;
    } catch (e) {
      console.error('SaveSystem: Failed to load:', e);
      return null;
    }
  }

  /**
   * Check if a save file exists
   * @returns {boolean}
   */
  hasSave() {
    if (!this.available) return false;
    return localStorage.getItem(SAVE_KEY) !== null;
  }

  /**
   * Delete the save file
   * @returns {boolean}
   */
  deleteSave() {
    if (!this.available) return false;
    localStorage.removeItem(SAVE_KEY);
    return true;
  }

  // --- Ranking System ---

  /**
   * Add a score to the ranking
   * @param {string} name - Player name
   * @param {number} score - Total score
   * @param {object} [details] - Additional details (level, quests completed, etc.)
   * @returns {number} Rank position (1-based) or -1 if not ranked
   */
  addToRanking(name, score, details = {}) {
    const rankings = this.getRankings();

    const entry = {
      name,
      score,
      level: details.level || 1,
      security: details.security || 0,
      questsCompleted: details.questsCompleted || 0,
      date: Date.now(),
    };

    rankings.push(entry);

    // Sort by score descending
    rankings.sort((a, b) => b.score - a.score);

    // Keep only top entries
    const trimmed = rankings.slice(0, MAX_RANKINGS);

    // Save rankings
    this._saveRankings(trimmed);

    // Return rank of new entry
    const rank = trimmed.findIndex(r => r === entry);
    return rank >= 0 ? rank + 1 : -1;
  }

  /**
   * Get all rankings
   * @returns {Array}
   */
  getRankings() {
    if (!this.available) return [];

    try {
      const raw = localStorage.getItem(RANKING_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }

  /**
   * Save rankings to localStorage
   * @param {Array} rankings
   */
  _saveRankings(rankings) {
    if (!this.available) return;

    try {
      localStorage.setItem(RANKING_KEY, JSON.stringify(rankings));
    } catch (e) {
      console.error('SaveSystem: Failed to save rankings:', e);
    }
  }

  /**
   * Get the player's potential rank for a given score
   * @param {number} score
   * @returns {number} Potential rank (1-based)
   */
  getPotentialRank(score) {
    const rankings = this.getRankings();
    let rank = 1;
    for (const r of rankings) {
      if (score >= r.score) break;
      rank++;
    }
    return Math.min(rank, MAX_RANKINGS + 1);
  }

  /**
   * Clear all rankings
   */
  clearRankings() {
    if (!this.available) return;
    localStorage.removeItem(RANKING_KEY);
  }

  /**
   * Export game data as JSON (for future backend integration)
   * @returns {string} JSON string of all saved data
   */
  exportData() {
    return JSON.stringify({
      save: this.load(),
      rankings: this.getRankings(),
      exportedAt: Date.now(),
    }, null, 2);
  }

  /**
   * Import game data from JSON
   * @param {string} jsonString
   * @returns {boolean}
   */
  importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (data.save) this.save(data.save);
      if (data.rankings) this._saveRankings(data.rankings);
      return true;
    } catch (e) {
      console.error('SaveSystem: Failed to import:', e);
      return false;
    }
  }
}

// ============================================
// API REST Structure (prepared for backend)
// ============================================
// When integrating with a backend, replace localStorage calls
// with fetch() calls to these endpoints:
//
// POST /api/save          - Save game state
// GET  /api/save/:userId  - Load game state
// POST /api/ranking       - Submit score
// GET  /api/ranking       - Get leaderboard
// GET  /api/ranking/:userId - Get player rank
// POST /api/decisions     - Log player decisions (analytics)
// GET  /api/phases        - Get available training phases
// POST /api/progress      - Update training progress
//
// Example integration:
// async save(gameState) {
//   const response = await fetch('/api/save', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(gameState),
//   });
//   return response.ok;
// }
