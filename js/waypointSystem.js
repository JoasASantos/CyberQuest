import * as THREE from 'three';

export class WaypointSystem {
  constructor() {
    this.arrow = null;
    this.targetPosition = null;
    this.scene = null;
    this.enabled = false;
  }

  init(scene) {
    this.scene = scene;
    this._createArrow();
  }

  _createArrow() {
    this.arrow = new THREE.Group();

    // Main cone pointing downward
    const coneGeo = new THREE.ConeGeometry(0.5, 1.2, 4);
    const coneMat = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      emissive: 0x00ff88,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.85,
    });
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.rotation.x = Math.PI; // Point downward
    this.arrow.add(cone);

    // Small glowing ring at the base
    const ringGeo = new THREE.TorusGeometry(0.6, 0.08, 8, 16);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      emissive: 0x00ff88,
      emissiveIntensity: 1.0,
      transparent: true,
      opacity: 0.6,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.7;
    this.arrow.add(ring);

    this.arrow.visible = false;
    this.scene.add(this.arrow);
  }

  setTarget(worldX, worldZ) {
    this.targetPosition = { x: worldX, z: worldZ };
    this.enabled = true;
    this.arrow.visible = true;
  }

  clear() {
    this.enabled = false;
    this.arrow.visible = false;
    this.targetPosition = null;
  }

  update(elapsed) {
    if (!this.enabled || !this.targetPosition || !this.arrow) return;

    // Position arrow above target with bobbing
    this.arrow.position.set(
      this.targetPosition.x,
      5 + Math.sin(elapsed * 3) * 0.5,
      this.targetPosition.z
    );

    // Rotate slowly
    this.arrow.rotation.y = elapsed * 2;
  }

  isEnabled() {
    return this.enabled;
  }
}
