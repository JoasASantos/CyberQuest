// ============================================
// CyberQuest - Audio Manager (Pokemon/Digimon Edition)
// Procedural SFX + 5 distinct Pokemon/Digimon-inspired music tracks
// ============================================

/**
 * Note frequency map for clearer melody composition.
 * R = 0 means rest (silence).
 */
const N = {
  C2:65,  D2:73,  E2:82,  F2:87,  G2:98,  A2:110, Bb2:117, B2:123,
  C3:131, D3:147, E3:165, F3:175, G3:196, A3:220, Bb3:233, B3:247,
  C4:262, D4:294, E4:330, F4:349, G4:392, A4:440, Bb4:466, B4:494,
  C5:523, D5:587, E5:659, F5:698, G5:784, A5:880, Bb5:932, B5:988,
  C6:1047, D6:1175, E6:1319, R:0,
  // Sharps / accidentals used in some tracks
  Cs3:139, Eb3:156, Fs3:185, Ab3:208,
  Cs4:277, Eb4:311, Fs4:370, Ab4:415, Gs4:415,
  Cs5:554, Eb5:622, Fs5:740, Ab5:831, Gs5:831,
  Fs6:1480,
};

// ====== TRACK DEFINITIONS ======

const TRACKS = {

  // ──────────────────────────────────────────────
  // "CyberCity Theme" — Pokemon Town Music Style
  // Key: C major | BPM: 128 | I-IV-V-vi (C-F-G-Am)
  // Warm, welcoming, slightly nostalgic like Pallet Town
  // ──────────────────────────────────────────────
  main: {
    bpm: 128,
    melodyType: 'square',
    melody: [
      // Phrase A: Catchy opening hook (call) — 16 notes
      N.E5, N.G5, N.C6, N.B5,   N.A5, N.G5, N.E5, N.R,
      N.D5, N.E5, N.G5, N.A5,   N.G5, N.R,  N.R,  N.R,
      // Phrase A': Response — 16 notes (answer, resolves down)
      N.E5, N.G5, N.C6, N.B5,   N.A5, N.G5, N.A5, N.G5,
      N.E5, N.D5, N.C5, N.R,    N.C5, N.R,  N.R,  N.R,
      // Phrase B: Contrasting section (lifts to IV) — 16 notes
      N.F5, N.A5, N.C6, N.A5,   N.G5, N.F5, N.E5, N.R,
      N.G5, N.B5, N.D6, N.B5,   N.A5, N.G5, N.R,  N.R,
      // Phrase B': Resolution back to I — 16 notes
      N.A5, N.G5, N.E5, N.C5,   N.D5, N.E5, N.G5, N.A5,
      N.G5, N.E5, N.D5, N.C5,   N.C5, N.R,  N.R,  N.R,
    ],
    bass: [
      // Walking bass, one note per 2 melody beats (32 entries at bassInterval=2)
      N.C3, N.E3, N.G3, N.E3,   N.C3, N.G2, N.C3, N.E3,
      N.C3, N.E3, N.G3, N.E3,   N.C3, N.G2, N.C3, N.R,
      N.F3, N.A3, N.C3, N.F3,   N.G3, N.B3, N.D3, N.G3,
      N.A3, N.E3, N.A3, N.C3,   N.G3, N.E3, N.C3, N.R,
    ],
    bassNoteDur: 1.5,
    bassInterval: 2,
    arpeggio: [
      // I: C major arps
      [N.C4, N.E4, N.G4], [N.E4, N.G4, N.C5],
      [N.C4, N.E4, N.G4], [N.E4, N.G4, N.C5],
      // IV: F major arps
      [N.F4, N.A4, N.C5], [N.A4, N.C5, N.F5],
      // V: G major arps
      [N.G4, N.B4, N.D5], [N.B4, N.D5, N.G5],
      // vi: Am arps
      [N.A4, N.C5, N.E5], [N.C5, N.E5, N.A5],
      // Back to I for resolution
      [N.C4, N.E4, N.G4], [N.G4, N.C5, N.E5],
    ],
    arpInterval: 5.33,
    drums: true,
    drumPattern: 'standard',
  },

  // ──────────────────────────────────────────────
  // "Shadow Network" — Pokemon Team Rocket Hideout Style
  // Key: D minor | BPM: 108 | Dm-Bb-Gm-A
  // Mysterious, tense, slightly menacing
  // ──────────────────────────────────────────────
  dark: {
    bpm: 108,
    melodyType: 'sawtooth',
    melody: [
      // Phrase A: Creeping chromatic motif (call) — 16 notes
      N.D5, N.R,  N.F5, N.E5,   N.D5, N.Cs5,N.D5, N.R,
      N.A4, N.Bb4,N.A4, N.R,    N.R,  N.R,  N.R,  N.R,
      // Phrase A': Repeat with variation — 16 notes
      N.D5, N.R,  N.F5, N.E5,   N.D5, N.Cs5,N.D5, N.F5,
      N.A5, N.G5, N.F5, N.E5,   N.D5, N.R,  N.R,  N.R,
      // Phrase B: Tension build (Bb section) — 16 notes
      N.Bb4,N.D5, N.F5, N.R,    N.Bb4,N.D5, N.F5, N.A5,
      N.G5, N.F5, N.Eb5,N.D5,   N.R,  N.R,  N.R,  N.R,
      // Phrase B': Resolution on A (dominant) — 16 notes
      N.A4, N.Cs5,N.E5, N.R,    N.A4, N.Cs5,N.E5, N.G5,
      N.F5, N.E5, N.D5, N.Cs5,  N.D5, N.R,  N.R,  N.R,
    ],
    bass: [
      // Deep syncopated bass — Dm-Bb-Gm-A
      N.D2, N.R,  N.A2, N.R,    N.D2, N.R,  N.A2, N.R,
      N.D2, N.R,  N.A2, N.R,    N.D2, N.R,  N.R,  N.R,
      N.Bb2,N.R,  N.F2, N.R,    N.G2, N.R,  N.D2, N.R,
      N.A2, N.R,  N.E2, N.R,    N.A2, N.R,  N.R,  N.R,
    ],
    bassNoteDur: 2.0,
    bassInterval: 2,
    arpeggio: [
      // Dm
      [N.D4, N.F4, N.A4], [N.F4, N.A4, N.D5],
      // Bb
      [N.Bb3,N.D4, N.F4], [N.D4, N.F4, N.Bb4],
      // Gm
      [N.G3, N.Bb3,N.D4], [N.Bb3,N.D4, N.G4],
      // A (major dominant)
      [N.A3, N.Cs4,N.E4], [N.Cs4,N.E4, N.A4],
    ],
    arpInterval: 8,
    drums: true,
    drumPattern: 'tension',
  },

  // ──────────────────────────────────────────────
  // "Cyber Dojo" — Pokemon Gym Music Style
  // Key: G major | BPM: 152 | G-C-D-Em
  // Energetic, motivational, heroic
  // ──────────────────────────────────────────────
  training: {
    bpm: 152,
    melodyType: 'square',
    melody: [
      // Phrase A: Heroic ascending run (call) — 16 notes
      N.G4, N.A4, N.B4, N.D5,   N.G5, N.R,  N.D5, N.R,
      N.E5, N.D5, N.B4, N.A4,   N.G4, N.R,  N.R,  N.R,
      // Phrase A': Ascending higher (answer) — 16 notes
      N.G4, N.B4, N.D5, N.G5,   N.A5, N.G5, N.Fs5,N.G5,
      N.E5, N.D5, N.B4, N.G4,   N.G4, N.R,  N.R,  N.R,
      // Phrase B: IV-V power (C-D sections) — 16 notes
      N.C5, N.E5, N.G5, N.E5,   N.C5, N.R,  N.E5, N.R,
      N.D5, N.Fs5,N.A5, N.Fs5,  N.D5, N.R,  N.R,  N.R,
      // Phrase B': Triumphant resolution — 16 notes
      N.E5, N.G5, N.B5, N.G5,   N.E5, N.D5, N.C5, N.B4,
      N.A4, N.B4, N.D5, N.G5,   N.G5, N.R,  N.R,  N.R,
    ],
    bass: [
      // Driving bass — G-C-D-Em
      N.G2, N.G3, N.D3, N.G2,   N.G2, N.G3, N.D3, N.G2,
      N.G2, N.G3, N.D3, N.G2,   N.G2, N.R,  N.R,  N.R,
      N.C3, N.G3, N.C3, N.G3,   N.D3, N.A3, N.D3, N.A3,
      N.E3, N.B3, N.E3, N.G3,   N.G2, N.R,  N.R,  N.R,
    ],
    bassNoteDur: 1.0,
    bassInterval: 2,
    arpeggio: [
      // G major
      [N.G4, N.B4, N.D5], [N.B4, N.D5, N.G5],
      // C major
      [N.C5, N.E5, N.G5], [N.E5, N.G5, N.C6],
      // D major
      [N.D5, N.Fs5,N.A5], [N.Fs5,N.A5, N.D6],
      // Em
      [N.E4, N.G4, N.B4], [N.G4, N.B4, N.E5],
    ],
    arpInterval: 8,
    drums: true,
    drumPattern: 'driving',
  },

  // ──────────────────────────────────────────────
  // "Digital Meadow" — Pokemon Route Music Style
  // Key: A major | BPM: 100 | A-D-E-F#m
  // Gentle, peaceful, pastoral, walking music
  // ──────────────────────────────────────────────
  ambient: {
    bpm: 100,
    melodyType: 'triangle',
    melody: [
      // Phrase A: Gentle flowing melody (call) — 16 notes
      N.A4, N.B4, N.Cs5,N.E5,   N.Fs5,N.E5, N.Cs5,N.R,
      N.D5, N.E5, N.Fs5,N.E5,   N.D5, N.Cs5,N.R,  N.R,
      // Phrase A': Gentle response — 16 notes
      N.A4, N.Cs5,N.E5, N.Fs5,  N.E5, N.D5, N.Cs5,N.B4,
      N.A4, N.R,  N.A4, N.R,    N.R,  N.R,  N.R,  N.R,
      // Phrase B: Lift to IV-V — 16 notes
      N.D5, N.Fs5,N.A5, N.Fs5,  N.D5, N.R,  N.R,  N.R,
      N.E5, N.Gs5,N.B5, N.Gs5,  N.E5, N.R,  N.R,  N.R,
      // Phrase B': Warm resolution on vi to I — 16 notes
      N.Fs5,N.E5, N.D5, N.Cs5,  N.B4, N.A4, N.B4, N.Cs5,
      N.A4, N.R,  N.R,  N.R,    N.R,  N.R,  N.R,  N.R,
    ],
    bass: [
      // Simple root bass notes — A-D-E-F#m
      N.A2, N.R,  N.E3, N.R,    N.A2, N.R,  N.E3, N.R,
      N.A2, N.R,  N.E3, N.R,    N.A2, N.R,  N.R,  N.R,
      N.D3, N.R,  N.A3, N.R,    N.E3, N.R,  N.B3, N.R,
      N.Fs3,N.R,  N.Cs3,N.R,    N.A2, N.R,  N.R,  N.R,
    ],
    bassNoteDur: 2.5,
    bassInterval: 2,
    arpeggio: [
      // A major
      [N.A3, N.Cs4,N.E4], [N.Cs4,N.E4, N.A4],
      // D major
      [N.D4, N.Fs4,N.A4], [N.Fs4,N.A4, N.D5],
      // E major
      [N.E4, N.Gs4,N.B4], [N.Gs4,N.B4, N.E5],
      // F#m
      [N.Fs4,N.A4, N.Cs5],[N.A4, N.Cs5,N.Fs5],
    ],
    arpInterval: 8,
    drums: true,
    drumPattern: 'gentle',
  },

  // ──────────────────────────────────────────────
  // "Quiet Village" — Digimon Primary Village Style
  // Key: F major | BPM: 88 | F-Bb-C-Dm
  // Very peaceful, rural, warm, safe
  // ──────────────────────────────────────────────
  village: {
    bpm: 88,
    melodyType: 'sine',
    melody: [
      // Phrase A: Simple folk-like melody (call) — 16 notes
      N.F5, N.R,  N.A5, N.R,    N.G5, N.F5, N.E5, N.R,
      N.D5, N.R,  N.C5, N.R,    N.R,  N.R,  N.R,  N.R,
      // Phrase A': Gentle answer — 16 notes
      N.F5, N.R,  N.A5, N.R,    N.G5, N.A5, N.Bb5,N.R,
      N.A5, N.G5, N.F5, N.R,    N.F5, N.R,  N.R,  N.R,
      // Phrase B: Move to IV (Bb) — 16 notes
      N.Bb4,N.R,  N.D5, N.R,    N.F5, N.R,  N.D5, N.R,
      N.C5, N.R,  N.E5, N.R,    N.G5, N.R,  N.R,  N.R,
      // Phrase B': Tender resolution — 16 notes
      N.D5, N.R,  N.F5, N.R,    N.E5, N.D5, N.C5, N.R,
      N.A4, N.R,  N.C5, N.R,    N.F5, N.R,  N.R,  N.R,
    ],
    bass: [
      // Minimal warm bass — F-Bb-C-Dm
      N.F2, N.R,  N.R,  N.R,    N.C3, N.R,  N.R,  N.R,
      N.F2, N.R,  N.R,  N.R,    N.C3, N.R,  N.R,  N.R,
      N.Bb2,N.R,  N.R,  N.R,    N.C3, N.R,  N.R,  N.R,
      N.D3, N.R,  N.R,  N.R,    N.F2, N.R,  N.R,  N.R,
    ],
    bassNoteDur: 3.0,
    bassInterval: 2,
    arpeggio: [
      // F major — sparse and gentle
      [N.F4, N.A4, N.C5],
      [N.A4, N.C5, N.F5],
      // Bb major
      [N.Bb3,N.D4, N.F4],
      [N.D4, N.F4, N.Bb4],
      // C major
      [N.C4, N.E4, N.G4],
      [N.E4, N.G4, N.C5],
      // Dm
      [N.D4, N.F4, N.A4],
      [N.F4, N.A4, N.D5],
    ],
    arpInterval: 8,
    drums: true,
    drumPattern: 'sparse',
  },
};


