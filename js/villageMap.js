// ============================================
// CyberQuest - Village Map Module
// A smaller 30x30 rural village outside the cyber city
// Reached via the gate in the city's north wall
// ============================================

import * as THREE from 'three';
import { VILLAGE_BUILDINGS, VILLAGE_MAP_CONFIG } from './data/gameData.js';

const { width: MAP_W, height: MAP_H, tileSize: TILE, TILES } = VILLAGE_MAP_CONFIG;

// Seeded random number generator for deterministic placement
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Village-specific shared materials
const SHARED_MATERIALS = {
  dirtPath: new THREE.MeshStandardMaterial({ color: 0xb89966, roughness: 0.95 }),
  grass: new THREE.MeshStandardMaterial({ color: 0x4a8d54, roughness: 0.9 }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x6B4226, roughness: 0.9 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x8B6914, roughness: 0.85 }),
  woodDark: new THREE.MeshStandardMaterial({ color: 0x6B4513, roughness: 0.8 }),
  door: new THREE.MeshStandardMaterial({ color: 0x5C3317 }),
  roofThatch: new THREE.MeshStandardMaterial({ color: 0x7A5C3A, roughness: 0.9 }),
  water: new THREE.MeshStandardMaterial({
    color: 0x2288cc,
    transparent: true,
    opacity: 0.7,
    roughness: 0.2,
    metalness: 0.3,
  }),
  stone: new THREE.MeshStandardMaterial({ color: 0x888899, roughness: 0.5 }),
  stoneDark: new THREE.MeshStandardMaterial({ color: 0x777788, roughness: 0.6 }),
  rock: new THREE.MeshStandardMaterial({ color: 0x999988, roughness: 0.9 }),
  lampPole: new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.5 }),
  lampBulb: new THREE.MeshStandardMaterial({
    color: 0xffee88,
    emissive: 0xffcc44,
    emissiveIntensity: 1.0,
  }),
  wellStone: new THREE.MeshStandardMaterial({ color: 0x8888aa, roughness: 0.7 }),
  wellRoof: new THREE.MeshStandardMaterial({ color: 0x6B4226, roughness: 0.8 }),
  gateStone: new THREE.MeshStandardMaterial({ color: 0x99999a, roughness: 0.6 }),
};

// Shared geometries
const SHARED_GEOS = {
  tilePlane: new THREE.PlaneGeometry(TILE, TILE),
  waterPlane: new THREE.PlaneGeometry(TILE, TILE, 4, 4),
  doorPlane: new THREE.PlaneGeometry(0.6, 1.0),
  lampPoleCyl: new THREE.CylinderGeometry(0.05, 0.08, 3, 6),
  lampBulbSphere: new THREE.SphereGeometry(0.15, 8, 8),
};

// Village area definitions (for getAreaAt)
const VILLAGE_AREAS = {
  VILLAGE_CENTER: { name: 'Village Center', x: 10, z: 10, w: 10, h: 10 },
  VILLAGE_POND:   { name: 'Village Pond',   x: 19, z: 17, w: 5,  h: 5 },
  VILLAGE_GATE:   { name: 'Village Gate',    x: 12, z: 26, w: 6,  h: 4 },
  VILLAGE_FOREST: { name: 'Village Forest',  x: 0,  z: 0,  w: 6,  h: 30 },
};

/**
 * VillageMap - Generates and manages the village tile-based world
 * Creates a 30x30 tile grid with rustic buildings, dense forest,
 * a pond, dirt paths, and a gate back to the city
 */
export class VillageMap {
  constructor() {
    this.tiles = [];        // 2D array of tile types
    this.group = null;      // THREE.Group containing all map meshes
    this.treePositions = []; // For minimap rendering
    this.waterTiles = [];    // Animated water tiles
  }

