// ============================================
// CyberQuest - Main Entry Point
// Initializes all game systems and runs the game loop
// ============================================

import * as THREE from 'three';
import { SceneManager } from './scene.js';
import { InputManager } from './inputManager.js';
import { Player } from './player.js';
import { GameMap } from './map.js';
import { NPCManager } from './npc.js';
import { CollisionSystem } from './collisionSystem.js';
import { DialogueSystem } from './dialogueSystem.js';
import { QuestSystem } from './questSystem.js';
import { UIManager } from './ui.js';
import { PhaseSystem } from './phaseSystem.js';
import { EventSystem } from './eventSystem.js';
import { SaveSystem } from './saveSystem.js';
import { AudioManager } from './audioManager.js';
import { i18n } from './i18n.js';
import { SettingsSystem } from './settingsSystem.js';
import { TerminalSystem } from './terminalSystem.js';
import { EquipmentSystem } from './equipmentSystem.js';
import { InteriorSystem } from './interiorSystem.js';
import { PedestrianSystem } from './pedestrianSystem.js';
import { WaypointSystem } from './waypointSystem.js';
import { AchievementSystem } from './achievementSystem.js';
import { VillageMap } from './villageMap.js';

import {
  NPC_DATA,
  DIALOGUES,
  QUESTS,
  PHASES,
  INTERIORS,
  AREAS,
  CHARACTER_CLASSES,
  EQUIPMENT_ITEMS,
  TERMINAL_SCENARIOS,
  BUILDINGS,
  GATE,
  VILLAGE_NPCS,
} from './data/gameData.js';
import { LOCALE_EN } from './data/locale_en.js';
import { LOCALE_PT } from './data/locale_pt.js';

/**
 * Game - Main game controller class
 * Orchestrates all systems and manages the game loop
 *
 * State machine: 'loading' | 'title' | 'charSelect' | 'playing' | 'paused' | 'terminal'
 */
class Game {
  constructor() {
    // Core engine
    this.sceneManager = new SceneManager();
    this.input = new InputManager();
    this.collisionSystem = new CollisionSystem();
    this.audioManager = new AudioManager();
    this.clock = new THREE.Clock();

    // Game entities
    this.player = new Player();
    this.gameMap = new GameMap();
    this.npcManager = new NPCManager();

    // Game systems
    this.dialogueSystem = new DialogueSystem();
    this.questSystem = new QuestSystem();
    this.ui = new UIManager();
    this.phaseSystem = new PhaseSystem();
    this.eventSystem = new EventSystem();
    this.saveSystem = new SaveSystem();
    this.settings = new SettingsSystem();
    this.terminalSystem = new TerminalSystem();
    this.equipSystem = new EquipmentSystem();
    this.interiorSystem = new InteriorSystem();
    this.pedestrianSystem = new PedestrianSystem();
    this.waypointSystem = new WaypointSystem();
    this.achievementSystem = new AchievementSystem();
    this.villageMap = new VillageMap();
    this.villageNPCManager = new NPCManager();

    // Game state
    this.state = 'loading'; // loading | title | charSelect | playing | paused | terminal
    this.isRunning = false;
    this.playerName = 'Agent';
    this.characterClass = null;
    this.currentArea = null;
    this.currentMap = 'city'; // 'city' | 'village'
    this.missionMenuVisible = false;
    this.achievementPopupTimer = null;

    this._areaTimeout = null;

    // Bind methods
    this._gameLoop = this._gameLoop.bind(this);
  }

  /**
   * Initialize all game systems and start
   */
  async init() {
    const canvas = document.getElementById('gameCanvas');

    // --- Initialize settings and i18n first ---
    this.settings.init();

    // Load locale data into i18n
    i18n.loadLocale('en', LOCALE_EN);
    i18n.loadLocale('pt', LOCALE_PT);
    const lang = this.settings.get('language');
    i18n.setLocale(lang);

    // --- Update loading progress ---
    this._updateLoading(10, 'Initializing renderer...');

    // Initialize core engine
    this.sceneManager.init(canvas);
    this.input.init();
    this.collisionSystem.init();

    // Add Tab to prevented default keys
    this._setupKeyPrevention();

    this._updateLoading(25, 'Generating world...');

    // Initialize game world
    this.gameMap.init(this.sceneManager.scene, this.collisionSystem);

    this._updateLoading(40, 'Building interiors...');

    // Initialize interiors
    this.interiorSystem.init(this.sceneManager.scene, INTERIORS, this.collisionSystem);

    this._updateLoading(50, 'Spawning entities...');

    // Initialize NPCs (do NOT init player yet - wait for character select)
    this.npcManager.init(this.sceneManager.scene, NPC_DATA, this.collisionSystem);

    this._updateLoading(55, 'Building village...');

    // Initialize village map (hidden initially)
    this.villageMap.init(this.sceneManager.scene, this.collisionSystem);
    this.villageMap.group.visible = false;

    // Initialize village NPCs (hidden initially)
    this.villageNPCManager.init(this.sceneManager.scene, VILLAGE_NPCS, this.collisionSystem);
    this.villageNPCManager.hideOverworldNPCs();

    this._updateLoading(60, 'Spawning pedestrians...');

    // Initialize pedestrian system
    const pathTiles = this.gameMap.getPathTiles();
    this.pedestrianSystem.init(this.sceneManager.scene, pathTiles);

    this._updateLoading(65, 'Setting up waypoints...');

    // Initialize waypoint and achievement systems
    this.waypointSystem.init(this.sceneManager.scene);

    this._updateLoading(70, 'Loading systems...');

    // Initialize game systems
    this.audioManager.init();
    this.dialogueSystem.init(this.audioManager, DIALOGUES);
    this.questSystem.init(this.audioManager, QUESTS);
    this.phaseSystem.init(PHASES);
    this.eventSystem.init(this.audioManager);
    this.equipSystem.init(this.audioManager, EQUIPMENT_ITEMS);
    this.terminalSystem.init(this.audioManager);
    this.ui.init();

    this._updateLoading(85, 'Connecting systems...');

    // Setup callbacks
    this._setupCallbacks();

    // Setup UI event handlers
    this._setupUIHandlers();

    // Setup settings listeners
    this._setupSettingsListeners();

    // Apply initial settings
    this._applyAllSettings();

    this._updateLoading(100, 'Ready!');

    // Transition to title screen after brief delay
    setTimeout(() => {
      this._showTitleScreen();
    }, 500);
  }