/**
 * AudioManager - Procedural Pokemon/Digimon-inspired music and sound effects
 * 5 tracks: CyberCity Theme, Shadow Network, Cyber Dojo, Digital Meadow, Quiet Village
 * Each uses musical scales and patterns for authentic chiptune RPG feel
 */
export class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.musicPlaying = false;
    this.currentTrack = null;
    this.trackTimer = null;
    this.enabled = true;
    this.initialized = false;
    this.musicVolume = 0.3;
    this.sfxVolume = 0.5;
  }

  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.4;
      this.masterGain.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicVolume;
      this.musicGain.connect(this.masterGain);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVolume;
      this.sfxGain.connect(this.masterGain);
      this.initialized = true;
    } catch { this.enabled = false; }
  }

  async resume() {
    if (this.ctx?.state === 'suspended') await this.ctx.resume();
  }

  setMusicVolume(v) {
    this.musicVolume = v;
    if (this.musicGain) this.musicGain.gain.value = v;
  }

  setSfxVolume(v) {
    this.sfxVolume = v;
    if (this.sfxGain) this.sfxGain.gain.value = v;
  }

  // ====== SOUND EFFECTS ======

  playSound(name) {
    if (!this.enabled || !this.initialized) return;
    this.resume();
    const fn = this['_sfx_' + name];
    if (fn) fn.call(this);
  }

  _note(freq, type, dur, gain, delay = 0, dest = this.sfxGain) {
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(dest);
    o.start(t);
    o.stop(t + dur);
  }

  _sfx_interact() { this._note(880, 'square', 0.08, 0.25); this._note(1320, 'square', 0.1, 0.2, 0.05); }
  _sfx_dialogueOpen() { this._note(440, 'square', 0.06, 0.2); this._note(660, 'square', 0.08, 0.15, 0.06); }
  _sfx_dialogueChar() { this._note(220 + Math.random() * 40, 'square', 0.035, 0.05); }
  _sfx_choiceSelect() { this._note(660, 'square', 0.08, 0.2); this._note(880, 'square', 0.1, 0.15, 0.07); }
  _sfx_xpGain() { this._note(600, 'triangle', 0.15, 0.2); this._note(900, 'triangle', 0.15, 0.15, 0.08); }
  _sfx_xpLoss() { this._note(200, 'sawtooth', 0.2, 0.12); this._note(120, 'sawtooth', 0.2, 0.1, 0.1); }
  _sfx_eventAlert() { for (let i = 0; i < 3; i++) this._note(800, 'square', 0.08, 0.25, i * 0.12); }
  _sfx_menuOpen() { this._note(400, 'sine', 0.1, 0.15); this._note(600, 'sine', 0.1, 0.12, 0.06); }
  _sfx_notification() { this._note(880, 'sine', 0.08, 0.12); this._note(1100, 'sine', 0.1, 0.1, 0.05); }
  _sfx_step() { this._note(80 + Math.random() * 30, 'triangle', 0.06, 0.06); }
  _sfx_equip() { this._note(523, 'square', 0.06, 0.15); this._note(784, 'square', 0.08, 0.12, 0.05); this._note(1047, 'square', 0.1, 0.1, 0.1); }
  _sfx_doorOpen() { this._note(200, 'triangle', 0.15, 0.1); this._note(300, 'triangle', 0.2, 0.08, 0.1); }
  _sfx_terminal() { this._note(440, 'square', 0.03, 0.08); }

  _sfx_questComplete() {
    [523, 659, 784, 1047].forEach((f, i) => this._note(f, 'square', 0.2, 0.2, i * 0.12));
  }
  _sfx_levelUp() {
    [523, 659, 784, 1047, 784, 1047, 1318].forEach((f, i) => this._note(f, 'square', 0.15, 0.18, i * 0.09));
  }

  // ====== PERCUSSION ======

  _playDrum(type, time) {
    const ctx = this.ctx;
    if (type === 'kick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, time);
      osc.frequency.exponentialRampToValueAtTime(30, time + 0.1);
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + 0.15);
    } else if (type === 'hihat') {
      // Noise-based hihat
      const bufferSize = ctx.sampleRate * 0.05;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, time);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.05);
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 7000;
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      noise.start(time);
      noise.stop(time + 0.05);
    } else if (type === 'snare') {
      // Snare: short noise burst + tone
      const bufferSize = ctx.sampleRate * 0.08;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.12, time);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.08);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 3000;
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.musicGain);
      noise.start(time);
      noise.stop(time + 0.08);
      // Tone body
      const osc = ctx.createOscillator();
      const toneGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(200, time);
      osc.frequency.exponentialRampToValueAtTime(100, time + 0.05);
      toneGain.gain.setValueAtTime(0.15, time);
      toneGain.gain.exponentialRampToValueAtTime(0.01, time + 0.06);
      osc.connect(toneGain);
      toneGain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + 0.06);
    }
  }

  /**
   * Schedule drum pattern for the duration of a track loop.
   * @param {string} pattern - drum pattern type
   * @param {number} totalBeats - number of melody beats in the loop
   * @param {number} beatDur - duration of one beat in seconds
   */
  _scheduleDrums(pattern, totalBeats, beatDur) {
    const t0 = this.ctx.currentTime;

    if (pattern === 'standard') {
      // Kick on 1,3 ; hihat on every beat ; snare on 2,4
      for (let i = 0; i < totalBeats; i++) {
        const time = t0 + i * beatDur;
        const beatInMeasure = i % 4;
        if (beatInMeasure === 0 || beatInMeasure === 2) {
          this._playDrum('kick', time);
        }
        if (beatInMeasure === 1 || beatInMeasure === 3) {
          this._playDrum('snare', time);
        }
        this._playDrum('hihat', time);
      }
    } else if (pattern === 'tension') {
      // Kick on 1 ; hihat on every beat ; no snare, heavier kick
      for (let i = 0; i < totalBeats; i++) {
        const time = t0 + i * beatDur;
        const beatInMeasure = i % 4;
        if (beatInMeasure === 0) {
          this._playDrum('kick', time);
        }
        if (beatInMeasure === 2) {
          this._playDrum('kick', time);
        }
        if (beatInMeasure === 1 || beatInMeasure === 3) {
          this._playDrum('hihat', time);
        }
      }
    } else if (pattern === 'driving') {
      // Kick on every beat, hihat on off-beats, snare on 2,4
      for (let i = 0; i < totalBeats; i++) {
        const time = t0 + i * beatDur;
        const beatInMeasure = i % 4;
        this._playDrum('kick', time);
        this._playDrum('hihat', time + beatDur * 0.5);
        if (beatInMeasure === 1 || beatInMeasure === 3) {
          this._playDrum('snare', time);
        }
      }
    } else if (pattern === 'gentle') {
      // Kick on 1 only, hihat on 1 and 3 — very light
      for (let i = 0; i < totalBeats; i++) {
        const time = t0 + i * beatDur;
        const beatInMeasure = i % 4;
        if (beatInMeasure === 0) {
          this._playDrum('kick', time);
        }
        if (beatInMeasure === 0 || beatInMeasure === 2) {
          this._playDrum('hihat', time);
        }
      }
    } else if (pattern === 'sparse') {
      // Very minimal: kick on beat 1 every 2 measures, hihat on beat 1
      for (let i = 0; i < totalBeats; i++) {
        const time = t0 + i * beatDur;
        const beatInPhrase = i % 8;
        if (beatInPhrase === 0) {
          this._playDrum('kick', time);
        }
        if (beatInPhrase === 0 || beatInPhrase === 4) {
          this._playDrum('hihat', time);
        }
      }
    }
  }

  // ====== MUSIC SYSTEM ======
  // 5 distinct procedural Pokemon/Digimon-inspired chiptune tracks

  startMusic(trackName = 'main') {
    if (!this.enabled || !this.initialized) return;
    this.resume();
    this.stopMusic();
    this.musicPlaying = true;
    this.currentTrack = trackName;
    this._playTrack(trackName);
  }

  stopMusic() {
    this.musicPlaying = false;
    this.currentTrack = null;
    if (this.trackTimer) { clearTimeout(this.trackTimer); this.trackTimer = null; }
  }

  switchTrack(trackName) {
    if (this.currentTrack === trackName) return;
    this.startMusic(trackName);
  }

  _playTrack(name) {
    if (!this.musicPlaying || this.currentTrack !== name) return;
    const track = TRACKS[name];
    if (!track) return;

    const t = this.ctx.currentTime;
    const bpm = track.bpm;
    const beatDur = 60 / bpm;
    let totalDur = 0;

    // Play melody
    track.melody.forEach((note, i) => {
      if (note > 0) {
        this._mNote(note, track.melodyType || 'square', beatDur * 0.85, 0.1, i * beatDur);
      }
      totalDur = (i + 1) * beatDur;
    });

    // Play bass
    if (track.bass) {
      track.bass.forEach((note, i) => {
        if (note > 0) {
          this._mNote(note, 'triangle', beatDur * track.bassNoteDur, 0.08, i * beatDur * track.bassInterval);
        }
      });
    }

    // Play arpeggio/chords
    if (track.arpeggio) {
      track.arpeggio.forEach((chord, ci) => {
        chord.forEach((note, ni) => {
          if (note > 0) {
            this._mNote(note, 'sine', beatDur * 0.4, 0.04,
              ci * beatDur * track.arpInterval + ni * beatDur * 0.25);
          }
        });
      });
    }

    // Play drums
    if (track.drums && track.drumPattern) {
      this._scheduleDrums(track.drumPattern, track.melody.length, beatDur);
    }

    // Schedule next loop
    this.trackTimer = setTimeout(() => this._playTrack(name), totalDur * 1000);
  }

  /** Play a music note to the music gain node */
  _mNote(freq, type, dur, gain, delay = 0) {
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.02);
    g.gain.setValueAtTime(gain, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.musicGain);
    o.start(t);
    o.stop(t + dur + 0.01);
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) this.stopMusic();
  }
}

export { TRACKS };