  /**
   * Initialize and generate the entire village map
   * @param {THREE.Scene} scene - The Three.js scene to add map objects to
   * @param {import('./collisionSystem.js').CollisionSystem} collisionSystem
   */
  init(scene, collisionSystem) {
    this.group = new THREE.Group();

    // Step 1: Generate tile data
    this._generateTiles();

    // Step 2: Create ground plane
    this._createGround();

    // Step 3: Create tile visuals
    this._createTileVisuals();

    // Step 4: Create buildings
    this._createBuildings(collisionSystem);

    // Step 5: Create trees and vegetation
    this._createTrees(collisionSystem);

    // Step 6: Create water features
    this._createWater();

    // Step 7: Create decorative elements
    this._createDecorations(collisionSystem);

    // Step 8: Create gate back to city
    this._createGate(collisionSystem);

    // Step 9: Create map boundary walls
    this._createBoundaries(collisionSystem);

    scene.add(this.group);
  }

  // ==============================
  // Tile Generation
  // ==============================

  /**
   * Generate the 2D tile array defining the village layout
   */
  _generateTiles() {
    // Initialize all tiles as grass
    this.tiles = Array.from({ length: MAP_H }, () =>
      Array.from({ length: MAP_W }, () => TILES.GRASS)
    );

    // ==============================
    // Main north-south dirt road (center of village)
    // ==============================
    this._fillTiles(14, 1, 2, 28, TILES.PATH);

    // ==============================
    // Side paths branching to buildings
    // ==============================

    // Path east to pond area (z=18)
    this._fillTiles(16, 18, 4, 2, TILES.PATH);

    // Path west to western buildings (z=10)
    this._fillTiles(8, 10, 6, 2, TILES.PATH);

    // Path east to eastern buildings (z=8)
    this._fillTiles(16, 8, 5, 2, TILES.PATH);

    // Path west to southwestern building (z=20)
    this._fillTiles(9, 20, 5, 2, TILES.PATH);

    // Small widening at village center (crossroads)
    this._fillTiles(13, 14, 4, 3, TILES.PATH);

    // ==============================
    // Small pond (water) at x:20-22, z:18-20
    // ==============================
    this._fillTiles(20, 18, 3, 3, TILES.WATER);

    // ==============================
    // Building floors
    // ==============================
    for (const b of VILLAGE_BUILDINGS) {
      this._fillTiles(b.x, b.z, b.w, b.d, TILES.BUILDING_FLOOR);
    }

    // ==============================
    // Gate area at south edge (z=28-29, x=14-15)
    // Keep as path for walkability
    // ==============================
    this._fillTiles(13, 27, 4, 3, TILES.PATH);
  }

  /**
   * Fill a rectangular region of tiles
   */
  _fillTiles(startX, startZ, w, h, type) {
    for (let z = startZ; z < startZ + h && z < MAP_H; z++) {
      for (let x = startX; x < startX + w && x < MAP_W; x++) {
        if (x >= 0 && x < MAP_W && z >= 0 && z < MAP_H) {
          this.tiles[z][x] = type;
        }
      }
    }
  }

  // ==============================
  // Ground & Tile Visuals
  // ==============================