  /**
   * Prevent default browser actions for game keys
   */
  _setupKeyPrevention() {
    window.addEventListener('keydown', (e) => {
      if (['Tab'].includes(e.key)) {
        e.preventDefault();
      }
    });
  }

  /**
   * Setup inter-system callbacks
   */
  _setupCallbacks() {
    // Quest completion callback
    this.questSystem.onQuestComplete = (quest) => {
      this.ui.showQuestComplete(quest);
      this.phaseSystem.update(this.questSystem);

      // Award equipment reward if present
      if (quest.equipmentReward) {
        this.equipSystem.addItem(quest.equipmentReward);
        const item = this.equipSystem.getItem(quest.equipmentReward);
        if (item) {
          this.ui.showNotification(
            i18n.ui('equipment.obtained', { item: i18n.t(item.name) }),
            'success',
            4000
          );
        }
      }
    };

    // Level up callback
    this.questSystem.onLevelUp = (level, title) => {
      this.ui.showNotification(
        i18n.ui('notification.levelUp', { level, title }),
        'success',
        4000
      );
    };

    // XP change callback
    this.questSystem.onXPChange = (total, amount) => {
      if (amount > 0) {
        this.ui.showNotification(
          i18n.ui('notification.xpGain', { amount }),
          'success'
        );
      } else if (amount < 0) {
        this.ui.showNotification(
          i18n.ui('notification.xpLoss', { amount }),
          'danger'
        );
      }
    };

    // Security change callback
    this.questSystem.onSecurityChange = (level, amount) => {
      if (amount > 0) {
        this.ui.showNotification(
          i18n.ui('notification.secUp', { amount }),
          'success'
        );
      } else if (amount < 0) {
        this.ui.showNotification(
          i18n.ui('notification.secDown', { amount }),
          'danger'
        );
      }
    };

    // Phase unlock callback
    this.phaseSystem.onPhaseUnlock = (phase) => {
      this.ui.showNotification(
        i18n.ui('notification.phaseUnlock', { name: i18n.t(phase.name) }),
        'info',
        4000
      );
    };

    // Event choice callback
    this.eventSystem.onChoice = (effect, feedback) => {
      this._processEffect(effect);
      this.ui.showNotification(
        feedback,
        effect.amount >= 0 ? 'success' : 'danger',
        4000
      );
    };

    // Equipment change callback (update player visuals)
    this.equipSystem.onEquipChange = () => {
      const tool = this.equipSystem.getEquipped('tool');
      this.player.updateToolVisual(tool);
    };

    // Achievement unlock callback
    this.achievementSystem.onUnlock = (ach) => {
      this._showAchievementPopup(ach);
      this.audioManager.playSound('questComplete');
    };
  }

  /**
   * Setup title screen, pause menu, and character select button handlers
   */
  _setupUIHandlers() {
    // Title screen buttons
    document.getElementById('btnNewGame').addEventListener('click', () => {
      this._showCharacterSelect();
    });

    const btnContinue = document.getElementById('btnContinue');
    if (this.saveSystem.hasSave()) {
      btnContinue.style.display = 'block';
    }
    btnContinue.addEventListener('click', () => {
      this._continueGame();
    });

    document.getElementById('btnRanking').addEventListener('click', () => {
      this._showRankingFromTitle();
    });

    // Settings button on title screen (if it exists)
    const btnSettings = document.getElementById('btnSettings');
    if (btnSettings) {
      btnSettings.addEventListener('click', () => {
        this._showSettingsFromTitle();
      });
    }

    // Pause menu buttons
    document.getElementById('btnResume').addEventListener('click', () => {
      this._resume();
    });

    document.getElementById('btnSave').addEventListener('click', () => {
      this._saveGame();
    });

    document.getElementById('btnShowRanking').addEventListener('click', () => {
      this._showRanking();
    });

    document.getElementById('btnBackFromRanking').addEventListener('click', () => {
      this._hideRanking();
    });

    document.getElementById('btnQuit').addEventListener('click', () => {
      this._quitToTitle();
    });

    // Pause settings button (if it exists)
    const btnPauseSettings = document.getElementById('btnPauseSettings');
    if (btnPauseSettings) {
      btnPauseSettings.addEventListener('click', () => {
        this._showSettingsFromPause();
      });
    }
  }

  /**
   * Setup settings change listeners
   */
  _setupSettingsListeners() {
    this.settings.onChange((key, value) => {
      switch (key) {
        case 'language':
          i18n.setLocale(value);
          break;
        case 'musicVolume':
          this.audioManager.setMusicVolume(value);
          break;
        case 'sfxVolume':
          this.audioManager.setSfxVolume(value);
          break;
        case 'cameraDistance':
          this.sceneManager.setCameraDistance(value);
          break;
        case 'showMinimap': {
          const minimapEl = document.getElementById('minimapCanvas');
          if (minimapEl) {
            minimapEl.style.display = value ? 'block' : 'none';
          }
          break;
        }
        case 'graphicsQuality':
          this.sceneManager.setGraphicsQuality(value);
          break;
      }
    });
  }

  /**
   * Apply all current settings to subsystems
   */
  _applyAllSettings() {
    this.audioManager.setMusicVolume(this.settings.get('musicVolume'));
    this.audioManager.setSfxVolume(this.settings.get('sfxVolume'));
    this.sceneManager.setCameraDistance(this.settings.get('cameraDistance'));
    this.sceneManager.setGraphicsQuality(this.settings.get('graphicsQuality'));

    const minimapEl = document.getElementById('minimapCanvas');
    if (minimapEl) {
      minimapEl.style.display = this.settings.get('showMinimap') ? 'block' : 'none';
    }
  }

  /**
   * Show the title screen
   */
  _showTitleScreen() {
    document.getElementById('loadingScreen').classList.add('hidden');
    document.getElementById('titleScreen').classList.remove('hidden');
    this.state = 'title';

    // Check for existing save
    if (this.saveSystem.hasSave()) {
      document.getElementById('btnContinue').style.display = 'block';
    }
  }

  /**
   * Show character selection screen
   */
  _showCharacterSelect() {
    document.getElementById('titleScreen').classList.add('hidden');

    const charScreen = document.getElementById('charSelectScreen');
    if (charScreen) {
      charScreen.classList.remove('hidden');
    }

    this.state = 'charSelect';

    // Build character select UI
    this._buildCharacterSelectUI();
  }

