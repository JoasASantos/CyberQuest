// ============================================
// CyberQuest - Player Module (Enhanced)
// Multiple character models, gender, customization, equipment visuals, animations
// ============================================

import * as THREE from 'three';

const PLAYER_SPEED = 8;
const PLAYER_RADIUS = 0.4;
const BOB_SPEED = 8;
const BOB_AMOUNT = 0.1;
const STEP_INTERVAL = 0.3;

const SKIN_PRESETS = [0xffcc99, 0xf5c5a3, 0xd4a373, 0xa67c52, 0x8b5e3c];
const HAIR_COLOR_PRESETS = [0x443322, 0x222222, 0x887744, 0xcc8833, 0xaa3322, 0xeeeecc];

/**
 * Player - Character entity with selectable model, gender, customization, and equipment effects
 */
export class Player {
  constructor() {
    this.mesh = null;
    this.position = new THREE.Vector3();
    this.rotation = 0;
    this.targetRotation = 0;
    this.isMoving = false;
    this.moveTimer = 0;
    this.stepTimer = 0;
    this.radius = PLAYER_RADIUS;
    this.characterClass = null;
    this.playerName = 'Agent';
    this.customization = {};

    // Body parts for animation
    this.head = null;
    this.body = null;
    this.leftLeg = null;
    this.rightLeg = null;
    this.leftArm = null;
    this.rightArm = null;
    this.toolAttach = null;
    this.shieldAttach = null;
  }