  /**
   * Create the ground plane mesh (village grass color)
   */
  _createGround() {
    const geo = new THREE.PlaneGeometry(MAP_W * TILE, MAP_H * TILE);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x4a8d54,
      roughness: 0.9,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(geo, mat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(
      (MAP_W * TILE) / 2 - TILE / 2,
      -0.01,
      (MAP_H * TILE) / 2 - TILE / 2
    );
    ground.receiveShadow = true;
    this.group.add(ground);
  }

  /**
   * Create visual representations for each tile type
   */
  _createTileVisuals() {
    const pathTiles = [];

    for (let z = 0; z < MAP_H; z++) {
      for (let x = 0; x < MAP_W; x++) {
        const tile = this.tiles[z][x];
        const wx = x * TILE;
        const wz = z * TILE;

        if (tile === TILES.PATH) pathTiles.push({ x: wx, z: wz });
      }
    }

    // Dirt path tiles using InstancedMesh
    if (pathTiles.length > 0) {
      const pathMesh = new THREE.InstancedMesh(
        SHARED_GEOS.tilePlane,
        SHARED_MATERIALS.dirtPath,
        pathTiles.length
      );
      pathMesh.receiveShadow = true;

      const dummy = new THREE.Object3D();
      pathTiles.forEach((t, i) => {
        dummy.position.set(t.x, 0.01, t.z);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.updateMatrix();
        pathMesh.setMatrixAt(i, dummy.matrix);
      });
      pathMesh.instanceMatrix.needsUpdate = true;
      this.group.add(pathMesh);
    }
  }

  // ==============================
  // Buildings
  // ==============================

  /**
   * Create 3D building meshes from VILLAGE_BUILDINGS data
   * Simple rustic buildings with wooden materials and a door on the front face
   */
  _createBuildings(collisionSystem) {
    for (const b of VILLAGE_BUILDINGS) {
      const bGroup = new THREE.Group();

      // World position (tile coords to world coords)
      const wx = b.x * TILE + (b.w * TILE) / 2 - TILE / 2;
      const wz = b.z * TILE + (b.d * TILE) / 2 - TILE / 2;

      // Main building body (wooden/rustic colors)
      const bodyGeo = new THREE.BoxGeometry(
        b.w * TILE - 0.2,
        b.h,
        b.d * TILE - 0.2
      );
      const bodyMat = new THREE.MeshStandardMaterial({
        color: b.color,
        roughness: 0.85,
        metalness: 0.0,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = b.h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      bGroup.add(body);

      // Thatch/wooden roof (slightly larger, darker)
      const roofGeo = new THREE.BoxGeometry(
        b.w * TILE + 0.3,
        0.25,
        b.d * TILE + 0.3
      );
      const roof = new THREE.Mesh(roofGeo, SHARED_MATERIALS.roofThatch);
      roof.position.y = b.h + 0.125;
      roof.castShadow = true;
      bGroup.add(roof);

      // Door on front face (no windows -- simple rustic style)
      const door = new THREE.Mesh(SHARED_GEOS.doorPlane, SHARED_MATERIALS.door);
      door.position.set(0, 0.5, b.d * TILE / 2 - 0.08);
      bGroup.add(door);

      bGroup.position.set(wx, 0, wz);
      this.group.add(bGroup);

      // Add collision box for building
      collisionSystem.addCollider(
        wx,
        wz,
        b.w * TILE + 0.4,
        b.d * TILE + 0.4,
        b.label,
        'building',
        b.interiorId || null
      );
    }
  }

  // ==============================
  // Trees & Vegetation
  // ==============================

  /**
   * Create low-poly trees -- dense forest on edges, scattered elsewhere
   */
  _createTrees(collisionSystem) {
    const treePositions = [];
    const rng = seededRandom(2024);

    // Dense forest on west edge (x: 0-4)
    for (let z = 0; z < MAP_H; z++) {
      for (let x = 0; x < 5; x++) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.55) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Dense forest on east edge (x: 25-29)
    for (let z = 0; z < MAP_H; z++) {
      for (let x = 25; x < MAP_W; x++) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.55) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Dense forest on north edge (z: 0-3)
    for (let z = 0; z < 4; z++) {
      for (let x = 5; x < 25; x++) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.5) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Dense forest on south edge (z: 26-29), avoiding the gate
    for (let z = 26; z < MAP_H; z++) {
      for (let x = 0; x < MAP_W; x++) {
        // Skip the gate area at x:12-17, z:26-29
        if (x >= 12 && x <= 17) continue;
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.5) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Scattered trees in the interior grass areas
    for (let z = 4; z < 26; z += 2) {
      for (let x = 5; x < 25; x += 2) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.15) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Extra trees around the pond for a natural feel
    for (let z = 16; z < 22; z++) {
      for (let x = 18; x < 24; x++) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.35) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Create tree meshes
    treePositions.forEach(tp => {
      const wx = tp.x * TILE + (rng() - 0.5) * 0.5;
      const wz = tp.z * TILE + (rng() - 0.5) * 0.5;
      const tree = this._createTree(wx, wz, rng);
      this.group.add(tree);

      // Tree collision (small circular area)
      collisionSystem.addCollider(wx, wz, 0.8, 0.8, 'tree', 'tree', null);

      this.treePositions.push({ x: wx, z: wz });
    });
  }

  /**
   * Create a single low-poly tree
   * @param {number} x - World X position
   * @param {number} z - World Z position
   * @param {function} rng - Seeded random function
   * @returns {THREE.Group}
   */
  _createTree(x, z, rng) {
    const tree = new THREE.Group();

    // Randomize tree appearance
    const scale = 0.7 + rng() * 0.6;
    const treeGreen = new THREE.Color().setHSL(0.28 + rng() * 0.08, 0.6, 0.35);

    // Trunk
    const trunkGeo = new THREE.CylinderGeometry(
      0.15 * scale,
      0.2 * scale,
      1.5 * scale,
      6
    );
    const trunk = new THREE.Mesh(trunkGeo, SHARED_MATERIALS.trunk);
    trunk.position.y = 0.75 * scale;
    trunk.castShadow = true;
    tree.add(trunk);

    // Foliage (stacked cones for low-poly look)
    const foliageMat = new THREE.MeshStandardMaterial({
      color: treeGreen,
      roughness: 0.8,
    });

    const cone1 = new THREE.Mesh(
      new THREE.ConeGeometry(1.2 * scale, 1.5 * scale, 6),
      foliageMat
    );
    cone1.position.y = 2.0 * scale;
    cone1.castShadow = true;
    tree.add(cone1);

    const cone2 = new THREE.Mesh(
      new THREE.ConeGeometry(0.9 * scale, 1.2 * scale, 6),
      foliageMat
    );
    cone2.position.y = 2.8 * scale;
    cone2.castShadow = true;
    tree.add(cone2);

    const cone3 = new THREE.Mesh(
      new THREE.ConeGeometry(0.6 * scale, 1.0 * scale, 6),
      foliageMat
    );
    cone3.position.y = 3.5 * scale;
    cone3.castShadow = true;
    tree.add(cone3);

    tree.position.set(x, 0, z);
    return tree;
  }

  // ==============================
  // Water
  // ==============================

  /**
   * Create animated water features (pond)
   */
  _createWater() {
    for (let z = 0; z < MAP_H; z++) {
      for (let x = 0; x < MAP_W; x++) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.WATER) {
          const wx = x * TILE;
          const wz = z * TILE;

          const waterGeo = new THREE.PlaneGeometry(TILE, TILE, 4, 4);
          const water = new THREE.Mesh(waterGeo, SHARED_MATERIALS.water);
          water.rotation.x = -Math.PI / 2;
          water.position.set(wx, 0.05, wz);
          water.receiveShadow = true;
          this.group.add(water);
          this.waterTiles.push(water);
        }
      }
    }
  }

  // ==============================
  // Decorations
  // ==============================

  /**
   * Create decorative elements: lampposts, rocks, well
   */
  _createDecorations(collisionSystem) {
    const rng = seededRandom(7777);

    // ==============================
    // Lampposts along the main road (just 3)
    // ==============================
    const lampPositions = [
      { x: 13, z: 6 },
      { x: 16, z: 15 },
      { x: 13, z: 23 },
    ];

    lampPositions.forEach(l => {
      const lamp = this._createLamppost(l.x * TILE, l.z * TILE);
      this.group.add(lamp);
    });

    // ==============================
    // Village Well in the center (around x:14-15, z:14-15)
    // ==============================
    this._createWell(14.5 * TILE, 15 * TILE, collisionSystem);

    // ==============================
    // Scattered rocks around the village
    // ==============================
    const rockPositions = [];
    for (let z = 2; z < MAP_H - 2; z += 3) {
      for (let x = 4; x < MAP_W - 4; x += 4) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.2) {
            rockPositions.push({ x, z });
          }
        }
      }
    }

