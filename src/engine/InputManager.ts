import { JUGON_PRESET_KEY, JUGON_SLOTS, JUGON_SLOT_KEYS, type JugonSlot } from '../spells/JugonDeck.ts';

// Keys that cast, dash, jump or parry: these edges must survive impact-frame hitstop.
const COMBAT_TAP_KEYS = new Set([
  'Space', 'ShiftLeft', 'ShiftRight', 'KeyF', 'KeyQ', 'KeyE', 'KeyX', 'KeyB', 'KeyI',
  'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7',
]);

const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable]';
const UI_SELECTOR = '.menu-overlay:not(.hidden), .jugon-editor:not(.hidden), .speech-palette:not(.hidden), .touch-ui:not(.hidden), .hud-top-actions';

function eventElement(target: EventTarget | null): HTMLElement | null {
  return target && typeof (target as HTMLElement).closest === 'function' ? target as HTMLElement : null;
}

function isEditableTarget(target: EventTarget | null): boolean {
  const element = eventElement(target);
  return element !== null && element.closest(EDITABLE_SELECTOR) !== null;
}

function isUiTarget(target: EventTarget | null): boolean {
  const element = eventElement(target);
  return element !== null && element.closest(UI_SELECTOR) !== null;
}

function isMenuVisible(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    return document.querySelector?.('.menu-overlay:not(.hidden)') != null;
  } catch {
    return false;
  }
}

export function detectTouchDevice(): boolean {
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia?.('(pointer: coarse)').matches === true
  );
}

export class InputManager {
  private keys = new Set<string>();
  private justPressedKeys = new Set<string>();
  private mouseButtons = new Set<number>();
  private justPressedButtons = new Set<number>();

  public mouseDeltaX = 0;
  public mouseDeltaY = 0;
  public isPointerLocked = false;
  public isPlayActive = false;
  public isTouchMode: boolean;
  public sensitivity = 0.0021;
  public touchSensitivity = 0.0052;

  // Virtual touch controls state (written by mobile HUD touch layer)
  public virtualMoveX = 0; // -1 left .. +1 right
  public virtualMoveY = 0; // -1 back .. +1 forward
  public virtualAltY = 0; // -1 down .. +1 up
  public virtualFire = false;
  private virtualFireQueued = false;
  public virtualBeam = false;
  public virtualBlinkHeld = false;
  private virtualDashQueued = false;
  private virtualJumpQueued = false;
  private virtualSalvoQueued = false;
  private readonly speechPressed = new Set<JugonSlot>();
  private jugonSwapQueued = false;
  private virtualBlinkQueued = false;
  private virtualDeckSwapQueued = false;
  private virtualClashTapQueued = false;
  private lastWheelSwapMs = 0;

  private lastClientX: number | null = null;
  private lastClientY: number | null = null;
  private lockFallbackTimer: number | null = null;
  private canvas: HTMLCanvasElement;
  private heavyPressed = false;
  private virtualBeamQueued = false;
  private onActiveChange?: (active: boolean) => void;
  // Reused by the single-player update loop; callers consume values immediately.
  private readonly moveAxesResult = { x: 0, forward: 0, vertical: 0 };
  private readonly mouseDeltaResult = { x: 0, y: 0 };

  constructor(canvas: HTMLCanvasElement, onActiveChange?: (active: boolean) => void) {
    this.canvas = canvas;
    this.onActiveChange = onActiveChange;
    this.isTouchMode = detectTouchDevice();

    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('wheel', this.handleWheel, { passive: true });
    window.addEventListener('contextmenu', this.handleContextMenu);
    window.addEventListener('blur', this.handleBlur);
    document.addEventListener('pointerlockchange', this.handlePointerLockChange);
    document.addEventListener('pointerlockerror', this.handlePointerLockError);
  }

