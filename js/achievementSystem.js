import { i18n } from './i18n.js';

export const ACHIEVEMENTS = [
  // Quest-based
  { id: 'first_steps', name: { en: 'First Steps', pt: 'Primeiros Passos' }, desc: { en: 'Complete the orientation quest', pt: 'Complete a missão de orientação' }, icon: '🏆', type: 'quest', target: 'quest_orientation' },
  { id: 'password_master', name: { en: 'Password Master', pt: 'Mestre de Senhas' }, desc: { en: 'Complete password training', pt: 'Complete o treinamento de senhas' }, icon: '🔐', type: 'quest', target: 'quest_password' },
  { id: 'eagle_eye', name: { en: 'Eagle Eye', pt: 'Olho de Águia' }, desc: { en: 'Complete phishing training', pt: 'Complete o treinamento de phishing' }, icon: '🦅', type: 'quest', target: 'quest_phishing' },
  { id: 'incident_handler', name: { en: 'Incident Handler', pt: 'Gestor de Incidentes' }, desc: { en: 'Complete incident response mission', pt: 'Complete a missão de resposta a incidentes' }, icon: '🚨', type: 'quest', target: 'quest_incident' },
  { id: 'malware_hunter', name: { en: 'Malware Hunter', pt: 'Caçador de Malware' }, desc: { en: 'Find and remove malware', pt: 'Encontre e remova malware' }, icon: '🔍', type: 'quest', target: 'quest_malware' },

  // Level-based
  { id: 'level_3', name: { en: 'Rising Star', pt: 'Estrela em Ascensão' }, desc: { en: 'Reach level 3', pt: 'Alcance o nível 3' }, icon: '⭐', type: 'level', target: 3 },
  { id: 'level_5', name: { en: 'Cyber Guardian', pt: 'Guardião Cibernético' }, desc: { en: 'Reach level 5', pt: 'Alcance o nível 5' }, icon: '🛡', type: 'level', target: 5 },
  { id: 'level_8', name: { en: 'Elite Agent', pt: 'Agente Elite' }, desc: { en: 'Reach level 8', pt: 'Alcance o nível 8' }, icon: '💎', type: 'level', target: 8 },
  { id: 'level_10', name: { en: 'CISO', pt: 'CISO' }, desc: { en: 'Reach maximum level', pt: 'Alcance o nível máximo' }, icon: '👑', type: 'level', target: 10 },

  // Security-based
  { id: 'security_50', name: { en: 'Secure Foundation', pt: 'Base Segura' }, desc: { en: 'Reach 50% security level', pt: 'Alcance 50% de segurança' }, icon: '🔒', type: 'security', target: 50 },
  { id: 'security_100', name: { en: 'Fort Knox', pt: 'Fort Knox' }, desc: { en: 'Reach 100% security level', pt: 'Alcance 100% de segurança' }, icon: '🏰', type: 'security', target: 100 },

  // Exploration
  { id: 'village_visitor', name: { en: 'Explorer', pt: 'Explorador' }, desc: { en: 'Visit the village', pt: 'Visite a vila' }, icon: '🗺', type: 'custom', target: 'visitedVillage' },
  { id: 'all_areas', name: { en: 'Cartographer', pt: 'Cartógrafo' }, desc: { en: 'Visit all city areas', pt: 'Visite todas as áreas da cidade' }, icon: '🧭', type: 'custom', target: 'allAreas' },

  // Completionist
  { id: 'all_main', name: { en: 'Main Story Complete', pt: 'História Principal Completa' }, desc: { en: 'Complete all main quests', pt: 'Complete todas as missões principais' }, icon: '📜', type: 'custom', target: 'allMainQuests' },
  { id: 'completionist', name: { en: 'Completionist', pt: 'Completista' }, desc: { en: 'Complete all quests', pt: 'Complete todas as missões' }, icon: '🎖', type: 'custom', target: 'allQuests' },
  { id: 'trophy_master', name: { en: 'Trophy Master', pt: 'Mestre de Troféus' }, desc: { en: 'Unlock all other achievements', pt: 'Desbloqueie todos os outros troféus' }, icon: '🏅', type: 'custom', target: 'allTrophies' },
];

export class AchievementSystem {
  constructor() {
    this.unlocked = new Set();
    this.onUnlock = null;
    this.visitedAreas = new Set();
    this.visitedVillage = false;
  }

  /**
   * Check all achievements against current game state
   * @param {object} state - { completedQuests: string[], level: number, securityLevel: number }
   */
  check(state) {
    for (const ach of ACHIEVEMENTS) {
      if (this.unlocked.has(ach.id)) continue;

      let unlocked = false;

      switch (ach.type) {
        case 'quest':
          unlocked = state.completedQuests?.includes(ach.target);
          break;
        case 'level':
          unlocked = state.level >= ach.target;
          break;
        case 'security':
          unlocked = state.securityLevel >= ach.target;
          break;
        case 'custom':
          if (ach.target === 'visitedVillage') unlocked = this.visitedVillage;
          else if (ach.target === 'allAreas') unlocked = this.visitedAreas.size >= 12;
          else if (ach.target === 'allMainQuests') {
            const mainIds = ['quest_orientation', 'quest_incident', 'quest_server_breach', 'quest_scam', 'quest_malware'];
            unlocked = mainIds.every(id => state.completedQuests?.includes(id));
          }
          else if (ach.target === 'allQuests') unlocked = (state.completedQuests?.length || 0) >= 12;
          else if (ach.target === 'allTrophies') unlocked = this.unlocked.size >= ACHIEVEMENTS.length - 1;
          break;
      }

      if (unlocked) {
        this.unlocked.add(ach.id);
        if (this.onUnlock) this.onUnlock(ach);
      }
    }
  }

  /** Record area visit for exploration achievement */
  visitArea(areaKey) {
    if (areaKey) this.visitedAreas.add(areaKey);
  }

  /** Record village visit */
  markVillageVisited() {
    this.visitedVillage = true;
  }

  /** Get all achievements with unlock status */
  getAll() {
    return ACHIEVEMENTS.map(a => ({
      ...a,
      unlocked: this.unlocked.has(a.id),
    }));
  }

  /** Get unlock count */
  getUnlockedCount() {
    return this.unlocked.size;
  }

  /** Get total count */
  getTotalCount() {
    return ACHIEVEMENTS.length;
  }

  getState() {
    return {
      unlocked: [...this.unlocked],
      visitedAreas: [...this.visitedAreas],
      visitedVillage: this.visitedVillage,
    };
  }

  loadState(state) {
    if (state?.unlocked) this.unlocked = new Set(state.unlocked);
    if (state?.visitedAreas) this.visitedAreas = new Set(state.visitedAreas);
    if (state?.visitedVillage) this.visitedVillage = state.visitedVillage;
  }
}
