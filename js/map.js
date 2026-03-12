// ============================================
// CyberQuest - Map Module
// Procedural tile-based world generation
// Creates the game world with distinct themed areas
// Expanded 60x60 grid with 12 areas
// Proper city grid layout with roads, sidewalks, and gate
// ============================================

import * as THREE from 'three';
import { MAP_CONFIG, BUILDINGS, AREAS, GATE } from './data/gameData.js';

const { width: MAP_W, height: MAP_H, tileSize: TILE, TILES } = MAP_CONFIG;

// Seeded random number generator for deterministic placement
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Shared materials (created once, reused everywhere)
const SHARED_MATERIALS = {
  path: new THREE.MeshStandardMaterial({ color: 0xc9b58a, roughness: 0.95 }),
  darkPath: new THREE.MeshStandardMaterial({ color: 0x554466, roughness: 0.9 }),
  sidewalk: new THREE.MeshStandardMaterial({ color: 0x999999, roughness: 0.85 }),
  flowerBase: new THREE.MeshStandardMaterial({ color: 0x55aa55, roughness: 0.9 }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x6B4226, roughness: 0.9 }),
  window: new THREE.MeshStandardMaterial({
    color: 0xaaccff,
    emissive: 0x446688,
    emissiveIntensity: 0.5,
  }),
  door: new THREE.MeshStandardMaterial({ color: 0x8B4513 }),
  doorMat: new THREE.MeshStandardMaterial({
    color: 0x44ff88,
    emissive: 0x22cc66,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.85,
  }),
  water: new THREE.MeshStandardMaterial({
    color: 0x2288cc,
    transparent: true,
    opacity: 0.7,
    roughness: 0.2,
    metalness: 0.3,
  }),
  stone: new THREE.MeshStandardMaterial({ color: 0x888899, roughness: 0.5 }),
  stoneDark: new THREE.MeshStandardMaterial({ color: 0x777788 }),
  stoneTop: new THREE.MeshStandardMaterial({ color: 0x99aacc, emissive: 0x224466, emissiveIntensity: 0.3 }),
  signPost: new THREE.MeshStandardMaterial({ color: 0x8B4513 }),
  signBoard: new THREE.MeshStandardMaterial({ color: 0xDEB887 }),
  lampPole: new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.5 }),
  lampBulb: new THREE.MeshStandardMaterial({
    color: 0xffee88,
    emissive: 0xffcc44,
    emissiveIntensity: 1.0,
  }),
  bench: new THREE.MeshStandardMaterial({ color: 0x8B6914, roughness: 0.8 }),
  benchLeg: new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.4 }),
  boundary: new THREE.MeshStandardMaterial({ color: 0x556655, roughness: 0.9 }),
  gatePillar: new THREE.MeshStandardMaterial({ color: 0x888899, roughness: 0.5 }),
  gateBeam: new THREE.MeshStandardMaterial({ color: 0x777788, roughness: 0.5 }),
  gatePortal: new THREE.MeshStandardMaterial({
    color: 0x00ff66,
    emissive: 0x00ff44,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
  }),
};

// Shared geometries
const SHARED_GEOS = {
  tilePlane: new THREE.PlaneGeometry(TILE, TILE),
  flowerSphere: new THREE.SphereGeometry(0.08, 6, 6),
  windowPlane: new THREE.PlaneGeometry(0.5, 0.5),
  doorPlane: new THREE.PlaneGeometry(0.8, 1.2),
  doorMatPlane: new THREE.PlaneGeometry(1.0, 0.6),
  signPostCyl: new THREE.CylinderGeometry(0.06, 0.06, 1.2, 6),
  signBoardBox: new THREE.BoxGeometry(1.2, 0.4, 0.08),
  lampPoleCyl: new THREE.CylinderGeometry(0.05, 0.08, 3, 6),
  lampBulbSphere: new THREE.SphereGeometry(0.15, 8, 8),
  waterPlane: new THREE.PlaneGeometry(TILE, TILE, 4, 4),
};

/**
 * GameMap - Generates and manages the tile-based game world
 * Creates a 60x60 tile grid with buildings, trees, paths, water features,
 * and distinct themed areas (office, training center, residential, etc.)
 */
