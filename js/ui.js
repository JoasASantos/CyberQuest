// ============================================
// CyberQuest - UI Manager (Enhanced)
// HUD, minimap, equipment panel, notifications
// ============================================

import { i18n } from './i18n.js';
import { MAP_CONFIG, AREAS } from './data/gameData.js';

export class UIManager {
  constructor() {
    this.hud = null;
    this.levelEl = null;
    this.xpBarEl = null;
    this.xpTextEl = null;
    this.secBarEl = null;
    this.secTextEl = null;
    this.phaseEl = null;
    this.questMainEl = null;
    this.questSideEl = null;
    this.interactEl = null;
    this.minimapCanvas = null;
    this.minimapCtx = null;
    this.notifArea = null;
    this.questCompleteEl = null;
    this.questCompleteVisible = false;
    this.equipPanelVisible = false;
  }

  init() {
    this.hud = document.getElementById('hud');
    this.levelEl = document.getElementById('hudLevel');
    this.xpBarEl = document.getElementById('hudXpBar');
    this.xpTextEl = document.getElementById('hudXpText');
    this.secBarEl = document.getElementById('hudSecBar');
    this.secTextEl = document.getElementById('hudSecText');
    this.phaseEl = document.getElementById('hudPhase');
    this.questMainEl = document.getElementById('hudQuestMain');
    this.questSideEl = document.getElementById('hudQuestSide');
    this.interactEl = document.getElementById('hudInteract');
    this.notifArea = document.getElementById('notificationArea');
    this.questCompleteEl = document.getElementById('questComplete');
    this.minimapCanvas = document.getElementById('minimapCanvas');
    if (this.minimapCanvas) this.minimapCtx = this.minimapCanvas.getContext('2d');
  }

  show() { this.hud?.classList.remove('hidden'); }
  hide() { this.hud?.classList.add('hidden'); }

  update(questSystem, phaseSystem, equipSystem) {
    if (!this.levelEl) return;
    this.levelEl.textContent = questSystem.level;

    const xpProg = questSystem.getXPProgress();
    this.xpBarEl.style.width = `${xpProg * 100}%`;
    this.xpTextEl.textContent = `${questSystem.xp}/${questSystem.getXPForNextLevel()}`;

    const secPct = (questSystem.securityLevel / questSystem.maxSecurity) * 100;
    this.secBarEl.style.width = `${secPct}%`;
    this.secTextEl.textContent = `${questSystem.securityLevel}/${questSystem.maxSecurity}`;

    if (questSystem.securityLevel >= 70) this.secBarEl.style.background = 'linear-gradient(90deg, #22aa44, #00ff88)';
    else if (questSystem.securityLevel >= 40) this.secBarEl.style.background = 'linear-gradient(90deg, #aaaa22, #ffaa00)';
    else this.secBarEl.style.background = 'linear-gradient(90deg, #aa2222, #ff4444)';

    if (phaseSystem) this.phaseEl.textContent = phaseSystem.getCurrentPhaseName();

    // Quest text
    if (this.questMainEl) this.questMainEl.textContent = questSystem.getActiveMainQuestText();
    if (this.questSideEl) {
      const side = questSystem.getActiveSideQuestText();
      this.questSideEl.textContent = side;
      this.questSideEl.parentElement.style.display = side ? 'block' : 'none';
    }

    // Stats display
    if (equipSystem) {
      const stats = equipSystem.getTotalStats();
      const statsEl = document.getElementById('hudStats');
      if (statsEl) {
        statsEl.innerHTML = Object.entries(stats)
          .map(([k, v]) => `<span class="stat-item">${i18n.ui('hud.' + k)}: ${v}</span>`)
          .join(' ');
      }
    }
  }

  showInteractPrompt(visible, text = '') {
    if (!this.interactEl) return;
    if (visible) {
      this.interactEl.classList.remove('hidden');
      this.interactEl.innerHTML = `<span class="key-prompt">E</span> ${text}`;
    } else {
      this.interactEl.classList.add('hidden');
    }
  }

  showNotification(message, type = 'info', duration = 3000) {
    if (!this.notifArea) return;
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.textContent = message;
    this.notifArea.appendChild(notif);
    setTimeout(() => { if (notif.parentNode) notif.parentNode.removeChild(notif); }, duration);
  }

  showQuestComplete(quest) {
    this.questCompleteVisible = true;
    this.questCompleteEl?.classList.remove('hidden');
    const nameEl = document.getElementById('questCompleteName');
    const rewardEl = document.getElementById('questCompleteRewards');
    if (nameEl) nameEl.textContent = i18n.t(quest.title);
    if (rewardEl) {
      let rewards = `+${quest.xpReward} XP | +${quest.securityReward} ${i18n.ui('hud.security')}`;
      if (quest.equipmentReward) rewards += ` | 🎁 ${i18n.ui('equipment.obtained', { item: quest.equipmentReward })}`;
      rewardEl.textContent = rewards;
    }
  }

