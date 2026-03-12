// ============================================
// CyberQuest - NPC Module (Enhanced)
// Supports interior NPCs, shop keepers, more types
// ============================================

import * as THREE from 'three';
import { i18n } from './i18n.js';

const INTERACTION_RANGE = 3.5;
const TILE = 2;
const BOB_SPEED = 2;
const BOB_HEIGHT = 0.3;

export class NPCManager {
  constructor() {
    this.npcs = [];
    this.nearestNPC = null;
    this.scene = null;
    this.collisionSystem = null;
  }

  init(scene, npcDataArray, collisionSystem) {
    this.scene = scene;
    this.collisionSystem = collisionSystem || null;
    for (const data of npcDataArray) {
      const npc = this._createNPC(data);
      scene.add(npc.mesh);
      this.npcs.push(npc);
      // Register NPC collision
      if (this.collisionSystem) {
        this.collisionSystem.addCollider(npc.position.x, npc.position.z, 0.8, 0.8, data.id, 'npc', data.id);
      }
    }
  }

  /** Hide all overworld NPCs (when entering interiors) */
  hideOverworldNPCs() {
    for (const npc of this.npcs) {
      if (!npc.interiorId) npc.mesh.visible = false;
    }
  }

  /** Show all overworld NPCs (when exiting interiors) */
  showOverworldNPCs() {
    for (const npc of this.npcs) {
      if (!npc.interiorId) npc.mesh.visible = true;
    }
  }

