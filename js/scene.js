// ============================================
// CyberQuest - Scene Setup (Enhanced)
// Three.js scene with post-processing bloom
// ============================================

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const FOG_COLOR = 0x1a1a2e;

export class SceneManager {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.composer = null;
    this.directionalLight = null;
    this.cameraOffset = new THREE.Vector3(0, 16, 12);
    this.cameraLookOffset = new THREE.Vector3(0, 0, -2);
    this.cameraSmoothness = 0.08;
    this.cameraDistanceMultiplier = 1.0;
  }

  init(canvas) {
    // Renderer
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.setClearColor(FOG_COLOR);

    // Scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(FOG_COLOR, 35, 90);
    this.scene.background = new THREE.Color(FOG_COLOR);

    // Camera
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 300);
    this.camera.position.copy(this.cameraOffset);
    this.camera.lookAt(0, 0, 0);

    // Lighting
    this._setupLighting();

    // Post-processing (subtle bloom for neon/cyberpunk feel)
    this._setupPostProcessing();

    window.addEventListener('resize', () => this._onResize());
  }

  _setupLighting() {
    const ambient = new THREE.AmbientLight(0x404060, 0.6);
    this.scene.add(ambient);

    this.directionalLight = new THREE.DirectionalLight(0xffeedd, 1.0);
    this.directionalLight.position.set(20, 30, 15);
    this.directionalLight.castShadow = true;
    this.directionalLight.shadow.mapSize.set(2048, 2048);
    this.directionalLight.shadow.camera.near = 1;
    this.directionalLight.shadow.camera.far = 100;
    this.directionalLight.shadow.camera.left = -50;
    this.directionalLight.shadow.camera.right = 50;
    this.directionalLight.shadow.camera.top = 50;
    this.directionalLight.shadow.camera.bottom = -50;
    this.directionalLight.shadow.bias = -0.001;
    this.scene.add(this.directionalLight);

    const hemi = new THREE.HemisphereLight(0x8888cc, 0x446644, 0.3);
    this.scene.add(hemi);
  }

  _setupPostProcessing() {
    this.composer = new EffectComposer(this.renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    const bloom = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.3,  // strength (subtle)
      0.4,  // radius
      0.85  // threshold
    );
    this.composer.addPass(bloom);
  }

  setCameraDistance(multiplier) {
    this.cameraDistanceMultiplier = multiplier;
  }

  updateCamera(targetPosition, delta) {
    if (!targetPosition) return;
    const offset = this.cameraOffset.clone().multiplyScalar(this.cameraDistanceMultiplier);
    const desiredPos = targetPosition.clone().add(offset);
    const lookTarget = targetPosition.clone().add(this.cameraLookOffset);
    this.camera.position.lerp(desiredPos, this.cameraSmoothness);
    this.camera.lookAt(lookTarget);

    this.directionalLight.position.set(targetPosition.x + 20, 30, targetPosition.z + 15);
    this.directionalLight.target.position.copy(targetPosition);
    this.directionalLight.target.updateMatrixWorld();
  }

  /** Use when entering interiors (closer camera) */
  setInteriorMode(enabled) {
    if (enabled) {
      this.cameraOffset.set(0, 10, 8);
      this.scene.fog.near = 15;
      this.scene.fog.far = 40;
    } else {
      this.cameraOffset.set(0, 16, 12);
      this.scene.fog.near = 35;
      this.scene.fog.far = 90;
    }
  }

  _onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.composer?.setSize(window.innerWidth, window.innerHeight);
  }

  render() {
    if (this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  /**
   * Set graphics quality preset
   * @param {'high'|'medium'|'low'} quality
   */
  setGraphicsQuality(quality) {
    switch (quality) {
      case 'high':
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.directionalLight.shadow.mapSize.set(2048, 2048);
        this.scene.fog.far = 90;
        if (!this.composer) this._setupPostProcessing();
        break;
      case 'medium':
        this.renderer.setPixelRatio(1);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.BasicShadowMap;
        this.directionalLight.shadow.mapSize.set(1024, 1024);
        this.scene.fog.far = 70;
        this.composer = null; // Disable bloom
        break;
      case 'low':
        this.renderer.setPixelRatio(1);
        this.renderer.shadowMap.enabled = false;
        this.scene.fog.far = 50;
        this.composer = null; // Disable bloom
        break;
    }
    this.directionalLight.shadow.map?.dispose();
    this.directionalLight.shadow.map = null;
  }

  add(object) { this.scene.add(object); }
  remove(object) { this.scene.remove(object); }
}
