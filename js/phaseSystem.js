// ============================================
// CyberQuest - Phase System (Enhanced with i18n)
// ============================================

import { i18n } from './i18n.js';

export class PhaseSystem {
  constructor() {
    this.phases = [];
    this.phaseStates = {};
    this.currentPhaseIndex = 0;
    this.onPhaseUnlock = null;
    this.onPhaseComplete = null;
  }

  init(phaseData) {
    this.phases = phaseData || [];
    this.phases.forEach((phase, i) => {
      if (!this.phaseStates[phase.id]) {
        this.phaseStates[phase.id] = i === 0 ? 'active' : 'locked';
      }
    });
  }

  update(questSystem) {
    for (let i = 0; i < this.phases.length; i++) {
      const phase = this.phases[i];
      const allDone = phase.requiredQuests.every(qId => questSystem.getQuestState(qId) === 'completed');

      if (allDone && this.phaseStates[phase.id] !== 'completed') {
        this.phaseStates[phase.id] = 'completed';
        if (this.onPhaseComplete) this.onPhaseComplete(phase);

        if (i + 1 < this.phases.length) {
          const next = this.phases[i + 1];
          if (this.phaseStates[next.id] === 'locked') {
            this.phaseStates[next.id] = 'active';
            this.currentPhaseIndex = i + 1;
            if (this.onPhaseUnlock) this.onPhaseUnlock(next);
          }
        }
      }
    }
  }

  getCurrentPhaseName() {
    for (let i = this.phases.length - 1; i >= 0; i--) {
      if (this.phaseStates[this.phases[i].id] === 'active') return i18n.t(this.phases[i].name);
    }
    for (let i = this.phases.length - 1; i >= 0; i--) {
      if (this.phaseStates[this.phases[i].id] === 'completed') return i18n.t(this.phases[i].name) + ' ✓';
    }
    return 'Orientation';
  }

  getCurrentPhase() { return this.phases[this.currentPhaseIndex]; }

  getAllPhases() {
    return this.phases.map(p => ({ ...p, state: this.phaseStates[p.id] }));
  }

  getCompletionPercentage() {
    const done = Object.values(this.phaseStates).filter(s => s === 'completed').length;
    return Math.floor((done / this.phases.length) * 100);
  }

  getState() { return { phaseStates: { ...this.phaseStates }, currentPhaseIndex: this.currentPhaseIndex }; }
  loadState(state) {
    if (state.phaseStates) this.phaseStates = state.phaseStates;
    if (state.currentPhaseIndex != null) this.currentPhaseIndex = state.currentPhaseIndex;
  }
}