  public startSession(preferTouch?: boolean): void {
    const useTouch = preferTouch ?? this.isTouchMode;
    this.lastClientX = null;
    this.lastClientY = null;
    this.lastWheelSwapMs = 0;
    // Do not replay a menu click or a held shortcut as a combat cast on resume.
    this.keys.clear();
    this.mouseButtons.clear();
    this.justPressedKeys.clear();
    this.justPressedButtons.clear();
    this.clearHeavyPress();
    this.resetVirtualInputs();

    if (useTouch) {
      // Mobile / Touch: activate immediately without blocking on desktop Pointer Lock
      this.isPlayActive = true;
      this.onActiveChange?.(true);
      return;
    }

    this.requestPointerLock();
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

  public pauseSession(): void {
    this.exitPointerLock();
  }

  public exitPointerLock(): void {
    if (this.lockFallbackTimer !== null) {
      window.clearTimeout(this.lockFallbackTimer);
      this.lockFallbackTimer = null;
    }
    this.isPlayActive = false;
    this.keys.clear();
    this.mouseButtons.clear();
    this.justPressedKeys.clear();
    this.justPressedButtons.clear();
    this.clearHeavyPress();
    this.resetVirtualInputs();
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
    this.onActiveChange?.(false);
  }

  public resetVirtualInputs(): void {
    this.virtualMoveX = 0;
    this.virtualMoveY = 0;
    this.virtualAltY = 0;
    this.virtualFire = false;
    this.virtualFireQueued = false;
    this.virtualBeam = false;
    this.virtualBeamQueued = false;
    this.virtualBlinkHeld = false;
    this.virtualDashQueued = false;
    this.virtualJumpQueued = false;
    this.virtualSalvoQueued = false;
    this.clearJugonPress();
    this.virtualBlinkQueued = false;
    this.virtualDeckSwapQueued = false;
    this.virtualClashTapQueued = false;
  }

  public addTouchLookDelta(dxPixels: number, dyPixels: number): void {
    if (!this.isPlayActive) return;
    const cx = Math.max(-160, Math.min(160, dxPixels));
    const cy = Math.max(-160, Math.min(160, dyPixels));
    this.mouseDeltaX += cx * this.touchSensitivity;
    this.mouseDeltaY += cy * this.touchSensitivity;
  }

  public triggerVirtualDash(): void {
    if (!this.isPlayActive) return;
    this.virtualDashQueued = true;
    this.virtualClashTapQueued = true;
  }

  public triggerVirtualJump(): void {
    if (!this.isPlayActive) return;
    this.virtualJumpQueued = true;
  }

  public triggerVirtualFire(): void {
    if (!this.isPlayActive) return;
    this.virtualFire = true;
    this.virtualFireQueued = true;
  }

  public triggerVirtualSalvo(): void {
    if (!this.isPlayActive) return;
    this.virtualSalvoQueued = true;
  }

  public triggerVirtualSpeechSlot(slot: JugonSlot): void {
    if (this.isPlayActive) this.speechPressed.add(slot);
  }

  public speechSlotsPressed(): ReadonlySet<JugonSlot> { return this.speechPressed; }

  public triggerVirtualJugonSwap(): void {
    if (this.isPlayActive) this.jugonSwapQueued = true;
  }

  public wasJugonSwapPressed(): boolean { return this.jugonSwapQueued; }

  private clearJugonPress(): void {
    this.speechPressed.clear();
    this.jugonSwapQueued = false;
  }

  public triggerVirtualBlink(): void {
    if (!this.isPlayActive) return;
    this.virtualBlinkQueued = true;
  }

  public triggerVirtualDeckSwap(): void {
    if (!this.isPlayActive) return;
    this.virtualDeckSwapQueued = true;
  }

  public triggerVirtualClashTap(): void {
    if (!this.isPlayActive) return;
    this.virtualClashTapQueued = true;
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

  // Unified action helpers (PC + Mobile)
  public isFireHeld(): boolean {
    return this.mouseButtons.has(0) || this.virtualFire;
  }

  public wasFirePressed(): boolean {
    return this.justPressedButtons.has(0) || this.virtualFireQueued;
  }

  public triggerVirtualBeam(): void {
    if (!this.isPlayActive) return;
    if (!this.virtualBeam) this.virtualBeamQueued = true;
    this.virtualBeam = true;
    this.virtualClashTapQueued = true;
  }

  public cancelVirtualBeam(): void {
    this.virtualBeam = false;
    this.virtualBeamQueued = false;
  }

  /** Tap edges survive a release before the next frame, but never queue a later cast. */
  public wasHeavyPressed(): boolean {
    return this.isPlayActive && (this.heavyPressed || this.virtualBeamQueued);
  }

  public clearHeavyPress(): void {
    this.heavyPressed = false;
    this.virtualBeamQueued = false;
  }

  public isBeamChargeHeld(): boolean {
    return this.keys.has('KeyF') || this.keys.has('KeyQ') || this.mouseButtons.has(2) || this.virtualBeam;
  }

  public wasJumpPressed(): boolean {
    return this.justPressedKeys.has('Space') || this.virtualJumpQueued;
  }

  public isSprintHeld(): boolean {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
  }

  public isDescendHeld(): boolean {
    return (
      this.keys.has('ControlLeft') ||
      this.keys.has('ControlRight') ||
      this.keys.has('KeyC') ||
      this.virtualAltY < -0.25
    );
  }

  public isAscendHeld(): boolean {
    return this.keys.has('Space') || this.virtualAltY > 0.25;
  }

  public wasDashPressed(): boolean {
    return (
      this.justPressedKeys.has('ShiftLeft') ||
      this.justPressedKeys.has('ShiftRight') ||
      this.virtualDashQueued
    );
  }

  public wasSalvoPressed(): boolean {
    return (
      this.justPressedKeys.has('KeyE') ||
      this.justPressedKeys.has('Digit3') ||
      this.virtualSalvoQueued
    );
  }

  /** Physical hold state for channeled Signature spells (Flagellum charge). */
  public isSalvoHeld(): boolean {
    return (
      this.keys.has('KeyE') ||
      this.keys.has('Digit3') ||
      this.virtualSalvoQueued
    );
  }

  public wasBlinkPressed(): boolean {
    return (
      this.justPressedKeys.has('KeyX') ||
      this.justPressedKeys.has('Digit2') ||
      this.justPressedKeys.has('KeyB') ||
      this.virtualBlinkQueued
    );
  }

  public isBlinkHeld(): boolean {
    return (
      this.keys.has('KeyX') ||
      this.keys.has('Digit2') ||
      this.keys.has('KeyB') ||
      this.virtualBlinkHeld
    );
  }

  public wasDeckSwapPressed(): boolean {
    return (
      this.justPressedKeys.has('KeyZ') ||
      this.justPressedKeys.has('Digit1') ||
      this.virtualDeckSwapQueued
    );
  }

  public wasClashTapPressed(): boolean {
    return (
      this.justPressedButtons.has(0) ||
      this.justPressedButtons.has(2) ||
      this.justPressedKeys.has('KeyF') ||
      this.justPressedKeys.has('KeyQ') ||
      this.justPressedKeys.has('Space') ||
      this.virtualClashTapQueued
    );
  }

  public getMoveAxes(): { x: number; forward: number; vertical: number } {
    let x = this.virtualMoveX;
    let forward = this.virtualMoveY;
    let vertical = this.virtualAltY;

    if (this.keys.has('KeyD')) x += 1;
    if (this.keys.has('KeyA')) x -= 1;
    if (this.keys.has('KeyW')) forward += 1;
    if (this.keys.has('KeyS')) forward -= 1;
    if (this.keys.has('Space')) vertical += 1;
    if (this.keys.has('ControlLeft') || this.keys.has('ControlRight') || this.keys.has('KeyC')) {
      vertical -= 1;
    }

    this.moveAxesResult.x = Math.max(-1, Math.min(1, x));
    this.moveAxesResult.forward = Math.max(-1, Math.min(1, forward));
    this.moveAxesResult.vertical = Math.max(-1, Math.min(1, vertical));
    return this.moveAxesResult;
  }

  public consumeMouseDelta(): { x: number; y: number } {
    this.mouseDeltaResult.x = this.mouseDeltaX;
    this.mouseDeltaResult.y = this.mouseDeltaY;
    this.mouseDeltaX = 0;
    this.mouseDeltaY = 0;
    return this.mouseDeltaResult;
  }

  /**
   * Hitstop runs `update` with `simDt = 0`. Keep combat tap edges for the frame
   * that actually resumes the simulation, but flush menu/preset shortcuts so a
   * freeze never replays unrelated meta actions.
   */
  public holdCombatInputs(): void {
    for (const code of this.justPressedKeys) {
      if (!COMBAT_TAP_KEYS.has(code)) this.justPressedKeys.delete(code);
    }
    this.jugonSwapQueued = false;
    this.virtualDeckSwapQueued = false;
  }

  public endFrame(): void {
    this.clearHeavyPress();
    this.justPressedKeys.clear();
    this.justPressedButtons.clear();
    this.virtualFireQueued = false;
    this.virtualDashQueued = false;
    this.virtualJumpQueued = false;
    this.virtualSalvoQueued = false;
    this.clearJugonPress();
    this.virtualBlinkQueued = false;
    this.virtualDeckSwapQueued = false;
    this.virtualClashTapQueued = false;
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    // Typing in any menu field must not hit a global duel shortcut.
    if (isEditableTarget(e.target)) return;
    if (e.code === 'Escape' && this.isPlayActive && !this.isPointerLocked) {
      this.exitPointerLock();
      return;
    }
    // Gameplay input is inert while the title/pause menu or another UI layer is open.
    if (!this.isPlayActive || isMenuVisible() || isUiTarget(e.target)) return;
    if (e.code === 'Space' || e.code === 'Tab') {
      if (this.isPlayActive) {
        e.preventDefault();
      }
    }
    if (!this.keys.has(e.code)) {
      this.justPressedKeys.add(e.code);
      if (this.isPlayActive && !e.repeat) {
        if (e.code === 'KeyF' || e.code === 'KeyQ') this.heavyPressed = true;
        const slot = JUGON_SLOTS.find(index => e.code === `Digit${JUGON_SLOT_KEYS[index]}`);
        if (slot !== undefined) this.speechPressed.add(slot);
        if (e.code === `Key${JUGON_PRESET_KEY}`) this.jugonSwapQueued = true;
      }
    }
    this.keys.add(e.code);
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private handleMouseDown = (e: MouseEvent): void => {
    if (!this.isPlayActive || this.isTouchMode || isMenuVisible() || isUiTarget(e.target)) return;
    // Ignore clicks on UI buttons/overlays without treating the hidden menu as gameplay input.
    if (!this.mouseButtons.has(e.button)) {
      this.justPressedButtons.add(e.button);
      if (e.button === 2) this.heavyPressed = true;
    }
    this.mouseButtons.add(e.button);
  };

  private handleMouseUp = (e: MouseEvent): void => {
    this.mouseButtons.delete(e.button);
  };

  private handleMouseMove = (e: MouseEvent): void => {
    if (!this.isPlayActive || this.isTouchMode || isMenuVisible() || isUiTarget(e.target)) return;
    if (this.isPointerLocked) {
      const mx = Math.max(-180, Math.min(180, e.movementX));
      const my = Math.max(-180, Math.min(180, e.movementY));
      this.mouseDeltaX += mx * this.sensitivity;
      this.mouseDeltaY += my * this.sensitivity;
    } else {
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

  private handleWheel = (e: WheelEvent): void => {
    if (!this.isPlayActive || this.isTouchMode || isMenuVisible() || isUiTarget(e.target)) return;
    if (Math.abs(e.deltaY) < 4) return;
    const now = performance.now();
    if (now - this.lastWheelSwapMs < 180) return;
    this.lastWheelSwapMs = now;
    this.virtualDeckSwapQueued = true;
  };

  private handleContextMenu = (e: MouseEvent): void => {
    if (this.isPlayActive && !isMenuVisible() && !isUiTarget(e.target)) {
      e.preventDefault();
    }
  };

  private handleBlur = (): void => {
    this.clearHeavyPress();
    this.keys.clear();
    this.mouseButtons.clear();
    this.justPressedKeys.clear();
    this.justPressedButtons.clear();
    this.resetVirtualInputs();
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
    } else if (!this.isTouchMode) {
      this.clearHeavyPress();
      this.clearJugonPress();
      this.isPlayActive = false;
      this.keys.clear();
      this.mouseButtons.clear();
      this.justPressedKeys.clear();
      this.justPressedButtons.clear();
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
    window.removeEventListener('wheel', this.handleWheel);
    window.removeEventListener('contextmenu', this.handleContextMenu);
    window.removeEventListener('blur', this.handleBlur);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
    document.removeEventListener('pointerlockerror', this.handlePointerLockError);
  }
}