export class GameMap {
  constructor() {
    this.tiles = [];        // 2D array of tile types
    this.group = null;      // THREE.Group containing all map meshes
    this.treePositions = []; // For minimap rendering
    this.waterTiles = [];    // Animated water tiles
  }

  /**
   * Initialize and generate the entire game map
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
    this._createDecorations();

    // Step 8: Create map boundary walls
    this._createBoundaries(collisionSystem);

    // Step 9: Create the city gate
    this._createGate(collisionSystem);

    scene.add(this.group);
  }

  /**
   * Generate the 2D tile array defining the map layout
   * Creates a proper city grid with main and secondary roads,
   * sidewalks, town square, and building floors.
   */
  _generateTiles() {
    // Initialize all tiles as grass
    this.tiles = Array.from({ length: MAP_H }, () =>
      Array.from({ length: MAP_W }, () => TILES.GRASS)
    );

    // ==============================
    // Road network - City grid system
    // ==============================

    // --- Main North-South road (x=29-30) ---
    this._fillTiles(29, 2, 2, MAP_H - 4, TILES.PATH);

    // --- Main East-West road (z=29-30) ---
    this._fillTiles(2, 29, MAP_W - 4, 2, TILES.PATH);

    // --- Secondary North-South road at x=13-14 ---
    this._fillTiles(13, 2, 2, MAP_H - 4, TILES.PATH);

    // --- Secondary North-South road at x=44-45 ---
    this._fillTiles(44, 2, 2, MAP_H - 4, TILES.PATH);

    // --- Secondary East-West road at z=13-14 ---
    this._fillTiles(2, 13, MAP_W - 4, 2, TILES.PATH);

    // --- Secondary East-West road at z=44-45 ---
    this._fillTiles(2, 44, MAP_W - 4, 2, TILES.PATH);

    // --- Northern connector road at z=5-6 (connects data center area) ---
    this._fillTiles(13, 5, 34, 2, TILES.PATH);

    // --- Southern area road at z=55-56 ---
    this._fillTiles(13, 55, 32, 2, TILES.PATH);

    // ==============================
    // Sidewalks along all roads (1 tile wide on each side)
    // ==============================

    // Main N-S road (x=29-30) sidewalks
    this._fillTiles(28, 2, 1, MAP_H - 4, TILES.SIDEWALK);
    this._fillTiles(31, 2, 1, MAP_H - 4, TILES.SIDEWALK);

    // Main E-W road (z=29-30) sidewalks
    this._fillTiles(2, 28, MAP_W - 4, 1, TILES.SIDEWALK);
    this._fillTiles(2, 31, MAP_W - 4, 1, TILES.SIDEWALK);

    // Secondary N-S road (x=13-14) sidewalks
    this._fillTiles(12, 2, 1, MAP_H - 4, TILES.SIDEWALK);
    this._fillTiles(15, 2, 1, MAP_H - 4, TILES.SIDEWALK);

    // Secondary N-S road (x=44-45) sidewalks
    this._fillTiles(43, 2, 1, MAP_H - 4, TILES.SIDEWALK);
    this._fillTiles(46, 2, 1, MAP_H - 4, TILES.SIDEWALK);

    // Secondary E-W road (z=13-14) sidewalks
    this._fillTiles(2, 12, MAP_W - 4, 1, TILES.SIDEWALK);
    this._fillTiles(2, 15, MAP_W - 4, 1, TILES.SIDEWALK);

    // Secondary E-W road (z=44-45) sidewalks
    this._fillTiles(2, 43, MAP_W - 4, 1, TILES.SIDEWALK);
    this._fillTiles(2, 46, MAP_W - 4, 1, TILES.SIDEWALK);

    // Northern connector (z=5-6) sidewalks
    this._fillTiles(13, 4, 34, 1, TILES.SIDEWALK);
    this._fillTiles(13, 7, 34, 1, TILES.SIDEWALK);

    // Southern area (z=55-56) sidewalks
    this._fillTiles(13, 54, 32, 1, TILES.SIDEWALK);
    this._fillTiles(13, 57, 32, 1, TILES.SIDEWALK);

    // ==============================
    // Town Square paved area (center, 26-34 x 26-34)
    // ==============================
    this._fillTiles(26, 26, 9, 9, TILES.PATH);

    // Fountain water in town square center
    this._fillTiles(29, 29, 2, 2, TILES.WATER);

    // ==============================
    // Connecting paths from road grid to areas
    // ==============================

    // Data Center connector (from z=7 path south sidewalk, north along x=29 already covered)
    // Horizontal branch to data center at z=5
    this._fillTiles(24, 5, 5, 2, TILES.PATH);

    // Server room connector
    this._fillTiles(36, 5, 5, 2, TILES.PATH);

    // Training Center connector (from x=13 road east to training center)
    this._fillTiles(10, 10, 3, 2, TILES.PATH);

    // University connector (from x=13 road west at z=20)
    this._fillTiles(4, 20, 9, 2, TILES.PATH);

    // Office District connector (from z=13 road south to office at x=42-50)
    this._fillTiles(42, 9, 2, 4, TILES.PATH);
    this._fillTiles(46, 9, 2, 4, TILES.PATH);

    // Police Station connector (from x=44 road east at z=25)
    this._fillTiles(46, 24, 4, 2, TILES.PATH);

    // Residential connector (from z=44 road south at x=25-33)
    this._fillTiles(25, 46, 2, 3, TILES.PATH);
    this._fillTiles(31, 46, 2, 3, TILES.PATH);

    // Hospital connector (from z=55 road to hospital)
    this._fillTiles(26, 55, 2, 2, TILES.PATH);

    // Marketplace connector (from x=13 road west at z=46)
    this._fillTiles(8, 46, 5, 2, TILES.PATH);

    // Digital Forest path (from x=13 road west at z=33)
    this._fillTiles(6, 33, 7, 2, TILES.PATH);
    // Vertical path inside forest
    this._fillTiles(8, 28, 2, 5, TILES.PATH);

    // Dark Alley connector (from x=44 road east at z=40)
    this._fillTiles(46, 40, 4, 2, TILES.PATH);

    // Dark alley internal paths (narrow, winding)
    this._fillTiles(45, 42, 1, 6, TILES.DARK_PATH);
    this._fillTiles(46, 44, 5, 1, TILES.DARK_PATH);
    this._fillTiles(50, 40, 1, 5, TILES.DARK_PATH);
    this._fillTiles(47, 46, 4, 1, TILES.DARK_PATH);
    this._fillTiles(48, 43, 1, 3, TILES.DARK_PATH);

    // Training Center to University link
    this._fillTiles(10, 18, 2, 4, TILES.PATH);

    // Marketplace to Residential link (at z=47)
    this._fillTiles(16, 47, 9, 2, TILES.PATH);

    // Data Center to Server Room link (at z=4)
    this._fillTiles(34, 4, 2, 2, TILES.PATH);

    // Small pond in Digital Forest
    this._fillTiles(10, 35, 3, 2, TILES.WATER);
    this._fillTiles(9, 36, 2, 2, TILES.WATER);

    // Stream near hospital (z~53)
    this._fillTiles(22, 53, 14, 1, TILES.WATER);

    // ==============================
    // Gate area - path through the north wall
    // ==============================
    this._fillTiles(28, 0, 4, 3, TILES.PATH);

    // ==============================
    // Building floors
    // ==============================
    for (const b of BUILDINGS) {
      this._fillTiles(b.x, b.z, b.w, b.d, TILES.BUILDING_FLOOR);
    }

    // ==============================
    // Flower patches
    // ==============================
    // Residential area flowers
    this._fillTiles(27, 48, 1, 1, TILES.FLOWER);
    this._fillTiles(33, 46, 1, 1, TILES.FLOWER);
    this._fillTiles(25, 52, 1, 1, TILES.FLOWER);
    this._fillTiles(31, 51, 1, 1, TILES.FLOWER);

    // Town square garden patches
    this._fillTiles(25, 26, 1, 1, TILES.FLOWER);
    this._fillTiles(34, 26, 1, 1, TILES.FLOWER);
    this._fillTiles(25, 33, 1, 1, TILES.FLOWER);
    this._fillTiles(34, 33, 1, 1, TILES.FLOWER);

    // University garden
    this._fillTiles(5, 26, 1, 1, TILES.FLOWER);
    this._fillTiles(10, 20, 1, 1, TILES.FLOWER);

    // Hospital garden
    this._fillTiles(34, 56, 1, 1, TILES.FLOWER);
    this._fillTiles(23, 57, 1, 1, TILES.FLOWER);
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

  /**
   * Create the ground plane mesh
   */
  _createGround() {
    const geo = new THREE.PlaneGeometry(MAP_W * TILE, MAP_H * TILE);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x3a7d44,
      roughness: 0.9,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(geo, mat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set((MAP_W * TILE) / 2 - TILE / 2, -0.01, (MAP_H * TILE) / 2 - TILE / 2);
    ground.receiveShadow = true;
    this.group.add(ground);
  }

  /**
   * Create visual representations for each tile type
   */
  _createTileVisuals() {
    const pathTiles = [];
    const darkPathTiles = [];
    const sidewalkTiles = [];
    const flowerTiles = [];

    for (let z = 0; z < MAP_H; z++) {
      for (let x = 0; x < MAP_W; x++) {
        const tile = this.tiles[z][x];
        const wx = x * TILE;
        const wz = z * TILE;

        if (tile === TILES.PATH) pathTiles.push({ x: wx, z: wz });
        else if (tile === TILES.DARK_PATH) darkPathTiles.push({ x: wx, z: wz });
        else if (tile === TILES.SIDEWALK) sidewalkTiles.push({ x: wx, z: wz });
        else if (tile === TILES.FLOWER) flowerTiles.push({ x: wx, z: wz });
      }
    }

    // Path tiles using InstancedMesh
    if (pathTiles.length > 0) {
      const pathMesh = new THREE.InstancedMesh(SHARED_GEOS.tilePlane, SHARED_MATERIALS.path, pathTiles.length);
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

    // Dark path tiles using InstancedMesh
    if (darkPathTiles.length > 0) {
      const darkMesh = new THREE.InstancedMesh(SHARED_GEOS.tilePlane, SHARED_MATERIALS.darkPath, darkPathTiles.length);
      darkMesh.receiveShadow = true;

      const dummy = new THREE.Object3D();
      darkPathTiles.forEach((t, i) => {
        dummy.position.set(t.x, 0.01, t.z);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.updateMatrix();
        darkMesh.setMatrixAt(i, dummy.matrix);
      });
      darkMesh.instanceMatrix.needsUpdate = true;
      this.group.add(darkMesh);
    }

    // Sidewalk tiles using InstancedMesh
    if (sidewalkTiles.length > 0) {
      const sidewalkMesh = new THREE.InstancedMesh(SHARED_GEOS.tilePlane, SHARED_MATERIALS.sidewalk, sidewalkTiles.length);
      sidewalkMesh.receiveShadow = true;

      const dummy = new THREE.Object3D();
      sidewalkTiles.forEach((t, i) => {
        dummy.position.set(t.x, 0.01, t.z);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.updateMatrix();
        sidewalkMesh.setMatrixAt(i, dummy.matrix);
      });
      sidewalkMesh.instanceMatrix.needsUpdate = true;
      this.group.add(sidewalkMesh);
    }

    // Flower tiles
    const rng = seededRandom(42);
    const flowerColors = [0xff6688, 0xffaa44, 0xff44aa, 0xffff44, 0x88ccff];

    flowerTiles.forEach(t => {
      // Grass base
      const plane = new THREE.Mesh(SHARED_GEOS.tilePlane, SHARED_MATERIALS.flowerBase);
      plane.rotation.x = -Math.PI / 2;
      plane.position.set(t.x, 0.01, t.z);
      this.group.add(plane);

      // Small flower dots
      for (let i = 0; i < 6; i++) {
        const colorIdx = Math.floor(rng() * flowerColors.length);
        const flowerMat = new THREE.MeshStandardMaterial({ color: flowerColors[colorIdx] });
        const flower = new THREE.Mesh(SHARED_GEOS.flowerSphere, flowerMat);
        flower.position.set(
          t.x + (rng() - 0.5) * 1.5,
          0.1,
          t.z + (rng() - 0.5) * 1.5
        );
        this.group.add(flower);
      }
    });
  }

  /**
   * Create 3D building meshes from BUILDINGS data
   */
  _createBuildings(collisionSystem) {
    for (const b of BUILDINGS) {
      const bGroup = new THREE.Group();

      // World position (tile coords to world coords)
      const wx = b.x * TILE + (b.w * TILE) / 2 - TILE / 2;
      const wz = b.z * TILE + (b.d * TILE) / 2 - TILE / 2;

      // Main building body
      const bodyGeo = new THREE.BoxGeometry(b.w * TILE - 0.2, b.h, b.d * TILE - 0.2);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: b.color,
        roughness: 0.7,
        metalness: 0.1,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = b.h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      bGroup.add(body);

      // Roof (slightly larger, darker)
      const roofGeo = new THREE.BoxGeometry(b.w * TILE + 0.2, 0.3, b.d * TILE + 0.2);
      const roofColor = new THREE.Color(b.color).multiplyScalar(0.7);
      const roofMat = new THREE.MeshStandardMaterial({
        color: roofColor,
        roughness: 0.6,
      });
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.position.y = b.h + 0.15;
      roof.castShadow = true;
      bGroup.add(roof);

      // Windows (small bright rectangles on front face)
      const windowRows = Math.floor(b.h / 1.5);
      const windowCols = Math.floor(b.w * TILE / 1.5);

      for (let row = 0; row < windowRows; row++) {
        for (let col = 0; col < windowCols; col++) {
          const win = new THREE.Mesh(SHARED_GEOS.windowPlane, SHARED_MATERIALS.window);
          win.position.set(
            -b.w * TILE / 2 + 0.75 + col * 1.5,
            1 + row * 1.5,
            b.d * TILE / 2 - 0.09
          );
          bGroup.add(win);
        }
      }

      // Door on front face
      const door = new THREE.Mesh(SHARED_GEOS.doorPlane, SHARED_MATERIALS.door);
      door.position.set(0, 0.6, b.d * TILE / 2 - 0.08);
      bGroup.add(door);

      // Enterable buildings get a glowing green door mat
      if (b.enterable) {
        const mat = new THREE.Mesh(SHARED_GEOS.doorMatPlane, SHARED_MATERIALS.doorMat);
        mat.rotation.x = -Math.PI / 2;
        mat.position.set(0, 0.02, b.d * TILE / 2 + 0.32);
        bGroup.add(mat);
      }

      bGroup.position.set(wx, 0, wz);
      this.group.add(bGroup);

      // Add collision box for building
      collisionSystem.addCollider(
        wx, wz,
        b.w * TILE + 0.4,
        b.d * TILE + 0.4,
        b.label,
        'building',
        b.interiorId || null
      );
    }
  }

  /**
   * Create low-poly trees throughout the map
   */
  _createTrees(collisionSystem) {
    const treePositions = [];
    const rng = seededRandom(1337);

    // Border trees (around map edges)
    for (let i = 0; i < MAP_W; i += 2) {
      treePositions.push({ x: i, z: 0 });
      treePositions.push({ x: i, z: 1 });
      treePositions.push({ x: i, z: MAP_H - 1 });
      treePositions.push({ x: i, z: MAP_H - 2 });
    }
    for (let j = 2; j < MAP_H - 2; j += 2) {
      treePositions.push({ x: 0, z: j });
      treePositions.push({ x: 1, z: j });
      treePositions.push({ x: MAP_W - 1, z: j });
      treePositions.push({ x: MAP_W - 2, z: j });
    }

    // Digital Forest trees (dense cluster)
    // Area: x:6, z:28, w:12, h:14
    for (let z = 28; z < 42; z++) {
      for (let x = 6; x < 18; x++) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.5) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Scattered trees in other grass areas
    for (let z = 3; z < MAP_H - 3; z += 3) {
      for (let x = 3; x < MAP_W - 3; x += 3) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.12) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Extra trees around university area for a campus feel
    for (let z = 16; z < 26; z += 2) {
      for (let x = 2; x < 12; x += 2) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.25) {
            treePositions.push({ x, z });
          }
        }
      }
    }

    // Extra trees near hospital for a garden feel
    for (let z = 54; z < 59; z += 2) {
      for (let x = 20; x < 38; x += 3) {
        if (this.tiles[z] && this.tiles[z][x] === TILES.GRASS) {
          if (rng() < 0.2) {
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
      collisionSystem.addCollider(wx, wz, 0.8, 0.8, 'tree', 'tree');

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
    const trunkGeo = new THREE.CylinderGeometry(0.15 * scale, 0.2 * scale, 1.5 * scale, 6);
    const trunk = new THREE.Mesh(trunkGeo, SHARED_MATERIALS.trunk);
    trunk.position.y = 0.75 * scale;
    trunk.castShadow = true;
    tree.add(trunk);

    // Foliage (stacked cones for low-poly look)
    const foliageMat = new THREE.MeshStandardMaterial({ color: treeGreen, roughness: 0.8 });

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

  /**
   * Create animated water features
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

  /**
   * Create decorative elements (lampposts, benches, signs, fountain)
   */
  _createDecorations() {
    // ==============================
    // Town Square Fountain (over the water tiles at 29,29)
    // ==============================
    const fountain = new THREE.Group();

    // Base
    const fBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.8, 2, 0.5, 8),
      SHARED_MATERIALS.stone
    );
    fBase.position.y = 0.25;
    fBase.castShadow = true;
    fountain.add(fBase);

    // Center pillar
    const fPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.4, 2, 8),
      SHARED_MATERIALS.stoneDark
    );
    fPillar.position.y = 1.5;
    fPillar.castShadow = true;
    fountain.add(fPillar);

    // Top sphere
    const fTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 8, 8),
      SHARED_MATERIALS.stoneTop
    );
    fTop.position.y = 2.7;
    fountain.add(fTop);

