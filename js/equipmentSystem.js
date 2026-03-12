// ============================================
// CyberQuest - Equipment System
// Items that give the player abilities and stat boosts
// ============================================

import { i18n } from './i18n.js';

/**
 * EquipmentSystem - Manages player inventory and equipped items
 * Equipment provides stat boosts and unlocks abilities for quests
 */
export class EquipmentSystem {
  constructor() {
    // Player's inventory (item IDs they own)
    this.inventory = [];
    // Equipped items by slot: { tool, defense, access, badge }
    this.equipped = { tool: null, defense: null, access: null, badge: null };
    // Base stats from character class
    this.baseStats = { defense: 0, detection: 0, attack: 0, crypto: 0, stealth: 0 };
    // All available equipment definitions
    this.itemDefs = {};
    // Callbacks
    this.onEquipChange = null;
    this.audio = null;
  }

  init(audio, itemDefinitions) {
    this.audio = audio;
    this.itemDefs = {};
    for (const item of itemDefinitions) {
      this.itemDefs[item.id] = item;
    }
  }

  /** Set base stats from character class selection */
  setBaseStats(stats) {
    this.baseStats = { ...stats };
  }

  /** Add an item to inventory */
  addItem(itemId) {
    if (!this.itemDefs[itemId]) return false;
    if (this.inventory.includes(itemId)) return false;
    this.inventory.push(itemId);
    if (this.audio) this.audio.playSound('xpGain');
    return true;
  }

  /** Remove an item from inventory */
  removeItem(itemId) {
    const idx = this.inventory.indexOf(itemId);
    if (idx === -1) return false;
    this.inventory.splice(idx, 1);
    // Unequip if it was equipped
    for (const slot of Object.keys(this.equipped)) {
      if (this.equipped[slot] === itemId) this.equipped[slot] = null;
    }
    return true;
  }

  /** Equip an item to its slot */
  equip(itemId) {
    const item = this.itemDefs[itemId];
    if (!item) return false;
    if (!this.inventory.includes(itemId)) return false;
    this.equipped[item.slot] = itemId;
    if (this.onEquipChange) this.onEquipChange();
    if (this.audio) this.audio.playSound('choiceSelect');
    return true;
  }

  /** Unequip an item from its slot */
  unequip(slot) {
    this.equipped[slot] = null;
    if (this.onEquipChange) this.onEquipChange();
    return true;
  }

  /** Get total stats (base + all equipped items) */
  getTotalStats() {
    const stats = { ...this.baseStats };
    for (const slot of Object.keys(this.equipped)) {
      const itemId = this.equipped[slot];
      if (itemId) {
        const item = this.itemDefs[itemId];
        if (item?.stats) {
          for (const [stat, val] of Object.entries(item.stats)) {
            stats[stat] = (stats[stat] || 0) + val;
          }
        }
      }
    }
    return stats;
  }

  /** Check if player has a specific stat threshold (for quest gates) */
  hasStat(stat, minValue) {
    const stats = this.getTotalStats();
    return (stats[stat] || 0) >= minValue;
  }

  /** Check if player has an item */
  hasItem(itemId) {
    return this.inventory.includes(itemId);
  }

  /** Check if an item is equipped */
  isEquipped(itemId) {
    return Object.values(this.equipped).includes(itemId);
  }

  /** Get item definition by ID */
  getItem(itemId) {
    return this.itemDefs[itemId] || null;
  }

  /** Get all items in inventory with their definitions */
  getInventoryItems() {
    return this.inventory.map(id => ({ id, ...this.itemDefs[id] })).filter(Boolean);
  }

  /** Get equipped item for a slot */
  getEquipped(slot) {
    const id = this.equipped[slot];
    return id ? { id, ...this.itemDefs[id] } : null;
  }

  /** Get state for saving */
  getState() {
    return {
      inventory: [...this.inventory],
      equipped: { ...this.equipped },
      baseStats: { ...this.baseStats },
    };
  }

  /** Load state from save data */
  loadState(state) {
    if (state.inventory) this.inventory = [...state.inventory];
    if (state.equipped) this.equipped = { ...state.equipped };
    if (state.baseStats) this.baseStats = { ...state.baseStats };
  }
}
