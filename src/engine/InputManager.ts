export class InputManager {
  private keys = new Set<string>();
  private justPressedKeys = new Set<string>();
  private mouseButtons = new Set<number>();
  private justPressedButtons = new Set<number>();

  public mouseDeltaX = 0;
  public mouseDeltaY = 0;
  public isPointerLocked = false;
  public isPlayActive = false;
  public sensitivity = 0.0021;

  private lastClientX: number | null = null;
  private lastClientY: number | null = null;
  private lockFallbackTimer: number | null = null;
  private canvas: HTMLCanvasElement;
  private onActiveChange?: (active: boolean) => void;

  constructor(canvas: HTMLCanvasElement, onActiveChange?: (active: boolean) => void) {
    this.canvas = canvas;
    this.onActiveChange = onActiveChange;

    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('contextmenu', this.handleContextMenu);
    window.addEventListener('blur', this.handleBlur);
    document.addEventListener('pointerlockchange', this.handlePointerLockChange);
    document.addEventListener('pointerlockerror', this.handlePointerLockError);
  }

  public requestPointerLock(): void {
    this.lastClientX = null;
    this.lastClientY = null;
    if (this.lockFallbackTimer !== null) {
      window.clearTimeout(this.lockFallbackTimer);
      this.lockFallbackTimer = null;
    }

    if (document.pointerLockElement !== this.canvas && this.canvas.requestPointerLock) {
      try {
        const res = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
        if (res && typeof res.catch === 'function') {
          res.catch(() => this.activateFallbackPlay());
        }
      } catch {
        this.activateFallbackPlay();
      }
      // If iframe or browser silently ignores pointer lock, activate smooth fallback play mode
      this.lockFallbackTimer = window.setTimeout(() => {
        if (!this.isPointerLocked && !this.isPlayActive) {
          this.activateFallbackPlay();
        }
      }, 220);
    } else {
      this.activateFallbackPlay();
    }
  }

  private activateFallbackPlay(): void {
    this.isPlayActive = true;
    this.lastClientX = null;
    this.lastClientY = null;
    this.onActiveChange?.(true);
  }

  public exitPointerLock(): void {
    if (this.lockFallbackTimer !== null) {
      window.clearTimeout(this.lockFallbackTimer);
      this.lockFallbackTimer = null;
    }
    this.isPlayActive = false;
    this.keys.clear();
    this.mouseButtons.clear();
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
    this.onActiveChange?.(false);
  }

  public isKeyDown(code: string): boolean {
    return this.keys.has(code);
  }

  public wasKeyPressed(code: string): boolean {
    return this.justPressedKeys.has(code);
  }

  public isMouseDown(button: number): boolean {
    return this.mouseButtons.has(button);
  }

  public wasMousePressed(button: number): boolean {
    return this.justPressedButtons.has(button);
  }

  public consumeMouseDelta(): { x: number; y: number } {
    const dx = this.mouseDeltaX;
    const dy = this.mouseDeltaY;
    this.mouseDeltaX = 0;
    this.mouseDeltaY = 0;
    return { x: dx, y: dy };
  }

  public endFrame(): void {
    this.justPressedKeys.clear();
    this.justPressedButtons.clear();
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (e.code === 'Escape' && this.isPlayActive && !this.isPointerLocked) {
      this.exitPointerLock();
      return;
    }
    if (e.code === 'Space' || e.code === 'Tab') {
      if (this.isPlayActive) {
        e.preventDefault();
      }
    }
    if (!this.keys.has(e.code)) {
      this.justPressedKeys.add(e.code);
    }
    this.keys.add(e.code);
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private handleMouseDown = (e: MouseEvent): void => {
    if (!this.isPlayActive) return;
    if (!this.mouseButtons.has(e.button)) {
      this.justPressedButtons.add(e.button);
    }
    this.mouseButtons.add(e.button);
  };

  private handleMouseUp = (e: MouseEvent): void => {
    this.mouseButtons.delete(e.button);
  };

  private handleMouseMove = (e: MouseEvent): void => {
    if (!this.isPlayActive) return;
    if (this.isPointerLocked) {
      const mx = Math.max(-180, Math.min(180, e.movementX));
      const my = Math.max(-180, Math.min(180, e.movementY));
      this.mouseDeltaX += mx * this.sensitivity;
      this.mouseDeltaY += my * this.sensitivity;
    } else {
      // Seamless fallback mouse look when pointer lock is unavailable (e.g. restricted iframe)
      if (this.lastClientX !== null && this.lastClientY !== null) {
        const dx = Math.max(-120, Math.min(120, e.clientX - this.lastClientX));
        const dy = Math.max(-120, Math.min(120, e.clientY - this.lastClientY));
        this.mouseDeltaX += dx * this.sensitivity * 1.35;
        this.mouseDeltaY += dy * this.sensitivity * 1.35;
      }
      this.lastClientX = e.clientX;
      this.lastClientY = e.clientY;
    }
  };

  private handleContextMenu = (e: MouseEvent): void => {
    if (this.isPlayActive) {
      e.preventDefault();
    }
  };

  private handleBlur = (): void => {
    this.keys.clear();
    this.mouseButtons.clear();
    this.justPressedKeys.clear();
    this.justPressedButtons.clear();
    this.lastClientX = null;
    this.lastClientY = null;
  };

  private handlePointerLockChange = (): void => {
    this.isPointerLocked = document.pointerLockElement === this.canvas;
    if (this.isPointerLocked) {
      if (this.lockFallbackTimer !== null) {
        window.clearTimeout(this.lockFallbackTimer);
        this.lockFallbackTimer = null;
      }
      this.isPlayActive = true;
    } else {
      this.isPlayActive = false;
      this.keys.clear();
      this.mouseButtons.clear();
    }
    this.onActiveChange?.(this.isPlayActive);
  };

  private handlePointerLockError = (): void => {
    this.activateFallbackPlay();
  };

  public dispose(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('contextmenu', this.handleContextMenu);
    window.removeEventListener('blur', this.handleBlur);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
    document.removeEventListener('pointerlockerror', this.handlePointerLockError);
  }
}
