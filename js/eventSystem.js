// ============================================
// CyberQuest - Event System (Enhanced with i18n)
// Random security events during gameplay
// ============================================

import { i18n } from './i18n.js';
import { RANDOM_EVENTS } from './data/gameData.js';

const MIN_EVENT_INTERVAL = 60;
const MAX_EVENT_INTERVAL = 120;
const EVENT_COOLDOWN = 30;

export class EventSystem {
  constructor() {
    this.active = false;
    this.currentEvent = null;
    this.timer = 0;
    this.nextEventIn = 0;
    this.eventHistory = [];
    this.enabled = true;
    this.cooldownTimer = 0;
    this.container = null;
    this.iconEl = null;
    this.titleEl = null;
    this.textEl = null;
    this.choicesEl = null;
    this.onChoice = null;
    this.audio = null;
  }

  init(audio) {
    this.audio = audio;
    this.container = document.getElementById('eventPopup');
    this.iconEl = document.getElementById('eventIcon');
    this.titleEl = document.getElementById('eventTitle');
    this.textEl = document.getElementById('eventText');
    this.choicesEl = document.getElementById('eventChoices');
    this._scheduleNextEvent();
  }

  _scheduleNextEvent() {
    this.nextEventIn = MIN_EVENT_INTERVAL +
      Math.random() * (MAX_EVENT_INTERVAL - MIN_EVENT_INTERVAL);
    this.timer = 0;
  }

  update(delta) {
    if (!this.enabled || this.active) return;
    if (this.cooldownTimer > 0) { this.cooldownTimer -= delta; return; }
    this.timer += delta;
    if (this.timer >= this.nextEventIn) this._triggerRandomEvent();
  }

  _triggerRandomEvent() {
    const available = RANDOM_EVENTS.filter(
      e => !this.eventHistory.slice(-3).includes(e.id)
    );
    if (available.length === 0) {
      this.eventHistory = [];
      this._scheduleNextEvent();
      return;
    }
    const event = available[Math.floor(Math.random() * available.length)];
    this._showEvent(event);
  }

  _showEvent(event) {
    this.active = true;
    this.currentEvent = event;
    this.eventHistory.push(event.id);

    this.iconEl.textContent = event.icon;
    this.titleEl.textContent = i18n.t(event.title);
    this.textEl.textContent = i18n.t(event.text);

    this.choicesEl.innerHTML = '';
    event.choices.forEach((choice, index) => {
      const btn = document.createElement('button');
      btn.className = 'event-choice';
      if (choice.effect.amount < 0) btn.classList.add('danger');
      btn.textContent = i18n.t(choice.text);
      btn.addEventListener('click', () => this._selectChoice(index));
      this.choicesEl.appendChild(btn);
    });

    this.container.classList.remove('hidden');
    if (this.audio) this.audio.playSound('eventAlert');
  }

  _selectChoice(index) {
    const choice = this.currentEvent.choices[index];
    if (!choice) return;
    if (this.onChoice) this.onChoice(choice.effect, i18n.t(choice.feedback));
    this._closeEvent();
  }

  _closeEvent() {
    this.active = false;
    this.currentEvent = null;
    this.container.classList.add('hidden');
    this.cooldownTimer = EVENT_COOLDOWN;
    this._scheduleNextEvent();
  }

  isActive() { return this.active; }
  setEnabled(enabled) { this.enabled = enabled; }
  forceTrigger() { this._triggerRandomEvent(); }
  getState() { return { eventHistory: [...this.eventHistory] }; }
  loadState(state) { if (state.eventHistory) this.eventHistory = state.eventHistory; }
}
