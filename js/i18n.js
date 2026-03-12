// ============================================
// CyberQuest - Internationalization Module
// Supports English (en) and Portuguese (pt)
// ============================================

import { LOCALE_EN } from './data/locale_en.js';
import { LOCALE_PT } from './data/locale_pt.js';

const LOCALES = { en: LOCALE_EN, pt: LOCALE_PT };

class I18nManager {
  constructor() {
    this.locale = 'en';
    this.listeners = [];
  }

  /** Set active language and notify listeners */
  setLocale(locale) {
    if (LOCALES[locale]) {
      this.locale = locale;
      document.documentElement.lang = locale;
      this.listeners.forEach(fn => fn(locale));
    }
  }

  /** Get current locale code */
  getLocale() { return this.locale; }

  /**
   * Translate a bilingual object { en: '...', pt: '...' } or return string as-is
   * @param {string|object} v - Text or bilingual object
   * @param {object} [params] - Optional interpolation params { name: 'X' } → replaces {name}
   */
  t(v, params) {
    let text = typeof v === 'string' ? v : (v?.[this.locale] || v?.en || '');
    if (params) {
      for (const [k, val] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), val);
      }
    }
    return text;
  }

  /**
   * Get a UI string by dot-notation key (e.g. 'hud.level')
   * @param {string} key
   * @param {object} [params]
   */
  ui(key, params) {
    const parts = key.split('.');
    let obj = LOCALES[this.locale];
    for (const p of parts) {
      obj = obj?.[p];
      if (obj === undefined) {
        // Fallback to English
        obj = LOCALES.en;
        for (const p2 of parts) { obj = obj?.[p2]; if (obj === undefined) return key; }
        break;
      }
    }
    let text = typeof obj === 'string' ? obj : key;
    if (params) {
      for (const [k, val] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), val);
      }
    }
    return text;
  }

  /** Load or replace a locale's data at runtime */
  loadLocale(locale, data) {
    LOCALES[locale] = data;
  }

  /** Register a callback for language changes */
  onChange(fn) { this.listeners.push(fn); }
}

// Singleton instance
export const i18n = new I18nManager();
