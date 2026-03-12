// ============================================
// CyberQuest - Dialogue System (i18n Enhanced)
// ============================================

import { i18n } from './i18n.js';

const CHAR_DELAY = 30;
const FAST_CHAR_DELAY = 5;

export class DialogueSystem {
  constructor() {
    this.container = null;
    this.speakerEl = null;
    this.textEl = null;
    this.choicesEl = null;
    this.continueEl = null;

    this.active = false;
    this.dialogues = {};
    this.currentDialogue = null;
    this.currentNode = null;
    this.currentText = '';
    this.displayedText = '';
    this.charIndex = 0;
    this.charTimer = 0;
    this.isTyping = false;
    this.awaitingChoice = false;
    this.selectedChoice = -1;

    this.onEffect = null;
    this.onEnd = null;
    this.audio = null;
  }

  init(audio, dialogueData) {
    this.audio = audio;
    this.dialogues = dialogueData || {};
    this.container = document.getElementById('dialogueBox');
    this.speakerEl = document.getElementById('dialogueSpeaker');
    this.textEl = document.getElementById('dialogueText');
    this.choicesEl = document.getElementById('dialogueChoices');
    this.continueEl = document.getElementById('dialogueContinue');
  }

  startDialogue(dialogueId, onEffect, onEnd) {
    const dialogue = this.dialogues[dialogueId];
    if (!dialogue) { console.warn('Dialogue not found:', dialogueId); return false; }

    this.active = true;
    this.currentDialogue = dialogue;
    this.onEffect = onEffect;
    this.onEnd = onEnd;
    this.container.classList.remove('hidden');
    this.speakerEl.textContent = i18n.t(dialogue.speaker);
    this._showNode('start');
    if (this.audio) this.audio.playSound('dialogueOpen');
    return true;
  }

  _showNode(nodeId) {
    const node = this.currentDialogue.nodes.find(n => n.id === nodeId);
    if (!node) { this._endDialogue(); return; }

    this.currentNode = node;
    this.currentText = i18n.t(node.text);
    this.displayedText = '';
    this.charIndex = 0;
    this.charTimer = 0;
    this.isTyping = true;
    this.awaitingChoice = false;
    this.selectedChoice = -1;
    this.textEl.textContent = '';
    this.choicesEl.classList.add('hidden');
    this.choicesEl.innerHTML = '';
    this.continueEl.classList.remove('hidden');
    this.continueEl.querySelector('.blink').textContent = i18n.ui('dialogue.continuePrompt');

    if (node.effect) this._processEffect(node.effect);
  }

  update(delta, input) {
    if (!this.active) return;

    if (this.isTyping) {
      this.charTimer += delta * 1000;
      const delay = input.isKeyDown('Space') ? FAST_CHAR_DELAY : CHAR_DELAY;

      while (this.charTimer >= delay && this.charIndex < this.currentText.length) {
        this.charTimer -= delay;
        this.charIndex++;
        this.displayedText = this.currentText.substring(0, this.charIndex);
        this.textEl.textContent = this.displayedText;
        if (this.charIndex % 3 === 0 && this.audio) this.audio.playSound('dialogueChar');
      }

      if (this.charIndex >= this.currentText.length) {
        this.isTyping = false;
        this._onTypingComplete();
      }

      if (input.isKeyJustPressed('Space') && this.isTyping) {
        this.charIndex = this.currentText.length;
        this.displayedText = this.currentText;
        this.textEl.textContent = this.displayedText;
        this.isTyping = false;
        this._onTypingComplete();
        return;
      }
    }

    if (!this.isTyping && !this.awaitingChoice) {
      if (input.isConfirmPressed()) this._advance();
    }

    if (this.awaitingChoice) {
      const num = input.getNumberPressed();
      if (num !== null && num <= this.currentNode.choices.length) { this._selectChoice(num - 1); return; }
      if (input.isKeyJustPressed('ArrowUp') || input.isKeyJustPressed('KeyW')) this._highlightChoice(Math.max(0, this.selectedChoice - 1));
      if (input.isKeyJustPressed('ArrowDown') || input.isKeyJustPressed('KeyS')) this._highlightChoice(Math.min(this.currentNode.choices.length - 1, this.selectedChoice + 1));
      if (input.isConfirmPressed() && this.selectedChoice >= 0) this._selectChoice(this.selectedChoice);
    }
  }

  _onTypingComplete() {
    if (this.currentNode.choices?.length > 0) this._showChoices();
    else this.continueEl.classList.remove('hidden');
  }

  _showChoices() {
    this.awaitingChoice = true;
    this.continueEl.classList.add('hidden');
    this.choicesEl.classList.remove('hidden');
    this.choicesEl.innerHTML = '';

    this.currentNode.choices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.className = 'dialogue-choice';
      btn.innerHTML = `<span class="choice-number">[${i + 1}]</span> ${i18n.t(choice.text)}`;
      btn.addEventListener('click', () => this._selectChoice(i));
      btn.addEventListener('mouseenter', () => this._highlightChoice(i));
      this.choicesEl.appendChild(btn);
    });
    this._highlightChoice(0);
  }

  _highlightChoice(index) {
    this.selectedChoice = index;
    const btns = this.choicesEl.querySelectorAll('.dialogue-choice');
    btns.forEach((b, i) => b.classList.toggle('selected', i === index));
  }

  _selectChoice(index) {
    const choice = this.currentNode.choices[index];
    if (!choice) return;
    if (this.audio) this.audio.playSound('choiceSelect');
    if (choice.effect) this._processEffect(choice.effect);
    if (choice.next) this._showNode(choice.next);
    else this._endDialogue();
  }

  _advance() {
    if (this.currentNode.next) this._showNode(this.currentNode.next);
    else this._endDialogue();
  }

  _processEffect(effect) { if (this.onEffect) this.onEffect(effect); }

  _endDialogue() {
    this.active = false;
    this.currentDialogue = null;
    this.currentNode = null;
    this.container.classList.add('hidden');
    if (this.onEnd) this.onEnd();
  }

  isActive() { return this.active; }
  forceClose() { if (this.active) this._endDialogue(); }
}
