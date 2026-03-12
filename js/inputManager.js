// ============================================
// CyberQuest - Input Manager Module
// Handles keyboard input with action binding
// ============================================

/**
 * InputManager - Centralized keyboard input handling
 * Supports key state tracking (down, just pressed, just released)
 * and directional movement vector calculation
 */
export class InputManager {
  constructor() {
    // Current frame key states
    this.keys = new Set();
    // Previous frame key states (for detecting just pressed/released)
    this.previousKeys = new Set();
    // Keys that were pressed this frame
    this.justPressed = new Set();
    // Keys that were released this frame
    this.justReleased = new Set();
    // Whether input is currently enabled (disabled during dialogues, etc.)
    this.enabled = true;
  }

  /**
   * Initialize input listeners
   */
  init() {
    window.addEventListener('keydown', (e) => {
      // Prevent default for game keys to avoid scrolling, etc.
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyE', 'KeyM'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    // Reset keys when window loses focus
    window.addEventListener('blur', () => {
      this.keys.clear();
    });
  }

  /**
   * Update input state - call once per frame BEFORE reading input
   * Calculates just pressed/released states
   */
  update() {
    this.justPressed.clear();
    this.justReleased.clear();

    // Detect newly pressed keys
    for (const key of this.keys) {
      if (!this.previousKeys.has(key)) {
        this.justPressed.add(key);
      }
    }

    // Detect newly released keys
    for (const key of this.previousKeys) {
      if (!this.keys.has(key)) {
        this.justReleased.add(key);
      }
    }

    // Store current state for next frame comparison
    this.previousKeys = new Set(this.keys);
  }

  /**
   * Check if a key is currently held down
   * @param {string} code - KeyboardEvent.code (e.g., 'KeyW', 'ArrowUp')
   * @returns {boolean}
   */
  isKeyDown(code) {
    return this.enabled && this.keys.has(code);
  }

  /**
   * Check if a key was just pressed this frame
   * @param {string} code - KeyboardEvent.code
   * @returns {boolean}
   */
  isKeyJustPressed(code) {
    return this.enabled && this.justPressed.has(code);
  }

  /**
   * Check if a key was just released this frame
   * @param {string} code - KeyboardEvent.code
   * @returns {boolean}
   */
  isKeyJustReleased(code) {
    return this.enabled && this.justReleased.has(code);
  }

  /**
   * Get the movement direction vector from WASD/Arrow keys
   * Returns normalized vector or zero vector if no movement
   * @returns {{ x: number, z: number }}
   */
  getMovementVector() {
    if (!this.enabled) return { x: 0, z: 0 };

    let x = 0;
    let z = 0;

    // Forward/backward (W/S or Up/Down arrows)
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) z -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) z += 1;

    // Left/right (A/D or Left/Right arrows)
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;

    // Normalize diagonal movement to prevent faster diagonal speed
    const length = Math.sqrt(x * x + z * z);
    if (length > 0) {
      x /= length;
      z /= length;
    }

    return { x, z };
  }

  /**
   * Check if the interact button (E) was just pressed
   * @returns {boolean}
   */
  isInteractPressed() {
    return this.isKeyJustPressed('KeyE');
  }

  /**
   * Check if the confirm/advance button (Space or Enter) was just pressed
   * @returns {boolean}
   */
  isConfirmPressed() {
    return this.isKeyJustPressed('Space') || this.isKeyJustPressed('Enter');
  }

  /**
   * Check if the escape/menu button was just pressed
   * @returns {boolean}
   */
  isMenuPressed() {
    return this.isKeyJustPressed('Escape');
  }

  /**
   * Check if a number key (1-4) was just pressed (for dialogue choices)
   * @returns {number|null} - The number pressed (1-4) or null
   */
  getNumberPressed() {
    for (let i = 1; i <= 4; i++) {
      if (this.isKeyJustPressed(`Digit${i}`)) return i;
    }
    return null;
  }

  /**
   * Temporarily disable input (e.g., during cutscenes)
   */
  disable() {
    this.enabled = false;
  }

  /**
   * Re-enable input
   */
  enable() {
    this.enabled = true;
  }
}
