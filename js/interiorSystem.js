// ============================================
// CyberQuest - Interior System
// Manages building interiors that players can enter
// ============================================

import * as THREE from 'three';
import { i18n } from './i18n.js';

const TILE = 2;
const INTERIOR_OFFSET_X = 300; // Interiors placed far from main map

/**
 * InteriorSystem - Handles building entry/exit and interior rendering
 * Interiors are built at a far offset from the main map.
 * When entering, the player is teleported to the interior location.
 */
export class InteriorSystem {
  constructor() {
    this.interiors = {};        // interiorId → { group, data, worldPos }
    this.currentInterior = null; // Currently inside this interior
    this.returnPosition = null;  // Where to return on exit
    this.group = new THREE.Group();
    this.onEnter = null;
    this.onExit = null;
  }

  /**
   * Build all interior scenes from data
   * @param {THREE.Scene} scene
   * @param {object} interiorData - INTERIORS from gameData
   * @param {import('./collisionSystem.js').CollisionSystem} collisionSystem
   */
  init(scene, interiorData, collisionSystem) {
    let offsetZ = 0;

    for (const [id, data] of Object.entries(interiorData)) {
      const worldPos = { x: INTERIOR_OFFSET_X, z: offsetZ };
      const interior = this._buildInterior(data, worldPos, collisionSystem);
      this.interiors[id] = { group: interior, data, worldPos };
      this.group.add(interior);
      offsetZ += (data.height + 4) * TILE;
    }

    scene.add(this.group);
  }

  /**
   * Build a single interior from tile data
   */
  _buildInterior(data, worldPos, collisionSystem) {
    const g = new THREE.Group();
    const w = data.width;
    const h = data.height;

    // Floor
    const floorGeo = new THREE.PlaneGeometry(w * TILE, h * TILE);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x555566, roughness: 0.8 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(w * TILE / 2, 0.01, h * TILE / 2);
    floor.receiveShadow = true;
    g.add(floor);

    // Ceiling (semi-transparent for visibility)
    const ceilMat = new THREE.MeshStandardMaterial({
      color: 0x444455, transparent: true, opacity: 0.3, side: THREE.DoubleSide
    });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w * TILE, h * TILE), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(w * TILE / 2, 3.5, h * TILE / 2);
    g.add(ceil);

