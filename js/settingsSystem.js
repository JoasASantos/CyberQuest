// ============================================
// CyberQuest - Settings System
// Manages game configuration with persistence
// ============================================

const SETTINGS_KEY = 'cyberquest_settings';

const DEFAULTS = {
  language: 'en',
  musicVolume: 0.3,
  sfxVolume: 0.5,
  textSize: 'medium',   // 'small', 'medium', 'large'
  showMinimap: true,
  showFPS: false,
  cameraDistance: 1.0,   // 0.5 – 1.5 multiplier
  graphicsQuality: 'high', // 'high', 'medium', 'low'
};

const TEXT_SIZES = {
  small:  { dialogue: '0.42rem', hud: '0.35rem', body: '10px' },
  medium: { dialogue: '0.52rem', hud: '0.42rem', body: '12px' },
  large:  { dialogue: '0.65rem', hud: '0.52rem', body: '14px' },
};

export class SettingsSystem {
  constructor() {
    this.values = { ...DEFAULTS };
    this.listeners = [];
  }

  /** Load settings from localStorage */
  init() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) Object.assign(this.values, JSON.parse(raw));
    } catch { /* use defaults */ }
    this._apply();
  }

  /** Persist current settings */
  save() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.values)); } catch {}
  }

  /** Get a setting value */
  get(key) { return this.values[key]; }

  /** Set a setting value, apply, persist, and notify */
  set(key, value) {
    this.values[key] = value;
    this._apply();
    this.save();
    this.listeners.forEach(fn => fn(key, value));
  }

  /** Apply visual settings to the DOM */
  _apply() {
    const ts = TEXT_SIZES[this.values.textSize] || TEXT_SIZES.medium;
    document.documentElement.style.setProperty('--dialogue-font-size', ts.dialogue);
    document.documentElement.style.setProperty('--hud-font-size', ts.hud);
    document.documentElement.style.setProperty('--body-font-size', ts.body);
  }

  /** Subscribe to setting changes */
  onChange(fn) { this.listeners.push(fn); }

  /** Reset all settings to defaults */
  reset() {
    this.values = { ...DEFAULTS };
    this._apply();
    this.save();
  }
}