    fountain.position.set(29 * TILE + TILE / 2, 0, 29 * TILE + TILE / 2);
    this.group.add(fountain);

    // ==============================
    // Area Signs
    // ==============================
    const signPositions = [
      { x: 25, z: 24 },   // Town Square
      { x: 40, z: 17 },   // Office District
      { x: 8, z: 7 },     // Training Center
      { x: 24, z: 43 },   // Residential
      { x: 6, z: 27 },    // Digital Forest
      { x: 44, z: 37 },   // Dark Alley
      { x: 24, z: 1 },    // Data Center
      { x: 44, z: 21 },   // Police Station
      { x: 6, z: 43 },    // Marketplace
      { x: 4, z: 17 },    // University
      { x: 24, z: 53 },   // Hospital
      { x: 36, z: 1 },    // Server Room
    ];

    signPositions.forEach(s => {
      const sign = this._createSign(s.x * TILE, s.z * TILE);
      this.group.add(sign);
    });

    // ==============================
    // Lampposts along main paths and key areas
    // ==============================
    const lampPositions = [
      // Town square corners
      { x: 26, z: 26 }, { x: 33, z: 26 },
      { x: 26, z: 33 }, { x: 33, z: 33 },
      // Main horizontal road
      { x: 10, z: 28 }, { x: 18, z: 28 },
      { x: 38, z: 28 }, { x: 46, z: 28 },
      { x: 54, z: 28 },
      // Main vertical road
      { x: 28, z: 10 }, { x: 28, z: 18 },
      { x: 28, z: 38 }, { x: 28, z: 46 },
      { x: 28, z: 52 },
      // Secondary road intersections
      { x: 12, z: 12 }, { x: 12, z: 43 },
      { x: 43, z: 12 }, { x: 43, z: 43 },
      // Office area
      { x: 42, z: 8 }, { x: 50, z: 8 },
      // Training center
      { x: 8, z: 11 }, { x: 16, z: 11 },
      // Residential
      { x: 25, z: 47 }, { x: 33, z: 47 },
      // Police station
      { x: 44, z: 24 }, { x: 52, z: 24 },
      // Dark alley (dim)
      { x: 44, z: 42 }, { x: 50, z: 46 },
      // Hospital
      { x: 25, z: 55 }, { x: 33, z: 55 },
      // Marketplace
      { x: 6, z: 46 }, { x: 14, z: 46 },
      // University
      { x: 4, z: 20 }, { x: 10, z: 20 },
      // Gate area
      { x: 27, z: 2 }, { x: 32, z: 2 },
    ];

