// ============================================
// CyberQuest - Collision System Module
// AABB-based collision detection and resolution
// ============================================

/**
 * CollisionSystem - Axis-Aligned Bounding Box (AABB) collision detection
 * Manages typed colliders (buildings, NPCs, trees, furniture) and resolves
 * player movement against them to prevent walking through objects
 */
export class CollisionSystem {
  constructor() {
    this.colliders = [];
  }

  init() {
    this.colliders = [];
  }

  /**
   * Add a rectangular collider to the system
   * @param {number} x - Center X position in world coords
   * @param {number} z - Center Z position in world coords
   * @param {number} width - Width (X axis)
   * @param {number} depth - Depth (Z axis)
   * @param {string} [label] - Label for debugging
   * @param {string} [type] - Type: 'building'|'npc'|'tree'|'furniture'|'boundary'|'static'
   * @param {string|null} [entityId] - Entity identifier (interiorId, npcId, etc.)
   */
  addCollider(x, z, width, depth, label = '', type = 'static', entityId = null) {
    this.colliders.push({
      min: { x: x - width / 2, z: z - depth / 2 },
      max: { x: x + width / 2, z: z + depth / 2 },
      label, type, entityId,
    });
  }

  /**
   * Add collider from world-space bounds directly
   */
  addBounds(minX, minZ, maxX, maxZ, label = '', type = 'boundary') {
    this.colliders.push({
      min: { x: minX, z: minZ },
      max: { x: maxX, z: maxZ },
      label, type, entityId: null,
    });
  }

  /**
   * Check if a point (with optional radius) overlaps any collider
   */
  checkCollision(x, z, radius = 0.4) {
    for (const col of this.colliders) {
      if (
        x + radius > col.min.x &&
        x - radius < col.max.x &&
        z + radius > col.min.z &&
        z - radius < col.max.z
      ) {
        return true;
      }
    }
    return false;
  }

  /**
   * Resolve movement with sliding collision
   */
  resolveMovement(currentX, currentZ, desiredX, desiredZ, radius = 0.4) {
    if (!this.checkCollision(desiredX, desiredZ, radius)) {
      return { x: desiredX, z: desiredZ };
    }
    if (!this.checkCollision(desiredX, currentZ, radius)) {
      return { x: desiredX, z: currentZ };
    }
    if (!this.checkCollision(currentX, desiredZ, radius)) {
      return { x: currentX, z: desiredZ };
    }
    return { x: currentX, z: currentZ };
  }

  /**
   * Get the nearest collider to a point
   */
  getNearestCollider(x, z, maxDistance) {
    let nearest = null;
    let minDist = maxDistance;

    for (const col of this.colliders) {
      const cx = (col.min.x + col.max.x) / 2;
      const cz = (col.min.z + col.max.z) / 2;
      const dist = Math.sqrt((x - cx) ** 2 + (z - cz) ** 2);

      if (dist < minDist) {
        minDist = dist;
        nearest = { ...col, distance: dist };
      }
    }

    return nearest;
  }

  /**
   * Get the nearest collider of a specific type
   */
  getNearestByType(x, z, maxDistance, type) {
    let nearest = null;
    let minDist = maxDistance;

    for (const col of this.colliders) {
      if (col.type !== type) continue;
      const cx = (col.min.x + col.max.x) / 2;
      const cz = (col.min.z + col.max.z) / 2;
      const dist = Math.sqrt((x - cx) ** 2 + (z - cz) ** 2);

      if (dist < minDist) {
        minDist = dist;
        nearest = { ...col, distance: dist };
      }
    }

    return nearest;
  }

  /**
   * Remove all colliders with a specific entityId
   */
  removeByEntityId(entityId) {
    this.colliders = this.colliders.filter(c => c.entityId !== entityId);
  }

  clear() {
    this.colliders = [];
  }

  get count() {
    return this.colliders.length;
  }
}