  hideQuestComplete() {
    this.questCompleteVisible = false;
    this.questCompleteEl?.classList.add('hidden');
  }

  isQuestCompleteVisible() { return this.questCompleteVisible; }

  /** Toggle equipment/inventory panel */
  toggleEquipmentPanel(equipSystem) {
    this.equipPanelVisible = !this.equipPanelVisible;
    const panel = document.getElementById('equipmentPanel');
    if (!panel) return;
    panel.classList.toggle('hidden', !this.equipPanelVisible);
    if (this.equipPanelVisible) this.renderEquipmentPanel(equipSystem);
  }

  renderEquipmentPanel(equipSystem) {
    const panel = document.getElementById('equipmentPanel');
    if (!panel || !equipSystem) return;

    // Equipped slots
    const slotsHTML = ['tool', 'defense', 'access', 'badge'].map(slot => {
      const item = equipSystem.getEquipped(slot);
      const label = i18n.ui('equipment.slot.' + slot);
      if (item) {
        return `<div class="equip-slot filled" data-slot="${slot}">
          <div class="slot-label">${label}</div>
          <div class="slot-item">${item.icon || '🔧'} ${i18n.t(item.name)}</div>
          <div class="slot-stats">${Object.entries(item.stats || {}).map(([k, v]) => `${k}:+${v}`).join(' ')}</div>
        </div>`;
      }
      return `<div class="equip-slot empty" data-slot="${slot}">
        <div class="slot-label">${label}</div>
        <div class="slot-item">${i18n.ui('equipment.empty')}</div>
      </div>`;
    }).join('');

    // Inventory
    const items = equipSystem.getInventoryItems();
    const invHTML = items.map(item => {
      const equipped = equipSystem.isEquipped(item.id);
      const rarityClass = item.rarity || 'common';
      return `<div class="inv-item ${rarityClass} ${equipped ? 'equipped' : ''}" data-id="${item.id}">
        <span class="inv-icon">${item.icon || '🔧'}</span>
        <span class="inv-name">${i18n.t(item.name)}</span>
        <span class="inv-rarity">${item.rarity}</span>
      </div>`;
    }).join('') || '<div class="inv-empty">No items</div>';

    panel.innerHTML = `
      <div class="equip-title">${i18n.ui('equipment.title')}</div>
      <div class="equip-slots">${slotsHTML}</div>
      <div class="equip-divider"></div>
      <div class="inv-title">${i18n.ui('hud.inventory')}</div>
      <div class="inv-list">${invHTML}</div>
    `;

    // Bind click events for equip/unequip
    panel.querySelectorAll('.inv-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.id;
        if (equipSystem.isEquipped(id)) {
          const item = equipSystem.getItem(id);
          if (item) equipSystem.unequip(item.slot);
        } else {
          equipSystem.equip(id);
        }
        this.renderEquipmentPanel(equipSystem);
      });
    });
  }

  updateMinimap(playerPos, npcs, gameMap) {
    if (!this.minimapCtx) return;
    const ctx = this.minimapCtx;
    const w = this.minimapCanvas.width;
    const h = this.minimapCanvas.height;
    const mapSize = MAP_CONFIG.width * MAP_CONFIG.tileSize;
    const scale = w / mapSize;

    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, w, h);

    // Areas
    for (const [, area] of Object.entries(AREAS)) {
      ctx.fillStyle = '#' + (area.color || 0x333333).toString(16).padStart(6, '0') + '40';
      ctx.fillRect(area.x * MAP_CONFIG.tileSize * scale, area.z * MAP_CONFIG.tileSize * scale,
        area.w * MAP_CONFIG.tileSize * scale, area.h * MAP_CONFIG.tileSize * scale);
    }

    // Buildings from tile data
    if (gameMap?.tiles) {
      ctx.fillStyle = '#556688';
      for (let z = 0; z < MAP_CONFIG.height; z++) {
        for (let x = 0; x < MAP_CONFIG.width; x++) {
          if (gameMap.tiles[z]?.[x] === MAP_CONFIG.TILES.BUILDING_FLOOR) {
            ctx.fillRect(x * MAP_CONFIG.tileSize * scale, z * MAP_CONFIG.tileSize * scale,
              MAP_CONFIG.tileSize * scale, MAP_CONFIG.tileSize * scale);
          }
        }
      }
    }

    // NPCs
    if (npcs) {
      for (const npc of npcs) {
        ctx.fillStyle = npc.questCompleted ? '#666' : '#ffcc00';
        ctx.beginPath();
        ctx.arc(npc.position.x * scale, npc.position.z * scale, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Player
    if (playerPos) {
      ctx.fillStyle = '#00ff88';
      ctx.beginPath();
      ctx.arc(playerPos.x * scale, playerPos.z * scale, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#00ff8844';
    ctx.strokeRect(0, 0, w, h);
  }
}