    lampPositions.forEach(l => {
      const lamp = this._createLamppost(l.x * TILE, l.z * TILE);
      this.group.add(lamp);
    });

    // ==============================
    // Benches (near paths and areas of interest)
    // ==============================
    const benchPositions = [
      { x: 27, z: 27, rot: 0 },
      { x: 31, z: 27, rot: 0 },
      { x: 27, z: 32, rot: Math.PI },
      { x: 31, z: 32, rot: Math.PI },
      { x: 26, z: 47, rot: 0 },
      { x: 30, z: 47, rot: 0 },
      { x: 7, z: 20, rot: Math.PI / 2 },
      { x: 46, z: 25, rot: -Math.PI / 2 },
    ];

    benchPositions.forEach(bp => {
      const bench = this._createBench(bp.x * TILE, bp.z * TILE, bp.rot);
      this.group.add(bench);
    });
  }

  /**
   * Create a simple directional sign post
   */
  _createSign(x, z) {
    const sign = new THREE.Group();
    // Post
    const post = new THREE.Mesh(SHARED_GEOS.signPostCyl, SHARED_MATERIALS.signPost);
    post.position.y = 0.6;
    sign.add(post);
    // Board
    const board = new THREE.Mesh(SHARED_GEOS.signBoardBox, SHARED_MATERIALS.signBoard);
    board.position.y = 1.3;
    board.castShadow = true;
    sign.add(board);

    sign.position.set(x, 0, z);
    return sign;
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
   * Create a bench
   */
  _createBench(x, z, rotation) {
    const bench = new THREE.Group();
    // Seat
    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.1, 0.5),
      SHARED_MATERIALS.bench
    );
    seat.position.y = 0.45;
    bench.add(seat);
    // Backrest
    const back = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.5, 0.08),
      SHARED_MATERIALS.bench
    );
    back.position.set(0, 0.7, -0.2);
    bench.add(back);
    // Legs
    for (const lx of [-0.6, 0.6]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.45, 0.4),
        SHARED_MATERIALS.benchLeg
      );
      leg.position.set(lx, 0.225, 0);
      bench.add(leg);
    }

    bench.rotation.y = rotation || 0;
    bench.position.set(x, 0, z);
    return bench;
  }

  /**
   * Create invisible boundary walls around the map,
   * with a gap in the north wall for the gate.
   */
  _createBoundaries(collisionSystem) {
    const mapWidth = MAP_W * TILE;
    const mapHeight = MAP_H * TILE;
    const wallThickness = 2;

    // Gate opening in world coordinates
    const gateLeftEdge = GATE.pillarLeft * TILE - TILE / 2;   // left edge of left pillar
    const gateRightEdge = GATE.pillarRight * TILE + TILE / 2; // right edge of right pillar

    // North wall - LEFT segment (from west edge to left pillar)
    collisionSystem.addBounds(
      -wallThickness, -wallThickness,
      gateLeftEdge, 0,
      'north_wall_left', 'boundary'
    );

    // North wall - RIGHT segment (from right pillar to east edge)
    collisionSystem.addBounds(
      gateRightEdge, -wallThickness,
      mapWidth + wallThickness, 0,
      'north_wall_right', 'boundary'
    );

    // South wall
    collisionSystem.addBounds(-wallThickness, mapHeight, mapWidth + wallThickness, mapHeight + wallThickness, 'south_wall', 'boundary');
    // West wall
    collisionSystem.addBounds(-wallThickness, -wallThickness, 0, mapHeight + wallThickness, 'west_wall', 'boundary');
    // East wall
    collisionSystem.addBounds(mapWidth, -wallThickness, mapWidth + wallThickness, mapHeight + wallThickness, 'east_wall', 'boundary');
  }

  /**
   * Create a gate structure at the north wall center.
   * Two stone pillars with an arch beam and a glowing green portal.
   * @param {import('./collisionSystem.js').CollisionSystem} collisionSystem
   */
  _createGate(collisionSystem) {
    const gateGroup = new THREE.Group();

    // Pillar dimensions
    const pillarWidth = 1;
    const pillarHeight = 4;
    const pillarDepth = 1;

    // Left pillar world position
    const leftPillarX = GATE.pillarLeft * TILE;
    const leftPillarZ = 1 * TILE;

    // Right pillar world position
    const rightPillarX = GATE.pillarRight * TILE;
    const rightPillarZ = 1 * TILE;

    // Left pillar mesh
    const pillarGeo = new THREE.BoxGeometry(pillarWidth, pillarHeight, pillarDepth);
    const leftPillar = new THREE.Mesh(pillarGeo, SHARED_MATERIALS.gatePillar);
    leftPillar.position.set(leftPillarX, pillarHeight / 2, leftPillarZ);
    leftPillar.castShadow = true;
    gateGroup.add(leftPillar);

    // Right pillar mesh
    const rightPillar = new THREE.Mesh(pillarGeo, SHARED_MATERIALS.gatePillar);
    rightPillar.position.set(rightPillarX, pillarHeight / 2, rightPillarZ);
    rightPillar.castShadow = true;
    gateGroup.add(rightPillar);

    // Arch beam connecting pillars at top
    const beamWidth = rightPillarX - leftPillarX + pillarWidth;
    const beamGeo = new THREE.BoxGeometry(beamWidth, 0.5, pillarDepth);
    const beam = new THREE.Mesh(beamGeo, SHARED_MATERIALS.gateBeam);
    beam.position.set(
      (leftPillarX + rightPillarX) / 2,
      pillarHeight + 0.25,
      leftPillarZ
    );
    beam.castShadow = true;
    gateGroup.add(beam);

    // Glowing green portal plane between pillars
    const portalWidth = rightPillarX - leftPillarX - pillarWidth;
    const portalHeight = pillarHeight;
    const portalGeo = new THREE.PlaneGeometry(portalWidth, portalHeight);
    const portal = new THREE.Mesh(portalGeo, SHARED_MATERIALS.gatePortal);
    portal.position.set(
      (leftPillarX + rightPillarX) / 2,
      portalHeight / 2,
      leftPillarZ
    );
    gateGroup.add(portal);

    // Point light for gate glow
    const gateLight = new THREE.PointLight(0x00ff66, 0.8, 10);
    gateLight.position.set(
      (leftPillarX + rightPillarX) / 2,
      pillarHeight / 2,
      leftPillarZ
    );
    gateGroup.add(gateLight);

    this.group.add(gateGroup);

    // Collision on pillars only (not the opening)
    collisionSystem.addCollider(
      leftPillarX, leftPillarZ,
      pillarWidth + 0.2, pillarDepth + 0.2,
      'gate_pillar_left', 'static'
    );
    collisionSystem.addCollider(
      rightPillarX, rightPillarZ,
      pillarWidth + 0.2, pillarDepth + 0.2,
      'gate_pillar_right', 'static'
    );
  }

  /**
   * Get an array of {x, z} world coordinates for all PATH and SIDEWALK tiles.
   * Used by the pedestrian system.
   * @returns {Array<{x: number, z: number}>}
   */
  getPathTiles() {
    const result = [];
    for (let z = 0; z < MAP_H; z++) {
      for (let x = 0; x < MAP_W; x++) {
        const tile = this.tiles[z][x];
        if (tile === TILES.PATH || tile === TILES.SIDEWALK) {
          result.push({
            x: x * TILE,
            z: z * TILE,
          });
        }
      }
    }
    return result;
  }

  /**
   * Update animated elements (water ripple)
   * @param {number} elapsed - Total elapsed time
   */
  update(elapsed) {
    // Animate water tiles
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
    for (const [key, area] of Object.entries(AREAS)) {
      if (tile.x >= area.x && tile.x < area.x + area.w &&
          tile.z >= area.z && tile.z < area.z + area.h) {
        return area.name;
      }
    }
    return 'Wilderness';
  }

  /**
   * Get the area key (e.g. 'TOWN_SQUARE') for a given world position.
   * Used for music switching and area-based logic.
   * @param {number} worldX
   * @param {number} worldZ
   * @returns {string|null} Area key string, or null if in wilderness
   */
  getAreaKeyAt(worldX, worldZ) {
    const tile = this.worldToTile(worldX, worldZ);
    for (const [key, area] of Object.entries(AREAS)) {
      if (tile.x >= area.x && tile.x < area.x + area.w &&
          tile.z >= area.z && tile.z < area.z + area.h) {
        return key;
      }
    }
    return null;
  }
}
