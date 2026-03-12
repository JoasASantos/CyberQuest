// ============================================
// CyberQuest - Pedestrian System
// Ambient walking NPCs that move along city streets
// Uses InstancedMesh for performance (single draw call)
// ============================================

import * as THREE from 'three';

const MAX_PEDESTRIANS = 25;
const PLAYER_AVOIDANCE_RANGE = 3;
const PEER_AVOIDANCE_RANGE = 1.5;
const WAYPOINT_ARRIVAL_DIST = 1.0;

/**
 * PedestrianSystem - Manages ambient walking NPCs on streets
 * Pedestrians patrol random routes along path tiles, avoiding
 * the player and each other with simple repulsion forces.
 */
export class PedestrianSystem {
  constructor() {
    /** @type {Array<{position: THREE.Vector3, targetWP: number, waypoints: Array<{x:number, z:number}>, speed: number, facing: number, colorIndex: number}>} */
    this.pedestrians = [];
    /** @type {THREE.InstancedMesh|null} */
    this.mesh = null;
    /** @type {THREE.Scene|null} */
    this.scene = null;
    this.dummy = new THREE.Object3D();
    /** @type {Array<{x: number, z: number}>} */
    this.pathNodes = [];
  }

  /**
   * Initialize the pedestrian system
   * @param {THREE.Scene} scene - The Three.js scene
   * @param {Array<{x: number, z: number}>} pathTiles - Array of walkable world-coordinate positions
   */
  init(scene, pathTiles) {
    this.scene = scene;
    this.pathNodes = pathTiles;
    this._createMesh();
    this._spawnPedestrians();
  }

  /**
   * Create the InstancedMesh for all pedestrians
   * Uses a single translated BoxGeometry with per-instance colors
   */
  _createMesh() {
    const geo = new THREE.BoxGeometry(0.4, 1.4, 0.25);
    // Shift geometry up so the bottom edge sits at y=0
    geo.translate(0, 0.7, 0);

    const mat = new THREE.MeshStandardMaterial({ roughness: 0.8 });

    const count = MAX_PEDESTRIANS;
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    // Per-instance color palette (6 varied cyberpunk-ish colors)
    const colors = [
      new THREE.Color(0x4488cc),
      new THREE.Color(0xcc4444),
      new THREE.Color(0x44cc88),
      new THREE.Color(0xcc8844),
      new THREE.Color(0x8844cc),
      new THREE.Color(0xcc44aa),
    ];

    for (let i = 0; i < count; i++) {
      this.mesh.setColorAt(i, colors[i % colors.length]);
    }
    this.mesh.instanceColor.needsUpdate = true;

    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;

    // Hide unused instances off-screen initially
    const offscreen = new THREE.Matrix4();
    offscreen.setPosition(0, -100, 0);
    for (let i = 0; i < count; i++) {
      this.mesh.setMatrixAt(i, offscreen);
    }
    this.mesh.instanceMatrix.needsUpdate = true;

    this.scene.add(this.mesh);
  }

  /**
   * Spawn pedestrians at random path positions with patrol routes
   */
  _spawnPedestrians() {
    if (this.pathNodes.length === 0) return;

    const count = Math.min(MAX_PEDESTRIANS, this.pathNodes.length > 10 ? MAX_PEDESTRIANS : this.pathNodes.length);

    for (let i = 0; i < count; i++) {
      const startIdx = Math.floor(Math.random() * this.pathNodes.length);
      const start = this.pathNodes[startIdx];

      // Each pedestrian gets a random patrol route of 4-6 waypoints
      const waypointCount = 4 + Math.floor(Math.random() * 3);
      const waypoints = this._generateRoute(startIdx, waypointCount);

      this.pedestrians.push({
        position: new THREE.Vector3(start.x, 0, start.z),
        waypoints,
        targetWP: 0,
        speed: 1.5 + Math.random() * 1.5, // Slower than player speed (~8)
        facing: Math.random() * Math.PI * 2,
        colorIndex: i % 6,
      });
    }
  }

  /**
   * Generate a random patrol route from path nodes
   * @param {number} startIdx - Starting path node index
   * @param {number} length - Number of waypoints
   * @returns {Array<{x: number, z: number}>}
   */
  _generateRoute(startIdx, length) {
    const route = [];
    for (let i = 0; i < length; i++) {
      const idx = Math.floor(Math.random() * this.pathNodes.length);
      route.push(this.pathNodes[idx]);
    }
    return route;
  }

  /**
   * Update all pedestrian positions and instance matrices
   * @param {number} delta - Frame delta time in seconds
   * @param {THREE.Vector3} playerPosition - Current player world position
   */
  update(delta, playerPosition) {
    if (!this.mesh) return;

    for (let i = 0; i < this.pedestrians.length; i++) {
      const ped = this.pedestrians[i];
      const target = ped.waypoints[ped.targetWP];
      if (!target) continue;

      // Direction to current waypoint target
      const dx = target.x - ped.position.x;
      const dz = target.z - ped.position.z;
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist < WAYPOINT_ARRIVAL_DIST) {
        // Reached waypoint, advance to next (loop around)
        ped.targetWP = (ped.targetWP + 1) % ped.waypoints.length;
      } else {
        // Normalize direction
        const nx = dx / dist;
        const nz = dz / dist;

        let moveX = nx * ped.speed * delta;
        let moveZ = nz * ped.speed * delta;

        // Player avoidance - repulsion within range
        const pdx = ped.position.x - playerPosition.x;
        const pdz = ped.position.z - playerPosition.z;
        const pDist = Math.sqrt(pdx * pdx + pdz * pdz);

        if (pDist < PLAYER_AVOIDANCE_RANGE && pDist > 0.1) {
          const repel = (PLAYER_AVOIDANCE_RANGE - pDist) / PLAYER_AVOIDANCE_RANGE;
          moveX += (pdx / pDist) * repel * delta * 3;
          moveZ += (pdz / pDist) * repel * delta * 3;
        }

        // Peer avoidance - push away from nearby pedestrians
        for (let j = 0; j < this.pedestrians.length; j++) {
          if (i === j) continue;
          const other = this.pedestrians[j];
          const odx = ped.position.x - other.position.x;
          const odz = ped.position.z - other.position.z;
          const oDist = Math.sqrt(odx * odx + odz * odz);

          if (oDist < PEER_AVOIDANCE_RANGE && oDist > 0.1) {
            moveX += (odx / oDist) * 0.5 * delta;
            moveZ += (odz / oDist) * 0.5 * delta;
          }
        }

        ped.position.x += moveX;
        ped.position.z += moveZ;
        ped.facing = Math.atan2(moveX, moveZ);
      }

      // Update InstancedMesh transform for this pedestrian
      this.dummy.position.copy(ped.position);
      this.dummy.position.y = 0;
      this.dummy.rotation.set(0, ped.facing, 0);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }

    if (this.pedestrians.length > 0) {
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  /**
   * Toggle visibility of all pedestrians
   * @param {boolean} visible
   */
  setVisible(visible) {
    if (this.mesh) this.mesh.visible = visible;
  }

  /**
   * Clean up GPU resources
   */
  dispose() {
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.geometry.dispose();
      this.mesh.material.dispose();
    }
  }
}