    // Build tiles
    if (data.tiles) {
      for (let z = 0; z < h; z++) {
        for (let x = 0; x < w; x++) {
          const tile = data.tiles[z]?.[x] || 0;
          const tx = x * TILE + TILE / 2;
          const tz = z * TILE + TILE / 2;
          const wx = worldPos.x + tx;
          const wz = worldPos.z + tz;

          if (tile === 1) {
            // Wall
            const wall = new THREE.Mesh(
              new THREE.BoxGeometry(TILE, 3.5, TILE),
              new THREE.MeshStandardMaterial({ color: 0x667788, roughness: 0.7 })
            );
            wall.position.set(tx, 1.75, tz);
            wall.castShadow = true;
            wall.receiveShadow = true;
            g.add(wall);
            collisionSystem.addCollider(wx, wz, TILE, TILE, 'interior_wall', 'furniture');
          } else if (tile === 2) {
            // Desk
            const desk = new THREE.Mesh(
              new THREE.BoxGeometry(TILE * 0.9, 0.8, TILE * 0.7),
              new THREE.MeshStandardMaterial({ color: 0x886644, roughness: 0.8 })
            );
            desk.position.set(tx, 0.4, tz);
            desk.castShadow = true;
            g.add(desk);
            collisionSystem.addCollider(wx, wz, TILE * 0.8, TILE * 0.6, 'desk', 'furniture');
          } else if (tile === 3) {
            // Terminal / Computer
            this._createTerminal(g, tx, tz);
            // Terminal has a smaller collision
            collisionSystem.addCollider(wx, wz, TILE * 0.6, TILE * 0.6, 'terminal', 'furniture');
          } else if (tile === 4) {
            // Server rack
            const rack = new THREE.Mesh(
              new THREE.BoxGeometry(TILE * 0.8, 2.5, TILE * 0.6),
              new THREE.MeshStandardMaterial({ color: 0x333344, metalness: 0.4 })
            );
            rack.position.set(tx, 1.25, tz);
            rack.castShadow = true;
            g.add(rack);
            // Blinking lights
            for (let i = 0; i < 5; i++) {
              const light = new THREE.Mesh(
                new THREE.BoxGeometry(0.05, 0.05, 0.05),
                new THREE.MeshStandardMaterial({
                  color: Math.random() > 0.5 ? 0x00ff00 : 0xff4400,
                  emissive: Math.random() > 0.5 ? 0x00ff00 : 0xff4400,
                  emissiveIntensity: 1,
                })
              );
              light.position.set(tx - 0.3 + Math.random() * 0.6, 0.5 + i * 0.4, tz + TILE * 0.3);
              g.add(light);
            }
            collisionSystem.addCollider(wx, wz, TILE * 0.7, TILE * 0.5, 'server_rack', 'furniture');
          } else if (tile === 5) {
            // Bookshelf
            this._createBookshelf(g, tx, tz);
            collisionSystem.addCollider(wx, wz, TILE * 0.8, TILE * 0.4, 'bookshelf', 'furniture');
          } else if (tile === 6) {
            // Chair (no collision - player can walk through)
            this._createChair(g, tx, tz);
          } else if (tile === 7) {
            // Filing cabinet
            this._createFilingCabinet(g, tx, tz);
            collisionSystem.addCollider(wx, wz, TILE * 0.5, TILE * 0.4, 'cabinet', 'furniture');
          } else if (tile === 8) {
            // Plant pot (no collision)
            this._createPlantPot(g, tx, tz);
          } else if (tile === 9) {
            // Whiteboard
            this._createWhiteboard(g, tx, tz);
            collisionSystem.addCollider(wx, wz, TILE * 0.9, TILE * 0.2, 'whiteboard', 'furniture');
          } else if (tile === 10) {
            // Coffee machine
            this._createCoffeeMachine(g, tx, tz);
            collisionSystem.addCollider(wx, wz, TILE * 0.4, TILE * 0.4, 'coffee', 'furniture');
          } else if (tile === 11) {
            // Water cooler
            this._createWaterCooler(g, tx, tz);
            collisionSystem.addCollider(wx, wz, TILE * 0.3, TILE * 0.3, 'cooler', 'furniture');
          }
        }
      }
    }

    // Interior lighting
    const pointLight = new THREE.PointLight(0xffeedd, 0.8, 20);
    pointLight.position.set(w * TILE / 2, 3, h * TILE / 2);
    g.add(pointLight);

    // Exit marker (doorway at spawn point)
    const exitMarker = new THREE.Mesh(
      new THREE.BoxGeometry(TILE, 0.05, TILE),
      new THREE.MeshStandardMaterial({ color: 0x00ff88, emissive: 0x00ff88, emissiveIntensity: 0.5, transparent: true, opacity: 0.4 })
    );
    exitMarker.position.set(data.spawnX * TILE + TILE / 2, 0.03, data.spawnZ * TILE + TILE / 2);
    g.add(exitMarker);