  /**
   * Build the character selection screen dynamically
   */
  _buildCharacterSelectUI() {
    const charScreen = document.getElementById('charSelectScreen');
    if (!charScreen) return;

    const title = i18n.ui('charSelect.title');
    const enterNameLabel = i18n.ui('charSelect.enterName');
    const defaultName = i18n.ui('charSelect.defaultName');
    const startLabel = i18n.ui('charSelect.start');

    // Build class cards
    const classCards = CHARACTER_CLASSES.map((cls, index) => {
      const charKey = `charSelect.char${index + 1}`;
      const nameText = i18n.ui(charKey + '.name');
      const descText = i18n.ui(charKey + '.desc');
      const statsHtml = Object.entries(cls.stats)
        .map(([stat, val]) => `<span class="char-stat">${i18n.ui('hud.' + stat)}: ${val}</span>`)
        .join(' ');

      return `<div class="char-class-card" data-class-index="${index}">
        <div class="char-class-name">${nameText}</div>
        <div class="char-class-desc">${descText}</div>
        <div class="char-class-stats">${statsHtml}</div>
      </div>`;
    }).join('');

    // Build customization swatches
    const skinPresets = Player.getSkinPresets();
    const hairColorPresets = Player.getHairColorPresets();
    const hairStyles = [
      { en: 'Short', pt: 'Curto' },
      { en: 'Long', pt: 'Longo' },
      { en: 'Ponytail', pt: 'Rabo' },
      { en: 'Mohawk', pt: 'Moicano' },
    ];

    const skinSwatches = skinPresets.map((c, i) =>
      `<div class="color-swatch${i === 0 ? ' active' : ''}" data-skin-index="${i}" style="background:#${c.toString(16).padStart(6, '0')}"></div>`
    ).join('');

    const hairSwatches = hairColorPresets.map((c, i) =>
      `<div class="color-swatch${i === 0 ? ' active' : ''}" data-hair-index="${i}" style="background:#${c.toString(16).padStart(6, '0')}"></div>`
    ).join('');

    const hairStyleBtns = hairStyles.map((s, i) =>
      `<button class="hair-style-btn${i === 0 ? ' active' : ''}" data-style-index="${i}">${i18n.t(s)}</button>`
    ).join('');

    charScreen.innerHTML = `
      <div class="char-select-content">
        <h2 class="char-select-title">${title}</h2>
        <div class="char-name-input">
          <label class="char-label" for="charNameInput">${enterNameLabel}</label>
          <input type="text" id="charNameInput" maxlength="20" placeholder="${defaultName}" value="" autocomplete="off" />
        </div>
        <div class="char-classes">${classCards}</div>
        <div class="char-custom-section">
          <label class="char-label">${i18n.t({ en: 'CUSTOMIZE', pt: 'PERSONALIZAR' })}</label>
          <div class="char-custom-row">
            <label>${i18n.t({ en: 'Gender', pt: 'Gênero' })}</label>
            <button class="char-gender-btn active" data-gender="male">${i18n.t({ en: 'Male', pt: 'Masculino' })}</button>
            <button class="char-gender-btn" data-gender="female">${i18n.t({ en: 'Female', pt: 'Feminino' })}</button>
          </div>
          <div class="char-custom-row">
            <label>${i18n.t({ en: 'Skin', pt: 'Pele' })}</label>
            ${skinSwatches}
          </div>
          <div class="char-custom-row">
            <label>${i18n.t({ en: 'Hair Color', pt: 'Cor Cabelo' })}</label>
            ${hairSwatches}
          </div>
          <div class="char-custom-row">
            <label>${i18n.t({ en: 'Hair Style', pt: 'Estilo' })}</label>
            ${hairStyleBtns}
          </div>
        </div>
        <button id="btnStartMission" class="menu-btn char-confirm" disabled>${startLabel}</button>
      </div>
    `;

    // Customization state
    let selectedIndex = -1;
    let customization = {
      gender: 'male',
      skinColor: skinPresets[0],
      hairColor: hairColorPresets[0],
      hairStyle: 0,
    };

    // Bind card selection
    const cards = charScreen.querySelectorAll('.char-class-card');
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.classIndex);
        selectedIndex = idx;
        cards.forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
        document.getElementById('btnStartMission').disabled = false;
      });
    });

    // Bind gender toggle
    charScreen.querySelectorAll('.char-gender-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        charScreen.querySelectorAll('.char-gender-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        customization.gender = btn.dataset.gender;
      });
    });

    // Bind skin color swatches
    charScreen.querySelectorAll('[data-skin-index]').forEach(swatch => {
      swatch.addEventListener('click', () => {
        charScreen.querySelectorAll('[data-skin-index]').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        customization.skinColor = skinPresets[parseInt(swatch.dataset.skinIndex)];
      });
    });

    // Bind hair color swatches
    charScreen.querySelectorAll('[data-hair-index]').forEach(swatch => {
      swatch.addEventListener('click', () => {
        charScreen.querySelectorAll('[data-hair-index]').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        customization.hairColor = hairColorPresets[parseInt(swatch.dataset.hairIndex)];
      });
    });

    // Bind hair style buttons
    charScreen.querySelectorAll('.hair-style-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        charScreen.querySelectorAll('.hair-style-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        customization.hairStyle = parseInt(btn.dataset.styleIndex);
      });
    });

    // Bind start button
    document.getElementById('btnStartMission').addEventListener('click', () => {
      if (selectedIndex < 0) return;

      const nameInput = document.getElementById('charNameInput');
      const name = (nameInput.value.trim()) || defaultName;
      const charClass = CHARACTER_CLASSES[selectedIndex];

      this._startGameWithClass(charClass, name, customization);
    });
  }

  /**
   * Start the game after character selection
   * @param {object} charClass - Selected CHARACTER_CLASSES entry
   * @param {string} name - Player name
   * @param {object} [customization] - { gender, skinColor, hairColor, hairStyle }
   */
  _startGameWithClass(charClass, name, customization = {}) {
    this.characterClass = charClass;
    this.playerName = name;

    // Hide character select
    const charScreen = document.getElementById('charSelectScreen');
    if (charScreen) charScreen.classList.add('hidden');

    // Initialize player with class, name, and customization
    this.player.init(this.sceneManager.scene, charClass, name, 25 * 2, 28 * 2, customization);

    // Set base stats from character class
    this.equipSystem.setBaseStats(charClass.stats);

    // Add starting equipment
    if (charClass.startEquipment) {
      this.equipSystem.addItem(charClass.startEquipment);
      this.equipSystem.equip(charClass.startEquipment);
    }

    // Update HUD player name
    const nameEl = document.getElementById('hudPlayerName');
    if (nameEl) nameEl.textContent = this.playerName;

    // Show HUD and start
    this.ui.show();
    this.state = 'playing';

    // Initialize audio (needs user interaction)
    this.audioManager.resume();
    this.audioManager.startMusic('main');

    // Start the game loop
    if (!this.isRunning) {
      this.isRunning = true;
      this.clock.start();
      this._gameLoop();
    }

    // Show welcome notification
    this.ui.showNotification(
      i18n.ui('notification.welcome', { name: this.playerName }),
      'info',
      3000
    );
  }

  /**
   * Continue from a saved game
   */
  _continueGame() {
    const saveData = this.saveSystem.load();
    if (!saveData) return;

    // Determine character class from save
    const savedClassId = saveData.characterClass;
    const charClass = CHARACTER_CLASSES.find((c) => c.id === savedClassId) || CHARACTER_CLASSES[0];
    const savedName = saveData.playerName || 'Agent';

    // Hide title
    document.getElementById('titleScreen').classList.add('hidden');

    // Initialize player with saved class
    this.characterClass = charClass;
    this.playerName = savedName;
    this.player.init(this.sceneManager.scene, charClass, savedName, 25 * 2, 28 * 2);

    // Set base stats
    this.equipSystem.setBaseStats(charClass.stats);

    // Restore saved system states
    if (saveData.questState) this.questSystem.loadState(saveData.questState);
    if (saveData.phaseState) this.phaseSystem.loadState(saveData.phaseState);
    if (saveData.eventState) this.eventSystem.loadState(saveData.eventState);
    if (saveData.equipmentState) this.equipSystem.loadState(saveData.equipmentState);
    if (saveData.interiorState) this.interiorSystem.loadState(saveData.interiorState, this.player);
    if (saveData.achievementState) this.achievementSystem.loadState(saveData.achievementState);
    if (saveData.currentMap) this.currentMap = saveData.currentMap;
    if (saveData.settings) {
      Object.entries(saveData.settings).forEach(([key, val]) => {
        this.settings.set(key, val);
      });
    }

    // Restore player position
    if (saveData.playerPos) {
      this.player.setPosition(saveData.playerPos.x, saveData.playerPos.z);
    }

    // If player was inside a building, restore interior mode
    if (this.interiorSystem.isInside()) {
      this.sceneManager.setInteriorMode(true);
    }

    // Update HUD player name
    const nameEl = document.getElementById('hudPlayerName');
    if (nameEl) nameEl.textContent = this.playerName;

    // Show HUD and start
    this.ui.show();
    this.state = 'playing';

    // If saved in village, restore village map visibility
    if (this.currentMap === 'village') {
      this.gameMap.group.visible = false;
      this.villageMap.group.visible = true;
      this.pedestrianSystem.setVisible(false);
      this.npcManager.hideOverworldNPCs();
      this.villageNPCManager.showOverworldNPCs();
    }

    // Initialize audio
    this.audioManager.resume();
    this.audioManager.startMusic(this.currentMap === 'village' ? 'village' : 'main');

    // Start game loop
    if (!this.isRunning) {
      this.isRunning = true;
      this.clock.start();
      this._gameLoop();
    }

    this.ui.showNotification(i18n.ui('notification.loaded'), 'success');
  }

  /**
   * Show ranking display from pause menu
   */
  _showRanking() {
    document.getElementById('pauseMenu').classList.add('hidden');
    const rankingDisplay = document.getElementById('rankingDisplay');
    rankingDisplay.classList.remove('hidden');
    this._renderRankings();
  }

  /**
   * Show rankings from title screen
   */
  _showRankingFromTitle() {
    document.getElementById('titleScreen').classList.add('hidden');
    document.getElementById('pauseOverlay').classList.remove('hidden');
    document.getElementById('pauseMenu').classList.add('hidden');
    document.getElementById('pauseTitle').textContent = i18n.ui('pause.ranking');
    document.getElementById('rankingDisplay').classList.remove('hidden');
    this._renderRankings();

    // Override back button to return to title
    document.getElementById('btnBackFromRanking').onclick = () => {
      document.getElementById('pauseOverlay').classList.add('hidden');
      document.getElementById('titleScreen').classList.remove('hidden');
      // Restore normal back button behavior
      document.getElementById('btnBackFromRanking').onclick = () => this._hideRanking();
    };
  }

  /**
   * Show settings from title screen
   */
  _showSettingsFromTitle() {
    const settingsOverlay = document.getElementById('settingsOverlay');
    if (!settingsOverlay) return;
    document.getElementById('titleScreen').classList.add('hidden');
    settingsOverlay.classList.remove('hidden');
    this._bindSettingsUI(settingsOverlay, () => {
      settingsOverlay.classList.add('hidden');
      document.getElementById('titleScreen').classList.remove('hidden');
    });
  }

  /**
   * Show settings from pause menu
   */
  _showSettingsFromPause() {
    const settingsOverlay = document.getElementById('settingsOverlay');
    if (!settingsOverlay) return;
    document.getElementById('pauseMenu').classList.add('hidden');
    settingsOverlay.classList.remove('hidden');
    this._bindSettingsUI(settingsOverlay, () => {
      settingsOverlay.classList.add('hidden');
      document.getElementById('pauseMenu').classList.remove('hidden');
    });
  }

  /**
   * Bind settings panel UI controls to settings values
   * @param {HTMLElement} panel
   * @param {Function} onBack - Called when back button is pressed
   */
  _bindSettingsUI(panel, onBack) {
    // Helper: bind button groups (data-setting + data-value buttons)
    const bindButtonGroup = (settingKey) => {
      const buttons = panel.querySelectorAll(`[data-setting="${settingKey}"]`);
      const currentVal = String(this.settings.get(settingKey));
      buttons.forEach(btn => {
        const btnVal = btn.dataset.value;
        btn.classList.toggle('active', btnVal === currentVal);
        btn.onclick = () => {
          buttons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          // Convert "true"/"false" strings to booleans for showMinimap
          let val = btnVal;
          if (val === 'true') val = true;
          else if (val === 'false') val = false;
          this.settings.set(settingKey, val);
        };
      });
    };

    // Language buttons
    bindButtonGroup('language');

    // Text size buttons
    bindButtonGroup('textSize');

    // Graphics quality buttons
    bindButtonGroup('graphicsQuality');

    // Minimap toggle buttons
    bindButtonGroup('showMinimap');

    // Music volume slider (0-100 in HTML, 0-1 in settings)
    const musicSlider = document.getElementById('settingsMusicVol');
    if (musicSlider) {
      musicSlider.value = Math.round(this.settings.get('musicVolume') * 100);
      musicSlider.oninput = () => this.settings.set('musicVolume', parseInt(musicSlider.value) / 100);
    }

    // SFX volume slider (0-100 in HTML, 0-1 in settings)
    const sfxSlider = document.getElementById('settingsSfxVol');
    if (sfxSlider) {
      sfxSlider.value = Math.round(this.settings.get('sfxVolume') * 100);
      sfxSlider.oninput = () => this.settings.set('sfxVolume', parseInt(sfxSlider.value) / 100);
    }

    // Camera distance slider (if present)
    const camSlider = document.getElementById('settingsCamDist');
    if (camSlider) {
      camSlider.value = Math.round(this.settings.get('cameraDistance') * 100);
      camSlider.oninput = () => this.settings.set('cameraDistance', parseInt(camSlider.value) / 100);
    }

    // Back button
    const backBtn = document.getElementById('btnSettingsClose');
    if (backBtn) {
      backBtn.onclick = onBack;
    }
  }

  /**
   * Render ranking list
   */
  _renderRankings() {
    const rankings = this.saveSystem.getRankings();
    const list = document.getElementById('rankingList');

    if (rankings.length === 0) {
      list.innerHTML = `<p style="text-align:center;color:#888;">${i18n.ui('pause.noScores')}</p>`;
      return;
    }

    list.innerHTML = rankings
      .map(
        (r, i) =>
          `<div class="ranking-entry">
        <span class="ranking-rank">#${i + 1}</span>
        <span class="ranking-name">${r.name} (Lv.${r.level})</span>
        <span class="ranking-score">${r.score}</span>
      </div>`
      )
      .join('');
  }

  /**
   * Hide ranking display
   */
  _hideRanking() {
    document.getElementById('rankingDisplay').classList.add('hidden');
    document.getElementById('pauseMenu').classList.remove('hidden');
    document.getElementById('pauseTitle').textContent = i18n.ui('pause.title');
  }

  /**
   * Pause the game
   */
  _pause() {
    this.state = 'paused';
    document.getElementById('pauseOverlay').classList.remove('hidden');
    document.getElementById('pauseMenu').classList.remove('hidden');
    document.getElementById('rankingDisplay').classList.add('hidden');
    document.getElementById('pauseTitle').textContent = i18n.ui('pause.title');
    this.audioManager.playSound('menuOpen');
  }

  /**
   * Resume from pause
   */
  _resume() {
    this.state = 'playing';
    document.getElementById('pauseOverlay').classList.add('hidden');
    // Also hide settings overlay if visible
    const settingsOverlay = document.getElementById('settingsOverlay');
    if (settingsOverlay) settingsOverlay.classList.add('hidden');
  }

  /**
   * Quit to title screen
   */
  _quitToTitle() {
    // Submit score to ranking
    const score = this.questSystem.calculateScore();
    if (score > 0) {
      this.saveSystem.addToRanking(this.playerName, score, {
        level: this.questSystem.level,
        security: this.questSystem.securityLevel,
        questsCompleted: this.questSystem.getCompletedQuests().length,
      });
    }

    this.state = 'title';
    document.getElementById('pauseOverlay').classList.add('hidden');
    this.ui.hide();

    // Hide equipment panel if visible
    if (this.ui.equipPanelVisible) {
      this.ui.toggleEquipmentPanel(this.equipSystem);
    }

    document.getElementById('titleScreen').classList.remove('hidden');
    this.audioManager.stopMusic();
  }

  /**
   * Update loading screen
   */
  _updateLoading(progress, text) {
    const bar = document.getElementById('loadingBar');
    const textEl = document.getElementById('loadingText');
    if (bar) bar.style.width = `${progress}%`;
    if (textEl) textEl.textContent = text;
  }

  /**
   * Process a dialogue, event, or quest effect
   * @param {object} effect - { type, amount?, questId?, itemId? }
   */
  _processEffect(effect) {
    switch (effect.type) {
      case 'xp':
        this.questSystem.addXP(effect.amount);
        break;
      case 'security':
        this.questSystem.addSecurity(effect.amount);
        break;
      case 'startQuest':
        if (this.questSystem.startQuest(effect.questId)) {
          const quest = this.questSystem
            .getActiveQuests()
            .find((q) => q.id === effect.questId);
          if (quest) {
            this.ui.showNotification(
              i18n.ui('quest.newMission', { name: i18n.t(quest.title) }),
              'info',
              3000
            );
          }
        }
        break;
      case 'completeQuest':
        this.questSystem.completeQuest(effect.questId);
        break;
      case 'addItem':
        this.equipSystem.addItem(effect.itemId);
        break;
      case 'advanceQuest':
        this.questSystem.advanceStep(effect.questId);
        break;
      default:
        console.warn('Unknown effect type:', effect.type);
    }
  }

  /**
   * Main game loop - called every frame via requestAnimationFrame
   */
  _gameLoop() {
    if (!this.isRunning) return;
    requestAnimationFrame(this._gameLoop);

    const delta = Math.min(this.clock.getDelta(), 0.1); // Cap delta to prevent spiral
    const elapsed = this.clock.getElapsedTime();

    // Update input state
    this.input.update();

    // --- State-specific updates ---
    switch (this.state) {
      case 'playing':
        this._updatePlaying(delta, elapsed);
        break;
      case 'paused':
        this._updatePaused(delta);
        break;
      case 'terminal':
        this._updateTerminal(delta);
        break;
    }

    // Always render the scene
    this.sceneManager.render();
  }

  /**
   * Update during active gameplay
   * @param {number} delta
   * @param {number} elapsed
   */
  _updatePlaying(delta, elapsed) {
    // Handle ESC to pause
    if (this.input.isMenuPressed()) {
      this._pause();
      return;
    }

    // Handle TAB to toggle equipment panel
    if (this.input.isKeyJustPressed('Tab')) {
      this.ui.toggleEquipmentPanel(this.equipSystem);
      this.audioManager.playSound('menuOpen');
      return;
    }

    // Handle M to toggle mission menu
    if (this.input.isKeyJustPressed('KeyM')) {
      this._toggleMissionMenu();
      return;
    }

    // Close mission menu on any other key if visible
    if (this.missionMenuVisible) {
      if (this.input.isMenuPressed() || this.input.isKeyJustPressed('KeyM')) {
        this._toggleMissionMenu();
      }
      return;
    }

    // Handle quest complete popup
    if (this.ui.isQuestCompleteVisible()) {
      if (this.input.isConfirmPressed()) {
        this.ui.hideQuestComplete();
      }
      return; // Don't process other input while popup is shown
    }

    // Handle dialogue
    if (this.dialogueSystem.isActive()) {
      this.dialogueSystem.update(delta, this.input);
      // Update camera even during dialogue
      this.sceneManager.updateCamera(this.player.getPosition(), delta);
      this.gameMap.update(elapsed);
      return;
    }

    // Handle event popup
    if (this.eventSystem.isActive()) {
      // Events handle their own input via DOM click events
      this.sceneManager.updateCamera(this.player.getPosition(), delta);
      return;
    }

    // --- Normal gameplay ---

    // Update player movement
    this.player.update(delta, this.input, this.collisionSystem, this.audioManager);

    // Update camera to follow player
    this.sceneManager.updateCamera(this.player.getPosition(), delta);

    // Update NPCs (city or village)
    if (this.currentMap === 'city') {
      this.npcManager.update(delta, elapsed, this.player.getPosition(), this.questSystem);
    } else {
      this.villageNPCManager.update(delta, elapsed, this.player.getPosition(), this.questSystem);
    }

    // Update map animations
    if (this.currentMap === 'city') {
      this.gameMap.update(elapsed);
    } else {
      this.villageMap.update(elapsed);
    }

    // Update pedestrians (city only)
    if (this.currentMap === 'city' && !this.interiorSystem.isInside()) {
      this.pedestrianSystem.update(delta, this.player.getPosition());
    }

    // Update waypoint arrow
    this.waypointSystem.update(elapsed);

    // Check achievements periodically (every ~60 frames)
    if (Math.floor(elapsed * 10) % 6 === 0) {
      this.achievementSystem.check({
        completedQuests: this.questSystem.getCompletedQuests().map(q => q.id),
        level: this.questSystem.level,
        securityLevel: this.questSystem.securityLevel,
      });
    }

    // Track area visits for achievements
    if (this.currentMap === 'city') {
      const areaKey = this.gameMap.getAreaKeyAt(
        this.player.position.x, this.player.position.z
      );
      if (areaKey) this.achievementSystem.visitArea(areaKey);
    }

    // --- Music switching by area ---
    this._updateAreaMusic();

    // --- Gate interaction (city only) ---
    if (this.currentMap === 'city' && !this.interiorSystem.isInside()) {
      this._checkGateInteraction();
    }
    // --- Village gate interaction ---
    if (this.currentMap === 'village') {
      this._checkVillageGateInteraction();
    }

    // --- Interaction logic ---
    if (this.interiorSystem.isInside()) {
      this._updateInteriorInteractions();
    } else {
      this._updateOverworldInteractions();
    }

    // Update event system
    this.eventSystem.setEnabled(
      !this.dialogueSystem.isActive() && !this.interiorSystem.isInside()
    );
    this.eventSystem.update(delta);

    // Update HUD
    this.ui.update(this.questSystem, this.phaseSystem, this.equipSystem);

    // Update minimap
    if (this.settings.get('showMinimap')) {
      this.ui.updateMinimap(
        this.player.getPosition(),
        this.npcManager.getAllNPCs(),
        this.gameMap
      );
    }
  }

  /**
   * Handle interactions while inside a building
   */
  _updateInteriorInteractions() {
    const playerPos = this.player.getPosition();

    // Check for exit point
    if (this.interiorSystem.isNearExit(playerPos)) {
      this.ui.showInteractPrompt(true, `E - ${i18n.ui('menu.back')}`);

      if (this.input.isInteractPressed()) {
        this.interiorSystem.exit(this.player);
        this.sceneManager.setInteriorMode(false);
        this.audioManager.playSound('doorOpen');
        const interior = this.interiorSystem.interiors[this.interiorSystem.getCurrentId()];
        this.ui.showNotification(
          i18n.ui('notification.exited', { name: '' }),
          'info',
          2000
        );
        return;
      }
    }

    // Check for nearby terminal
    const nearbyTerminal = this.interiorSystem.getNearbyTerminal(playerPos);
    if (nearbyTerminal) {
      this.ui.showInteractPrompt(true, `E - ${i18n.ui('hud.useTerminal')}`);

      if (this.input.isInteractPressed()) {
        this._openTerminal(nearbyTerminal.scenarioId);
        return;
      }
    } else if (!this.interiorSystem.isNearExit(playerPos)) {
      // Check NPC interaction inside the building
      const nearestNPC = this.npcManager.getNearestInteractable();
      if (nearestNPC && nearestNPC.inRange) {
        this.ui.showInteractPrompt(
          true,
          `E - ${i18n.ui('hud.talk', { name: nearestNPC.name })}`
        );

        if (this.input.isInteractPressed()) {
          this._startNPCDialogue(nearestNPC);
        }
      } else {
        this.ui.showInteractPrompt(false);
      }
    }
  }

  /**
   * Handle interactions on the overworld
   */
  _updateOverworldInteractions() {
    // Check NPC interaction (use correct NPC manager for current map)
    const activeNPCMgr = this.currentMap === 'city' ? this.npcManager : this.villageNPCManager;
    const nearestNPC = activeNPCMgr.getNearestInteractable();

    // Check for nearby enterable building
    const nearbyBuilding = this._getNearbyEnterableBuilding();

    if (nearestNPC && nearestNPC.inRange) {
      this.ui.showInteractPrompt(
        true,
        `E - ${i18n.ui('hud.talk', { name: nearestNPC.name })}`
      );

      // Start dialogue on E press
      if (this.input.isInteractPressed()) {
        this._startNPCDialogue(nearestNPC);
      }
    } else if (nearbyBuilding) {
      const buildingName = i18n.t(nearbyBuilding.label);
      this.ui.showInteractPrompt(
        true,
        `E - ${i18n.ui('hud.enter', { name: buildingName })}`
      );

      if (this.input.isInteractPressed()) {
        this._enterBuilding(nearbyBuilding);
      }
    } else {
      this.ui.showInteractPrompt(false);
    }
  }

  /**
   * Check if the player is near any enterable building's door position
   * Door position is at the front face center: (x + w/2, z + d) in tile coords
   * @returns {object|null} Building data or null
   */
  _getNearbyEnterableBuilding() {
    const playerPos = this.player.getPosition();
    const TILE = 2; // Matches MAP_CONFIG.tileSize
    const DOOR_RANGE = 3;

    for (const building of BUILDINGS) {
      if (!building.enterable) continue;

      // Door is at front face center of the building
      // Building is at tile coords (b.x, b.z) with size (b.w, b.d)
      // Front face center in tile coords: (x + w/2, z + d)
      // World coords: tile * TILE
      const doorX = (building.x + building.w / 2) * TILE - TILE / 2;
      const doorZ = (building.z + building.d) * TILE - TILE / 2;

      const dx = playerPos.x - doorX;
      const dz = playerPos.z - doorZ;
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist < DOOR_RANGE) {
        return building;
      }
    }

    return null;
  }

  /**
   * Enter a building
   * @param {object} building - BUILDINGS entry with interiorId
   */
  _enterBuilding(building) {
    if (!building.interiorId) return;

    if (this.interiorSystem.enter(building.interiorId, this.player)) {
      this.sceneManager.setInteriorMode(true);
      this.audioManager.playSound('doorOpen');
      this.ui.showNotification(
        i18n.ui('notification.entered', { name: i18n.t(building.label) }),
        'info',
        2000
      );
    }
  }

  /**
   * Open the terminal system with a specific scenario
   * @param {string} scenarioId
   */
  _openTerminal(scenarioId) {
    const scenario = TERMINAL_SCENARIOS[scenarioId];
    if (!scenario) {
      console.warn('Terminal scenario not found:', scenarioId);
      return;
    }

    this.state = 'terminal';
    this.audioManager.playSound('terminal');

    this.terminalSystem.open(
      scenario,
      // On complete callback
      () => {
        // Try to advance quest step if there is a relevant quest
        this._onTerminalComplete(scenarioId);
      },
      // On close callback
      () => {
        this.state = 'playing';
      }
    );
  }

  /**
   * Handle terminal completion - advance any quest that requires this terminal
   * @param {string} scenarioId
   */
  _onTerminalComplete(scenarioId) {
    // Check all active quests for terminal steps matching this scenario
    const activeQuests = this.questSystem.getActiveQuests();
    for (const quest of activeQuests) {
      if (!quest.steps) continue;

      const progress = this.questSystem.questProgress[quest.id];
      if (!progress) continue;

      const currentStep = quest.steps[progress.currentStep];
      if (currentStep && currentStep.type === 'terminal') {
        // Check if the current step's target matches this interior
        // The step target is an interior ID; find the matching terminal scenario
        const interior = INTERIORS[currentStep.target];
        if (interior?.terminalsInside) {
          const hasScenario = interior.terminalsInside.some(
            (t) => t.scenarioId === scenarioId
          );
          if (hasScenario) {
            this.questSystem.advanceStep(quest.id);
            this.ui.showNotification(
              i18n.ui('terminal.taskComplete', {
                task: i18n.t(currentStep.description),
              }),
              'success',
              3000
            );
          }
        }
      }
    }
  }

  /**
   * Update during terminal state
   * Terminal handles its own keyboard input; we just check for ESC
   */
  _updateTerminal(delta) {
    if (this.input.isMenuPressed()) {
      this.terminalSystem.close();
      // state is set back to 'playing' in the onClose callback
    }
  }

  /**
   * Update during paused state
   */
  _updatePaused(delta) {
    if (this.input.isMenuPressed()) {
      this._resume();
    }
  }

  /**
   * Switch music track based on current player area
   */
  _updateAreaMusic() {
    const playerPos = this.player.getPosition();
    const tile = this.gameMap.worldToTile(playerPos.x, playerPos.z);

    let newArea = null;
    for (const [key, area] of Object.entries(AREAS)) {
      if (
        tile.x >= area.x &&
        tile.x < area.x + area.w &&
        tile.z >= area.z &&
        tile.z < area.z + area.h
      ) {
        newArea = area;
        break;
      }
    }

    if (newArea && newArea !== this.currentArea) {
      this.currentArea = newArea;
      if (newArea.musicTrack) {
        this.audioManager.switchTrack(newArea.musicTrack);
      }
      // Show area name in HUD
      const areaEl = document.getElementById('hudArea');
      if (areaEl) {
        areaEl.textContent = i18n.t(newArea.name);
        areaEl.classList.add('visible');
        clearTimeout(this._areaTimeout);
        this._areaTimeout = setTimeout(() => areaEl.classList.remove('visible'), 3000);
      }
    }
  }

  /**
   * Start a dialogue with an NPC
   * @param {object} npc - NPC entity
   */
  _startNPCDialogue(npc) {
    this.audioManager.playSound('interact');

    this.dialogueSystem.startDialogue(
      npc.dialogueId,
      // Effect callback
      (effect) => this._processEffect(effect),
      // End callback
      () => {
        // Re-enable player input after dialogue ends
      }
    );
  }

  // ========== Gate & Map Transitions ==========

  /**
   * Check if player is near the city gate and offer transition
   */
  _checkGateInteraction() {
    const playerPos = this.player.getPosition();
    const TILE = 2;
    const gateX = (GATE.x + GATE.w / 2) * TILE;
    const gateZ = GATE.z * TILE;
    const dx = playerPos.x - gateX;
    const dz = playerPos.z - gateZ;
    const dist = Math.sqrt(dx * dx + dz * dz);

    if (dist < 4) {
      this.ui.showInteractPrompt(true, `E - ${i18n.t(GATE.label)}`);
      if (this.input.isInteractPressed()) {
        this._transitionToMap('village');
      }
    }
  }

  /**
   * Check if player is near the village gate (south) to return to city
   */
  _checkVillageGateInteraction() {
    const playerPos = this.player.getPosition();
    const gateX = 14.5 * 2;
    const gateZ = 28.5 * 2;
    const dx = playerPos.x - gateX;
    const dz = playerPos.z - gateZ;
    const dist = Math.sqrt(dx * dx + dz * dz);

    if (dist < 4) {
      const label = i18n.t({ en: 'Return to City', pt: 'Voltar à Cidade' });
      this.ui.showInteractPrompt(true, `E - ${label}`);
      if (this.input.isInteractPressed()) {
        this._transitionToMap('city');
      }
    }
  }

  /**
   * Transition between city and village maps
   * @param {'city'|'village'} targetMap
   */
  _transitionToMap(targetMap) {
    if (targetMap === this.currentMap) return;

    this.audioManager.playSound('doorOpen');

    if (targetMap === 'village') {
      // Hide city, show village
      this.gameMap.group.visible = false;
      this.villageMap.group.visible = true;
      this.pedestrianSystem.setVisible(false);
      this.npcManager.hideOverworldNPCs();
      this.villageNPCManager.showOverworldNPCs();
      this.currentMap = 'village';
      // Teleport player to village entrance (south gate)
      this.player.setPosition(14.5 * 2, 26 * 2);
      this.audioManager.switchTrack('village');
      this.achievementSystem.markVillageVisited();
      this.ui.showNotification(
        i18n.t({ en: 'Welcome to the Village!', pt: 'Bem-vindo à Vila!' }),
        'info', 3000
      );
    } else {
      // Hide village, show city
      this.villageMap.group.visible = false;
      this.gameMap.group.visible = true;
      this.pedestrianSystem.setVisible(true);
      this.npcManager.showOverworldNPCs();
      this.villageNPCManager.hideOverworldNPCs();
      this.currentMap = 'city';
      // Teleport player to city gate entrance
      const TILE = 2;
      this.player.setPosition((GATE.x + GATE.w / 2) * TILE, (GATE.z + 3) * TILE);
      this.audioManager.switchTrack('main');
      this.ui.showNotification(
        i18n.t({ en: 'Welcome back to the City!', pt: 'Bem-vindo de volta à Cidade!' }),
        'info', 3000
      );
    }
  }

  // ========== Mission Menu ==========

  /**
   * Toggle the mission menu overlay
   */
  _toggleMissionMenu() {
    this.missionMenuVisible = !this.missionMenuVisible;
    const panel = document.getElementById('missionMenu');
    if (!panel) return;

    if (this.missionMenuVisible) {
      this.audioManager.playSound('menuOpen');
      this._renderMissionMenu();
      panel.classList.remove('hidden');
    } else {
      panel.classList.add('hidden');
    }
  }

  /**
   * Render mission menu content
   */
  _renderMissionMenu() {
    const panel = document.getElementById('missionMenuContent');
    if (!panel) return;

    const allQuests = this.questSystem.getAllQuests();
    const completedIds = this.questSystem.getCompletedQuests().map(q => q.id);
    const activeIds = this.questSystem.getActiveQuests().map(q => q.id);

    const renderQuest = (quest) => {
      const isCompleted = completedIds.includes(quest.id);
      const isActive = activeIds.includes(quest.id);
      const status = isCompleted ? 'completed' : isActive ? 'active' : 'locked';
      const statusIcon = isCompleted ? '✓' : isActive ? '►' : '🔒';
      const isSecret = quest.category === 'secret';
      const title = isSecret && !isActive && !isCompleted ? '???' : i18n.t(quest.title);
      const desc = isSecret && !isActive && !isCompleted ? '???' : i18n.t(quest.description);

      return `<div class="mission-entry ${status}">
        <span class="mission-status">${statusIcon}</span>
        <div class="mission-info">
          <div class="mission-title">${title}</div>
          <div class="mission-desc">${desc}</div>
        </div>
      </div>`;
    };

    const mainQuests = allQuests.filter(q => q.category === 'main');
    const sideQuests = allQuests.filter(q => q.category === 'secondary');
    const secretQuests = allQuests.filter(q => q.category === 'secret');

    panel.innerHTML = `
      <h3>${i18n.t({ en: 'Main Missions', pt: 'Missões Principais' })}</h3>
      <div class="mission-list">${mainQuests.map(renderQuest).join('')}</div>
      <h3>${i18n.t({ en: 'Side Missions', pt: 'Missões Secundárias' })}</h3>
      <div class="mission-list">${sideQuests.map(renderQuest).join('')}</div>
      <h3>${i18n.t({ en: 'Secret', pt: 'Secreto' })} ???</h3>
      <div class="mission-list">${secretQuests.map(renderQuest).join('')}</div>
    `;
  }

  // ========== Achievement Popup ==========

  /**
   * Show Xbox-style achievement unlock popup
   * @param {object} ach - Achievement data
   */
  _showAchievementPopup(ach) {
    let popup = document.getElementById('achievementPopup');
    if (!popup) {
      popup = document.createElement('div');
      popup.id = 'achievementPopup';
      popup.className = 'achievement-popup hidden';
      document.body.appendChild(popup);
    }

    popup.innerHTML = `
      <div class="achievement-icon">${ach.icon}</div>
      <div class="achievement-text">
        <div class="achievement-label">${i18n.t({ en: 'Achievement Unlocked!', pt: 'Conquista Desbloqueada!' })}</div>
        <div class="achievement-name">${i18n.t(ach.name)}</div>
      </div>
    `;
    popup.classList.remove('hidden');

    clearTimeout(this.achievementPopupTimer);
    this.achievementPopupTimer = setTimeout(() => {
      popup.classList.add('hidden');
    }, 4000);
  }

  // ========== Save/Load Extensions ==========

  /**
   * Extended save to include new systems
   */
  _saveGame() {
    const state = {
      questState: this.questSystem.getState(),
      phaseState: this.phaseSystem.getState(),
      eventState: this.eventSystem.getState(),
      equipmentState: this.equipSystem.getState(),
      interiorState: this.interiorSystem.getState(),
      achievementState: this.achievementSystem.getState(),
      playerPos: {
        x: this.player.position.x,
        z: this.player.position.z,
      },
      playerName: this.playerName,
      characterClass: this.characterClass?.id || null,
      currentMap: this.currentMap,
      settings: { ...this.settings.values },
    };

    if (this.saveSystem.save(state)) {
      this.ui.showNotification(i18n.ui('notification.saved'), 'success');
    } else {
      this.ui.showNotification(i18n.ui('notification.saveFail'), 'danger');
    }
  }
}

// ============================================
// Bootstrap - Start the game when DOM is ready
// ============================================
window.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  game.init().catch((err) => {
    console.error('Failed to initialize game:', err);
    const loadingText = document.getElementById('loadingText');
    if (loadingText) loadingText.textContent = 'Error loading game!';
  });

  // Expose game instance for debugging
  window.__game = game;
});
