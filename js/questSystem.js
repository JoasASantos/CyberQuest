// ============================================
// CyberQuest - Quest System (Enhanced)
// Main/secondary quests, multi-step objectives, equipment rewards
// ============================================

import { i18n } from './i18n.js';
import { LEVEL_THRESHOLDS, LEVEL_TITLES } from './data/gameData.js';

export class QuestSystem {
  constructor() {
    this.questDefs = {};
    this.questStates = {};       // questId → 'available'|'active'|'completed'
    this.questProgress = {};     // questId → { currentStep: number }
    this.xp = 0;
    this.level = 1;
    this.securityLevel = 50;
    this.maxSecurity = 100;
    this.decisionLog = [];

    this.onQuestComplete = null;
    this.onLevelUp = null;
    this.onXPChange = null;
    this.onSecurityChange = null;
    this.audio = null;
  }

  init(audio, questDefinitions) {
    this.audio = audio;
    this.questDefs = {};
    for (const [id, quest] of Object.entries(questDefinitions)) {
      this.questDefs[id] = quest;
      if (!this.questStates[id]) this.questStates[id] = 'available';
    }
  }

  startQuest(questId) {
    if (this.questStates[questId] !== 'available') return false;
    this.questStates[questId] = 'active';
    this.questProgress[questId] = { currentStep: 0 };
    this._logDecision('quest_started', questId);
    return true;
  }

  /** Advance to next step of a multi-step quest */
  advanceStep(questId) {
    const quest = this.questDefs[questId];
    if (!quest?.steps) return;
    const progress = this.questProgress[questId];
    if (!progress) return;
    progress.currentStep++;
    if (progress.currentStep >= quest.steps.length) {
      this.completeQuest(questId);
    }
  }

  /** Get current step for a quest */
  getCurrentStep(questId) {
    const quest = this.questDefs[questId];
    const progress = this.questProgress[questId];
    if (!quest?.steps || !progress) return null;
    return quest.steps[progress.currentStep] || null;
  }

  completeQuest(questId) {
    const quest = this.questDefs[questId];
    if (!quest || this.questStates[questId] === 'completed') return false;
    this.questStates[questId] = 'completed';
    this.addXP(quest.xpReward || 0);
    this.addSecurity(quest.securityReward || 0);
    this._logDecision('quest_completed', questId);
    if (this.onQuestComplete) this.onQuestComplete(quest);
    if (this.audio) this.audio.playSound('questComplete');
    return true;
  }

  addXP(amount) {
    const oldLevel = this.level;
    this.xp = Math.max(0, this.xp + amount);
    this._recalculateLevel();
    if (amount > 0 && this.audio) this.audio.playSound('xpGain');
    else if (amount < 0 && this.audio) this.audio.playSound('xpLoss');
    if (this.level > oldLevel) {
      if (this.onLevelUp) this.onLevelUp(this.level, i18n.t(LEVEL_TITLES[this.level - 1]));
      if (this.audio) this.audio.playSound('levelUp');
    }
    if (this.onXPChange) this.onXPChange(this.xp, amount);
  }

  addSecurity(amount) {
    this.securityLevel = Math.max(0, Math.min(this.maxSecurity, this.securityLevel + amount));
    if (this.onSecurityChange) this.onSecurityChange(this.securityLevel, amount);
  }

  _recalculateLevel() {
    for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
      if (this.xp >= LEVEL_THRESHOLDS[i]) { this.level = i + 1; return; }
    }
    this.level = 1;
  }

  getXPForNextLevel() {
    return this.level < LEVEL_THRESHOLDS.length ? LEVEL_THRESHOLDS[this.level] : LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  }

  getXPProgress() {
    const cur = LEVEL_THRESHOLDS[this.level - 1] || 0;
    const next = this.getXPForNextLevel();
    const range = next - cur;
    return range <= 0 ? 1 : (this.xp - cur) / range;
  }

  getQuestState(questId) { return this.questStates[questId] || 'available'; }

  /** Get all quest definitions with their current state */
  getAllQuests() {
    return Object.entries(this.questDefs).map(([id, quest]) => ({
      id,
      ...quest,
      state: this.questStates[id] || 'available',
    }));
  }

  getActiveQuests() {
    return Object.entries(this.questStates)
      .filter(([, s]) => s === 'active')
      .map(([id]) => ({ id, ...this.questDefs[id] }));
  }

  getCompletedQuests() {
    return Object.entries(this.questStates)
      .filter(([, s]) => s === 'completed')
      .map(([id]) => ({ id, ...this.questDefs[id] }));
  }

  /** Get active main quest text */
  getActiveMainQuestText() {
    const main = this.getActiveQuests().find(q => q.category === 'main');
    if (main) {
      const step = this.getCurrentStep(main.id);
      if (step) return i18n.t(step.description);
      return i18n.t(main.title);
    }
    return i18n.ui('hud.explore');
  }

  /** Get active side quest text */
  getActiveSideQuestText() {
    const side = this.getActiveQuests().find(q => q.category === 'secondary');
    return side ? i18n.t(side.title) : '';
  }

  getLevelTitle() {
    return i18n.t(LEVEL_TITLES[Math.min(this.level - 1, LEVEL_TITLES.length - 1)]);
  }

  calculateScore() {
    return Math.floor(this.xp + this.securityLevel * 5 + this.getCompletedQuests().length * 50);
  }

  _logDecision(type, detail) {
    this.decisionLog.push({ type, detail, timestamp: Date.now(), xp: this.xp, level: this.level, security: this.securityLevel });
  }

  getState() {
    return {
      xp: this.xp, level: this.level, securityLevel: this.securityLevel,
      questStates: { ...this.questStates },
      questProgress: JSON.parse(JSON.stringify(this.questProgress)),
      decisionLog: [...this.decisionLog],
    };
  }

  loadState(state) {
    if (state.xp != null) this.xp = state.xp;
    if (state.level) this.level = state.level;
    if (state.securityLevel != null) this.securityLevel = state.securityLevel;
    if (state.questStates) this.questStates = state.questStates;
    if (state.questProgress) this.questProgress = state.questProgress;
    if (state.decisionLog) this.decisionLog = state.decisionLog;
  }
}