    g.position.set(worldPos.x, 0, worldPos.z);
    return g;
  }

  /**
   * Create a terminal object (desk + monitor)
   */
  _createTerminal(parent, x, z) {
    // Desk
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.7, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.7 })
    );
    desk.position.set(x, 0.35, z);
    desk.castShadow = true;
    parent.add(desk);

    // Monitor
    const monitor = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.6, 0.05),
      new THREE.MeshStandardMaterial({
        color: 0x111122,
        emissive: 0x003322,
        emissiveIntensity: 0.8,
      })
    );
    monitor.position.set(x, 1.0, z - 0.2);
    parent.add(monitor);

    // Screen glow
    const glow = new THREE.PointLight(0x00ff88, 0.3, 3);
    glow.position.set(x, 1.0, z);
    parent.add(glow);
  }

  /**
   * Create a bookshelf (frame with colored book rows)
   */
  _createBookshelf(parent, x, z) {
    const shelf = new THREE.Group();
    // Frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(TILE * 0.85, 2.2, TILE * 0.35),
      new THREE.MeshStandardMaterial({ color: 0x6B4226, roughness: 0.9 })
    );
    frame.position.set(0, 1.1, 0);
    shelf.add(frame);
    // Book rows (3 shelves of colored blocks)
    const bookColors = [0xcc3333, 0x3366cc, 0x33aa55, 0xccaa33, 0x9933cc, 0xcc6633];
    for (let row = 0; row < 3; row++) {
      for (let b = 0; b < 4; b++) {
        const book = new THREE.Mesh(
          new THREE.BoxGeometry(0.15, 0.35, TILE * 0.25),
          new THREE.MeshStandardMaterial({ color: bookColors[(row * 4 + b) % bookColors.length] })
        );
        book.position.set(-0.35 + b * 0.22, 0.4 + row * 0.7, 0);
        shelf.add(book);
      }
    }
    shelf.position.set(x, 0, z);
    parent.add(shelf);
  }

  /**
   * Create a chair (cylinder base + box seat + box back)
   */
  _createChair(parent, x, z) {
    const chair = new THREE.Group();
    // Base/leg cylinder
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.2, 0.4, 8),
      new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.5 })
    );
    leg.position.set(0, 0.2, 0);
    chair.add(leg);
    // Seat
    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.08, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x444466 })
    );
    seat.position.set(0, 0.44, 0);
    chair.add(seat);
    // Back
    const back = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.5, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x444466 })
    );
    back.position.set(0, 0.7, -0.22);
    chair.add(back);
    chair.position.set(x, 0, z);
    parent.add(chair);
  }

  /**
   * Create a filing cabinet (box with drawer handle lines)
   */
  _createFilingCabinet(parent, x, z) {
    const cabinet = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(TILE * 0.45, 1.4, TILE * 0.35),
      new THREE.MeshStandardMaterial({ color: 0x778899, metalness: 0.3, roughness: 0.6 })
    );
    body.position.set(0, 0.7, 0);
    body.castShadow = true;
    cabinet.add(body);
    // Drawer handles (3 drawers)
    for (let i = 0; i < 3; i++) {
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, 0.03, 0.04),
        new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.6 })
      );
      handle.position.set(0, 0.35 + i * 0.35, TILE * 0.18);
      cabinet.add(handle);
    }
    cabinet.position.set(x, 0, z);
    parent.add(cabinet);
  }

  /**
   * Create a plant pot (cylinder pot + sphere foliage)
   */
  _createPlantPot(parent, x, z) {
    const plant = new THREE.Group();
    // Pot
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.25, 0.35, 8),
      new THREE.MeshStandardMaterial({ color: 0xbb6633 })
    );
    pot.position.set(0, 0.175, 0);
    plant.add(pot);
    // Soil
    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.05, 8),
      new THREE.MeshStandardMaterial({ color: 0x443322 })
    );
    soil.position.set(0, 0.37, 0);
    plant.add(soil);
    // Foliage
    const foliage = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0x33aa44 })
    );
    foliage.position.set(0, 0.75, 0);
    foliage.castShadow = true;
    plant.add(foliage);
    plant.position.set(x, 0, z);
    parent.add(plant);
  }

  /**
   * Create a whiteboard (thin box + white surface plane)
   */
  _createWhiteboard(parent, x, z) {
    const board = new THREE.Group();
    // Frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(TILE * 0.85, 1.2, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.3 })
    );
    frame.position.set(0, 1.8, 0);
    board.add(frame);
    // White surface
    const surface = new THREE.Mesh(
      new THREE.PlaneGeometry(TILE * 0.8, 1.1),
      new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.3 })
    );
    surface.position.set(0, 1.8, 0.045);
    board.add(surface);
    // Stand leg
    const standL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6),
      new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.3 })
    );
    standL.position.set(-0.5, 0.75, 0);
    board.add(standL);
    const standR = standL.clone();
    standR.position.set(0.5, 0.75, 0);
    board.add(standR);
    board.position.set(x, 0, z);
    parent.add(board);
  }

  /**
   * Create a coffee machine (cylinder body + indicator light)
   */
  _createCoffeeMachine(parent, x, z) {
    const machine = new THREE.Group();
    // Table/stand
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.8, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x555555 })
    );
    stand.position.set(0, 0.4, 0);
    machine.add(stand);
    // Machine body
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.2, 0.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.4 })
    );
    body.position.set(0, 1.05, 0);
    machine.add(body);
    // Power indicator (green glow)
    const indicator = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 6, 6),
      new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 1 })
    );
    indicator.position.set(0.15, 1.0, 0.18);
    machine.add(indicator);
    // Small point light for ambiance
    const glow = new THREE.PointLight(0x00ff00, 0.1, 2);
    glow.position.set(0.15, 1.0, 0.18);
    machine.add(glow);
    machine.position.set(x, 0, z);
    parent.add(machine);
  }

  /**
   * Create a water cooler (blue transparent cylinder bottle on box base)
   */
  _createWaterCooler(parent, x, z) {
    const cooler = new THREE.Group();
    // Base unit
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.7, 0.3),
      new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.5 })
    );
    base.position.set(0, 0.35, 0);
    cooler.add(base);
    // Water bottle (transparent blue cylinder)
    const bottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.45, 8),
      new THREE.MeshStandardMaterial({
        color: 0x4488cc,
        transparent: true,
        opacity: 0.4,
        roughness: 0.1,
        metalness: 0.1,
      })
    );
    bottle.position.set(0, 0.92, 0);
    cooler.add(bottle);
    // Cap
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.12, 0.06, 8),
      new THREE.MeshStandardMaterial({ color: 0x4488cc })
    );
    cap.position.set(0, 1.17, 0);
    cooler.add(cap);
    cooler.position.set(x, 0, z);
    parent.add(cooler);
  }

  /**
   * Enter a building interior
   * @param {string} interiorId
   * @param {import('./player.js').Player} player
   * @returns {boolean} Success
   */
  enter(interiorId, player) {
    const interior = this.interiors[interiorId];
    if (!interior) return false;

    this.returnPosition = { x: player.position.x, z: player.position.z };
    this.currentInterior = interiorId;

    // Teleport player to interior spawn
    const data = interior.data;
    const spawnX = interior.worldPos.x + data.spawnX * TILE + TILE / 2;
    const spawnZ = interior.worldPos.z + data.spawnZ * TILE + TILE / 2;
    player.setPosition(spawnX, spawnZ);

    if (this.onEnter) this.onEnter(interiorId, data);
    return true;
  }

  /**
   * Exit current interior, return to overworld
   * @param {import('./player.js').Player} player
   */
  exit(player) {
    if (!this.currentInterior || !this.returnPosition) return false;

    player.setPosition(this.returnPosition.x, this.returnPosition.z);
    this.currentInterior = null;
    this.returnPosition = null;

    if (this.onExit) this.onExit();
    return true;
  }

  /**
   * Check if player is near the exit point of current interior
   * @param {THREE.Vector3} playerPos
   * @returns {boolean}
   */
  isNearExit(playerPos) {
    if (!this.currentInterior) return false;
    const interior = this.interiors[this.currentInterior];
    if (!interior) return false;

    const data = interior.data;
    const exitX = interior.worldPos.x + data.spawnX * TILE + TILE / 2;
    const exitZ = interior.worldPos.z + data.spawnZ * TILE + TILE / 2;

    const dx = playerPos.x - exitX;
    const dz = playerPos.z - exitZ;
    return Math.sqrt(dx * dx + dz * dz) < 2;
  }

  /**
   * Check if player is near a terminal in current interior
   * @param {THREE.Vector3} playerPos
   * @returns {object|null} Terminal data or null
   */
  getNearbyTerminal(playerPos) {
    if (!this.currentInterior) return null;
    const interior = this.interiors[this.currentInterior];
    if (!interior?.data?.terminalsInside) return null;

    for (const term of interior.data.terminalsInside) {
      const tx = interior.worldPos.x + term.x * TILE + TILE / 2;
      const tz = interior.worldPos.z + term.z * TILE + TILE / 2;
      const dx = playerPos.x - tx;
      const dz = playerPos.z - tz;
      if (Math.sqrt(dx * dx + dz * dz) < 2.5) {
        return term;
      }
    }
    return null;
  }

  /** Whether player is inside a building */
  isInside() {
    return this.currentInterior !== null;
  }

  /** Get current interior ID */
  getCurrentId() {
    return this.currentInterior;
  }

  getState() {
    return { currentInterior: this.currentInterior, returnPosition: this.returnPosition };
  }

  loadState(state, player) {
    if (state.currentInterior) {
      this.currentInterior = state.currentInterior;
      this.returnPosition = state.returnPosition;
    }
  }
}