  _createNPC(data) {
    const mesh = new THREE.Group();
    const wx = data.position.x * TILE;
    const wz = data.position.z * TILE;

    const bodyMat = new THREE.MeshStandardMaterial({ color: data.color, roughness: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 0.3), bodyMat);
    body.position.y = 1.0; body.castShadow = true;
    mesh.add(body);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.4, 0.35),
      new THREE.MeshStandardMaterial({ color: 0xffcc99, roughness: 0.7 })
    );
    head.position.y = 1.55; head.castShadow = true;
    mesh.add(head);

    // Eyes
    [-0.08, 0.08].forEach(ox => {
      const eyeWhite = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.04),
        new THREE.MeshStandardMaterial({ color: 0xffffff }));
      eyeWhite.position.set(ox, 1.58, 0.17);
      mesh.add(eyeWhite);
      const eyePupil = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.02),
        new THREE.MeshStandardMaterial({ color: 0x222222 }));
      eyePupil.position.set(ox, 1.58, 0.19);
      mesh.add(eyePupil);
    });

    if (data.hasHat) {
      const accentMat = new THREE.MeshStandardMaterial({ color: data.accentColor });
      const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.2, 8), accentMat);
      hat.position.y = 1.85; mesh.add(hat);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.04, 8), accentMat);
      brim.position.y = 1.77; mesh.add(brim);
    }

    if (data.hasGlasses) {
      const gm = new THREE.MeshStandardMaterial({ color: 0xaaccff, transparent: true, opacity: 0.6 });
      [-0.1, 0.1].forEach(ox => {
        const lens = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.02), gm);
        lens.position.set(ox, 1.58, 0.18);
        mesh.add(lens);
      });
    }

    if (data.isSuspicious) {
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.4),
        new THREE.MeshStandardMaterial({ color: 0x221133 }));
      hood.position.y = 1.75; mesh.add(hood);
    }

    if (data.isShopkeeper) {
      // Apron
      const apron = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.02),
        new THREE.MeshStandardMaterial({ color: 0xdddddd }));
      apron.position.set(0, 0.85, 0.16); mesh.add(apron);
    }

    // Arms
    const armMat = new THREE.MeshStandardMaterial({ color: data.color, roughness: 0.7 });
    [-0.37, 0.37].forEach(ox => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.18), armMat);
      arm.position.set(ox, 1.0, 0); arm.castShadow = true;
      mesh.add(arm);
    });

    // Legs
    [-0.12, 0.12].forEach(ox => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.5, 0.18),
        new THREE.MeshStandardMaterial({ color: 0x334455 }));
      leg.position.set(ox, 0.45, 0); leg.castShadow = true;
      mesh.add(leg);
    });

    // Indicator
    const indicator = new THREE.Group();
    const accentColor = data.accentColor || 0xffcc00;
    const questIndicator = this._createExcl(accentColor);
    questIndicator.visible = !!data.questId;
    indicator.add(questIndicator);

    const chatIndicator = this._createChat();
    chatIndicator.visible = false;
    indicator.add(chatIndicator);

    const shopIndicator = this._createShopIcon();
    shopIndicator.visible = !!data.isShopkeeper;
    indicator.add(shopIndicator);

    indicator.position.y = 2.3;
    mesh.add(indicator);

    // Shadow
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.35, 12),
      new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.25 }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02;
    mesh.add(shadow);

    mesh.position.set(wx, 0, wz);

    // Resolve bilingual name if needed
    const resolvedName = typeof data.name === 'object' ? (data.name.en || '') : data.name;

    return {
      id: data.id, name: resolvedName, role: data.role,
      dialogueId: data.dialogueId, questId: data.questId,
      isShopkeeper: data.isShopkeeper || false,
      interiorId: data.interiorId || null,
      mesh, indicator, questIndicator, chatIndicator, shopIndicator,
      position: new THREE.Vector3(wx, 0, wz),
      head, questCompleted: false, inRange: false,
    };
  }

  _createExcl(color) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.5 });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.35, 0.12), mat);
    bar.position.set(0, 0.2, 0);
    g.add(bar);
    const dot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), mat);
    dot.position.set(0, -0.1, 0);
    g.add(dot);
    return g;
  }

  _createChat() {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x888888, emissiveIntensity: 0.3 });
    [-0.12, 0, 0.12].forEach(ox => {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), mat);
      sphere.position.set(ox, 0, 0);
      g.add(sphere);
    });
    return g;
  }

  _createShopIcon() {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xffaa00, emissive: 0xffaa00, emissiveIntensity: 0.6 });
    // Simple "$" made from boxes
    const positions = [
      [0.2, 0.06, 0.06, 0, 0.15, 0],
      [0.06, 0.12, 0.06, -0.07, 0.12, 0],
      [0.2, 0.06, 0.06, 0, 0, 0],
      [0.06, 0.12, 0.06, 0.07, -0.03, 0],
      [0.2, 0.06, 0.06, 0, -0.15, 0],
    ];
    positions.forEach(([w, h, d, px, py, pz]) => {
      const part = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      part.position.set(px, py, pz);
      g.add(part);
    });
    // Vertical bar
    const vbar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.04), mat);
    g.add(vbar);
    return g;
  }

  update(delta, elapsed, playerPos, questSystem) {
    this.nearestNPC = null;
    let nearestDist = INTERACTION_RANGE;

    for (const npc of this.npcs) {
      // Skip NPCs that are in interiors if player is on overworld (and vice versa)
      const dist = npc.position.distanceTo(playerPos);
      npc.inRange = dist < INTERACTION_RANGE;

      if (dist < nearestDist) {
        nearestDist = dist;
        this.nearestNPC = npc;
      }

      npc.chatIndicator.visible = npc.inRange && !npc.isShopkeeper;

      if (npc.questId && questSystem) {
        const qs = questSystem.getQuestState(npc.questId);
        npc.questIndicator.visible = qs === 'available';
        npc.questCompleted = qs === 'completed';
      }

      npc.indicator.position.y = 2.3 + Math.sin(elapsed * BOB_SPEED + npc.position.x) * BOB_HEIGHT;
      npc.indicator.rotation.y = elapsed * 1.5;

      if (npc.inRange) {
        const angle = Math.atan2(playerPos.x - npc.position.x, playerPos.z - npc.position.z);
        let diff = angle - npc.mesh.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        npc.mesh.rotation.y += diff * 0.1;
      }

      npc.head.rotation.y = Math.sin(elapsed * 0.8 + npc.position.z) * 0.1;
    }
  }

  getNearestInteractable() { return this.nearestNPC; }
  getNPCById(id) { return this.npcs.find(n => n.id === id) || null; }
  getAllNPCs() { return this.npcs; }
}