    rockPositions.forEach(rp => {
      const wx = rp.x * TILE + (rng() - 0.5) * 1.0;
      const wz = rp.z * TILE + (rng() - 0.5) * 1.0;
      const rock = this._createRock(wx, wz, rng);
      this.group.add(rock);
    });
  }

  /**
   * Create a lamppost with glowing light
   */
  _createLamppost(x, z) {
    const lamp = new THREE.Group();

    // Pole
    const pole = new THREE.Mesh(SHARED_GEOS.lampPoleCyl, SHARED_MATERIALS.lampPole);
    pole.position.y = 1.5;
    lamp.add(pole);

    // Light bulb
    const bulb = new THREE.Mesh(SHARED_GEOS.lampBulbSphere, SHARED_MATERIALS.lampBulb);
    bulb.position.y = 3.1;
    lamp.add(bulb);

    // Point light for illumination
    const light = new THREE.PointLight(0xffcc44, 0.5, 8);
    light.position.y = 3.1;
    lamp.add(light);

    lamp.position.set(x, 0, z);
    return lamp;
  }

  /**
   * Create a village well (cylinder with stone material, posts, and small roof)
   * @param {number} x - World X position
   * @param {number} z - World Z position
   * @param {import('./collisionSystem.js').CollisionSystem} collisionSystem
   */
  _createWell(x, z, collisionSystem) {
    const well = new THREE.Group();

    // Stone base (hollow cylinder approximated with a ring)
    const baseGeo = new THREE.CylinderGeometry(0.8, 0.9, 0.8, 10);
    const base = new THREE.Mesh(baseGeo, SHARED_MATERIALS.wellStone);
    base.position.y = 0.4;
    base.castShadow = true;
    well.add(base);

    // Inner dark circle (to simulate hollow)
    const innerGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.05, 10);
    const innerMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.position.y = 0.81;
    well.add(inner);

    // Two support posts
    for (const side of [-0.6, 0.6]) {
      const postGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.0, 6);
      const post = new THREE.Mesh(postGeo, SHARED_MATERIALS.wellRoof);
      post.position.set(side, 1.8, 0);
      post.castShadow = true;
      well.add(post);
    }

    // Crossbar
    const barGeo = new THREE.BoxGeometry(1.4, 0.08, 0.08);
    const bar = new THREE.Mesh(barGeo, SHARED_MATERIALS.wellRoof);
    bar.position.y = 2.8;
    bar.castShadow = true;
    well.add(bar);

    // Small roof over the well
    const roofGeo = new THREE.BoxGeometry(1.6, 0.1, 1.0);
    const roof = new THREE.Mesh(roofGeo, SHARED_MATERIALS.roofThatch);
    roof.position.y = 2.9;
    roof.castShadow = true;
    well.add(roof);

    well.position.set(x, 0, z);
    this.group.add(well);

    // Collision for the well
    collisionSystem.addCollider(x, z, 2.0, 2.0, 'Village Well', 'static', null);
  }

  /**
   * Create a small rock
   * @param {number} x - World X position
   * @param {number} z - World Z position
   * @param {function} rng - Seeded random function
   * @returns {THREE.Mesh}
   */
  _createRock(x, z, rng) {
    const scaleX = 0.2 + rng() * 0.4;
    const scaleY = 0.15 + rng() * 0.2;
    const scaleZ = 0.2 + rng() * 0.4;
    const geo = new THREE.BoxGeometry(scaleX, scaleY, scaleZ);
    const rock = new THREE.Mesh(geo, SHARED_MATERIALS.rock);
    rock.position.set(x, scaleY / 2, z);
    rock.rotation.y = rng() * Math.PI * 2;
    rock.castShadow = true;
    rock.receiveShadow = true;
    return rock;
  }

  // ==============================
  // Gate Back to City
  // ==============================

  /**
   * Create a simple stone arch at the south edge as the return gate to the city
   */
  _createGate(collisionSystem) {
    const gate = new THREE.Group();

    // Gate center in world coords (tiles 14-15 at z=28-29)
    const gateX = 14.5 * TILE;
    const gateZ = 28.5 * TILE;

    // Left pillar
    const pillarGeo = new THREE.BoxGeometry(0.6, 3.5, 0.6);
    const leftPillar = new THREE.Mesh(pillarGeo, SHARED_MATERIALS.gateStone);
    leftPillar.position.set(-1.8, 1.75, 0);
    leftPillar.castShadow = true;
    gate.add(leftPillar);

    // Right pillar
    const rightPillar = new THREE.Mesh(pillarGeo, SHARED_MATERIALS.gateStone);
    rightPillar.position.set(1.8, 1.75, 0);
    rightPillar.castShadow = true;
    gate.add(rightPillar);

    // Arch top (connecting beam)
    const archGeo = new THREE.BoxGeometry(4.2, 0.5, 0.6);
    const arch = new THREE.Mesh(archGeo, SHARED_MATERIALS.gateStone);
    arch.position.set(0, 3.75, 0);
    arch.castShadow = true;
    gate.add(arch);

    // Decorative capstones on pillars
    const capGeo = new THREE.BoxGeometry(0.8, 0.2, 0.8);
    const leftCap = new THREE.Mesh(capGeo, SHARED_MATERIALS.stoneDark);
    leftCap.position.set(-1.8, 3.6, 0);
    gate.add(leftCap);

    const rightCap = new THREE.Mesh(capGeo, SHARED_MATERIALS.stoneDark);
    rightCap.position.set(1.8, 3.6, 0);
    gate.add(rightCap);

    gate.position.set(gateX, 0, gateZ);
    this.group.add(gate);

    // Left pillar collision
    collisionSystem.addCollider(
      gateX - 1.8, gateZ,
      0.8, 0.8,
      'Village Gate Pillar',
      'static',
      null
    );

    // Right pillar collision
    collisionSystem.addCollider(
      gateX + 1.8, gateZ,
      0.8, 0.8,
      'Village Gate Pillar',
      'static',
      null
    );
  }

  // ==============================
  // Boundaries
  // ==============================

  /**
   * Create invisible boundary walls around the 30x30 map edges
   */
  _createBoundaries(collisionSystem) {
    const mapWidth = MAP_W * TILE;
    const mapHeight = MAP_H * TILE;
    const wallThickness = 2;

    // North wall
    collisionSystem.addBounds(
      -wallThickness, -wallThickness,
      mapWidth + wallThickness, 0
    );
    // South wall
    collisionSystem.addBounds(
      -wallThickness, mapHeight,
      mapWidth + wallThickness, mapHeight + wallThickness
    );
    // West wall
    collisionSystem.addBounds(
      -wallThickness, -wallThickness,
      0, mapHeight + wallThickness
    );
    // East wall
    collisionSystem.addBounds(
      mapWidth, -wallThickness,
      mapWidth + wallThickness, mapHeight + wallThickness
    );
  }

  // ==============================
  // Public API
  // ==============================

  /**
   * Update animated elements (water ripple)
   * @param {number} elapsed - Total elapsed time
   */
  update(elapsed) {
    this.waterTiles.forEach((water, i) => {
      const verts = water.geometry.attributes.position;
      for (let j = 0; j < verts.count; j++) {
        const x = verts.getX(j);
        const y = verts.getY(j);
        verts.setZ(j, Math.sin(elapsed * 2 + x * 3 + y * 3 + i) * 0.03);
      }
      verts.needsUpdate = true;
    });
  }

  /**
   * Convert tile coordinates to world coordinates
   * @param {number} tileX
   * @param {number} tileZ
   * @returns {{ x: number, z: number }}
   */
  tileToWorld(tileX, tileZ) {
    return {
      x: tileX * TILE,
      z: tileZ * TILE,
    };
  }

  /**
   * Convert world coordinates to tile coordinates
   * @param {number} worldX
   * @param {number} worldZ
   * @returns {{ x: number, z: number }}
   */
  worldToTile(worldX, worldZ) {
    return {
      x: Math.floor(worldX / TILE + 0.5),
      z: Math.floor(worldZ / TILE + 0.5),
    };
  }

  /**
   * Get the tile type at given tile coordinates
   * @param {number} tileX
   * @param {number} tileZ
   * @returns {number} Tile type constant
   */
  getTileAt(tileX, tileZ) {
    if (tileZ >= 0 && tileZ < MAP_H && tileX >= 0 && tileX < MAP_W) {
      return this.tiles[tileZ][tileX];
    }
    return TILES.WALL;
  }

  /**
   * Get the map dimensions in world units
   * @returns {{ width: number, height: number }}
   */
  getWorldSize() {
    return {
      width: MAP_W * TILE,
      height: MAP_H * TILE,
    };
  }

  /**
   * Get the area display name for a given world position
   * @param {number} worldX
   * @param {number} worldZ
   * @returns {string} Human-readable area name
   */
  getAreaAt(worldX, worldZ) {
    const tile = this.worldToTile(worldX, worldZ);
    for (const [key, area] of Object.entries(VILLAGE_AREAS)) {
      if (
        tile.x >= area.x && tile.x < area.x + area.w &&
        tile.z >= area.z && tile.z < area.z + area.h
      ) {
        return area.name;
      }
    }
    return 'Village Outskirts';
  }
}