  /**
   * Initialize player with a character class and customization
   * @param {THREE.Scene} scene
   * @param {object} charClass - CHARACTER_CLASSES entry
   * @param {string} name - Player name
   * @param {number} startX
   * @param {number} startZ
   * @param {object} [customization] - { gender:'male'|'female', skinColor:hex, hairColor:hex, hairStyle:0-3 }
   */
  init(scene, charClass, name = 'Agent', startX = 25 * 2, startZ = 28 * 2, customization = {}) {
    this.characterClass = charClass;
    this.playerName = name;
    this.customization = {
      gender: customization.gender || 'male',
      skinColor: customization.skinColor ?? SKIN_PRESETS[0],
      hairColor: customization.hairColor ?? HAIR_COLOR_PRESETS[0],
      hairStyle: customization.hairStyle ?? 0,
    };

    if (this.mesh) scene.remove(this.mesh);

    this.mesh = new THREE.Group();
    const mainColor = charClass?.color || 0x2266cc;
    const accentColor = charClass?.accent || 0x00aaff;
    const isFemale = this.customization.gender === 'female';

    const skinMat = new THREE.MeshStandardMaterial({ color: this.customization.skinColor, roughness: 0.7 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: mainColor, roughness: 0.7 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x334455, roughness: 0.8 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.2, roughness: 0.5 });

    // Body - slightly different proportions for female
    const bodyW = isFemale ? 0.5 : 0.6;
    const bodyH = isFemale ? 0.65 : 0.7;
    this.body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, 0.35), shirtMat);
    this.body.position.y = 1.05;
    this.body.castShadow = true;
    this.mesh.add(this.body);

    // Accent stripe on body
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.02, 0.08, 0.36), accentMat);
    stripe.position.y = 1.2;
    this.mesh.add(stripe);

    // Head
    this.head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.4), skinMat);
    this.head.position.y = 1.65;
    this.head.castShadow = true;
    this.mesh.add(this.head);

    // Hair
    this._createHair(this.customization.hairStyle, this.customization.hairColor);

    // Eyes
    const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const eyePupil = new THREE.MeshStandardMaterial({ color: 0x222222 });
    [-0.1, 0.1].forEach(ox => {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.05), eyeWhite);
      eye.position.set(ox, 1.68, 0.2);
      this.mesh.add(eye);
      const pupil = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.02), eyePupil);
      pupil.position.set(ox, 1.68, 0.23);
      this.mesh.add(pupil);
    });

    // Class-specific accessories
    if (charClass?.id === 'network_guardian') {
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.25, 0.04), accentMat);
      shield.position.set(0, 1.1, 0.18);
      this.mesh.add(shield);
    } else if (charClass?.id === 'data_analyst') {
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xaaccff, transparent: true, opacity: 0.6 });
      [-0.1, 0.1].forEach(ox => {
        const lens = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.02), glassMat);
        lens.position.set(ox, 1.68, 0.21);
        this.mesh.add(lens);
      });
    } else if (charClass?.id === 'ethical_hacker') {
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.44), shirtMat);
      hood.position.y = 1.85;
      this.mesh.add(hood);
    }

    // Arms
    const armW = isFemale ? 0.18 : 0.2;
    const armOff = isFemale ? 0.34 : 0.4;
    this.leftArm = new THREE.Mesh(new THREE.BoxGeometry(armW, 0.6, armW), shirtMat);
    this.leftArm.position.set(-armOff, 1.05, 0);
    this.leftArm.castShadow = true;
    this.mesh.add(this.leftArm);

    this.rightArm = new THREE.Mesh(new THREE.BoxGeometry(armW, 0.6, armW), shirtMat);
    this.rightArm.position.set(armOff, 1.05, 0);
    this.rightArm.castShadow = true;
    this.mesh.add(this.rightArm);

    // Tool attachment (right hand)
    this.toolAttach = new THREE.Group();
    this.toolAttach.position.set(armOff, 0.7, 0.15);
    this.mesh.add(this.toolAttach);

    // Legs / Skirt
    if (isFemale && this.customization.hairStyle >= 2) {
      // Optional skirt variant for female with longer hair styles
      const skirt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.35, 0.4, 8),
        shirtMat
      );
      skirt.position.y = 0.65;
      this.mesh.add(skirt);
      // Shorter legs under skirt
      this.leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.35, 0.18), pantsMat);
      this.leftLeg.position.set(-0.12, 0.3, 0);
      this.leftLeg.castShadow = true;
      this.mesh.add(this.leftLeg);
      this.rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.35, 0.18), pantsMat);
      this.rightLeg.position.set(0.12, 0.3, 0);
      this.rightLeg.castShadow = true;
      this.mesh.add(this.rightLeg);
    } else {
      this.leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 0.22), pantsMat);
      this.leftLeg.position.set(-0.15, 0.45, 0);
      this.leftLeg.castShadow = true;
      this.mesh.add(this.leftLeg);
      this.rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 0.22), pantsMat);
      this.rightLeg.position.set(0.15, 0.45, 0);
      this.rightLeg.castShadow = true;
      this.mesh.add(this.rightLeg);
    }

    // Shoes
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x442211 });
    [-0.15, 0.15].forEach(ox => {
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.3), shoeMat);
      shoe.position.set(ox, 0.06, 0.04);
      this.mesh.add(shoe);
    });

    // Shadow
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.4, 16),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.02;
    this.mesh.add(shadow);

    this.mesh.position.set(startX, 0, startZ);
    this.position.copy(this.mesh.position);
    scene.add(this.mesh);
  }

  /**
   * Create hair mesh based on style
   * @param {number} style - 0:short, 1:medium, 2:long, 3:ponytail
   * @param {number} color - Hair color hex
   */
  _createHair(style, color) {
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });

    switch (style) {
      case 0: { // Short
        const hair = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.42), mat);
        hair.position.y = 1.9;
        this.mesh.add(hair);
        break;
      }
      case 1: { // Medium - slightly longer on sides
        const top = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.2, 0.44), mat);
        top.position.y = 1.9;
        this.mesh.add(top);
        const sides = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.1), mat);
        sides.position.set(0, 1.72, -0.18);
        this.mesh.add(sides);
        break;
      }
      case 2: { // Long - extends down the back
        const top = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.2, 0.44), mat);
        top.position.y = 1.9;
        this.mesh.add(top);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.5, 0.12), mat);
        back.position.set(0, 1.55, -0.22);
        this.mesh.add(back);
        break;
      }
      case 3: { // Ponytail
        const top = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.2, 0.44), mat);
        top.position.y = 1.9;
        this.mesh.add(top);
        const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.5, 6), mat);
        tail.position.set(0, 1.65, -0.28);
        tail.rotation.x = 0.4;
        this.mesh.add(tail);
        break;
      }
    }
  }

  /**
   * Update equipped tool visual
   */
  updateToolVisual(toolItem) {
    while (this.toolAttach.children.length) this.toolAttach.remove(this.toolAttach.children[0]);
    if (toolItem) {
      const toolMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.3, 0.12),
        new THREE.MeshStandardMaterial({
          color: toolItem.rarity === 'legendary' ? 0xffaa00 : toolItem.rarity === 'epic' ? 0xaa44ff : 0x44aaff,
          emissive: 0x224466,
          emissiveIntensity: 0.4,
        })
      );
      this.toolAttach.add(toolMesh);
    }
  }

  update(delta, input, collisionSystem, audio) {
    const movement = input.getMovementVector();
    this.isMoving = movement.x !== 0 || movement.z !== 0;

    if (this.isMoving) {
      const desiredX = this.position.x + movement.x * PLAYER_SPEED * delta;
      const desiredZ = this.position.z + movement.z * PLAYER_SPEED * delta;
      const resolved = collisionSystem.resolveMovement(this.position.x, this.position.z, desiredX, desiredZ, this.radius);
      this.position.x = resolved.x;
      this.position.z = resolved.z;
      this.mesh.position.x = this.position.x;
      this.mesh.position.z = this.position.z;
      this.targetRotation = Math.atan2(movement.x, movement.z);
      this.moveTimer += delta;
      this.stepTimer += delta;
      if (this.stepTimer >= STEP_INTERVAL) {
        this.stepTimer = 0;
        audio?.playSound('step');
      }
    } else {
      this.moveTimer = 0;
      this.stepTimer = 0;
    }

    // Smooth rotation
    let rotDiff = this.targetRotation - this.rotation;
    while (rotDiff > Math.PI) rotDiff -= Math.PI * 2;
    while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;
    this.rotation += rotDiff * 0.15;
    this.mesh.rotation.y = this.rotation;

    this._animate(delta);
    return this.isMoving;
  }

  _animate(delta) {
    if (this.isMoving) {
      const t = this.moveTimer * BOB_SPEED;
      this.mesh.position.y = Math.abs(Math.sin(t)) * BOB_AMOUNT;
      this.leftLeg.rotation.x = Math.sin(t) * 0.5;
      this.rightLeg.rotation.x = Math.sin(t + Math.PI) * 0.5;
      this.leftArm.rotation.x = Math.sin(t + Math.PI) * 0.4;
      this.rightArm.rotation.x = Math.sin(t) * 0.4;
      this.head.rotation.z = Math.sin(t * 0.5) * 0.03;
    } else {
      this.mesh.position.y = 0;
      this.leftLeg.rotation.x *= 0.85;
      this.rightLeg.rotation.x *= 0.85;
      this.leftArm.rotation.x *= 0.85;
      this.rightArm.rotation.x *= 0.85;
      const breathe = Math.sin(Date.now() * 0.003) * 0.02;
      this.body.scale.y = 1 + breathe;
    }
  }

  getFacingPosition(distance = 2) {
    return new THREE.Vector3(
      this.position.x + Math.sin(this.rotation) * distance, 0,
      this.position.z + Math.cos(this.rotation) * distance
    );
  }

  getPosition() { return this.position.clone(); }

  setPosition(x, z) {
    this.position.set(x, 0, z);
    this.mesh.position.set(x, 0, z);
  }

  /** Get customization presets for the character select screen */
  static getSkinPresets() { return SKIN_PRESETS; }
  static getHairColorPresets() { return HAIR_COLOR_PRESETS; }
}
