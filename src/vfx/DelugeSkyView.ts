import * as THREE from 'three';

// The same live portal and static scenery, without combat VFX in the foreground.
export const DELUGE_SKY_LAYER = 2;

export interface DelugeSkyTarget {
  readonly gate: THREE.Vector3;
  readonly gateRadius: number;
}

/** Fit the entire underside and the drop column, even on corner locks. */
export function aimDelugeSkyCamera(camera: THREE.PerspectiveCamera, { gate, gateRadius }: DelugeSkyTarget, roofTop: number): void {
  const bearing = new THREE.Vector3(-gate.x, 0, -gate.z);
  if (bearing.lengthSq() < 64 ** 2) bearing.set(.48, 0, .87);
  // Face inward from an unoccluded altitude. This also keeps the shot inside
  // the sky dome when the aperture extends beyond the edge of the arena.
  const eyeY = Math.min(gate.y - 24, Math.max(roofTop + 12, gate.y - gateRadius * .42));
  const distance = gateRadius * 1.72;
  const radius = gateRadius * 1.05; // include the halo just outside the main disc
  camera.position.copy(gate).addScaledVector(bearing.normalize(), distance).setY(eyeY);
  const bottom = Math.atan2(-eyeY, distance);
  const top = Math.atan2(gate.y - eyeY, distance - radius);
  const centre = THREE.MathUtils.lerp(bottom, top, .48);
  camera.lookAt(gate.x, eyeY + Math.tan(centre) * distance, gate.z);
  camera.updateMatrixWorld();

  const sample = new THREE.Vector3();
  const toEye = camera.matrixWorldInverse;
  const slope = () => Math.max(Math.abs(sample.x) / camera.aspect, Math.abs(sample.y)) / -sample.z;
  sample.set(gate.x, 0, gate.z).applyMatrix4(toEye);
  let fit = slope();
  for (let i = 0; i < 48; i++) {
    const angle = i * Math.PI * 2 / 48;
    sample.set(gate.x + radius * Math.cos(angle), gate.y, gate.z + radius * Math.sin(angle)).applyMatrix4(toEye);
    fit = Math.max(fit, slope());
  }
  camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(fit * 1.16));
  camera.updateProjectionMatrix();
}

/** A short live side shot. Never touch the aiming camera, input, or cast clock. */
export class DelugeSkyView {
  private readonly camera = new THREE.PerspectiveCamera(45, 16 / 9, .3, 3600);
  private readonly viewport = new THREE.Vector4();
  private readonly scissor = new THREE.Vector4();
  private framed: DelugeSkyTarget | null = null;
  private readonly panel: HTMLElement;
  private readonly roofTop: number;

  constructor(panel: HTMLElement, roofTop: number) {
    this.panel = panel;
    this.roofTop = roofTop;
    this.camera.layers.set(DELUGE_SKY_LAYER);
  }

  public render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, target: DelugeSkyTarget | null): void {
    const hidden = target === null;
    if (this.panel.hidden !== hidden) this.panel.hidden = hidden;
    if (!target) {
      this.framed = null;
      return;
    }
    const panel = this.panel.getBoundingClientRect();
    const canvas = renderer.domElement.getBoundingClientRect();
    const w = panel.width, h = panel.height;
    if (w < 1 || h < 1) return;
    const aspect = w / h;
    if (this.framed !== target || this.camera.aspect !== aspect) {
      this.camera.aspect = aspect;
      aimDelugeSkyCamera(this.camera, target, this.roofTop);
      this.framed = target;
    }

    // Render on the existing backbuffer after the main composite. The second
    // camera needs neither the bloom chain nor another shadow-map update.
    renderer.getViewport(this.viewport);
    renderer.getScissor(this.scissor);
    const scissorTest = renderer.getScissorTest();
    const shadows = renderer.shadowMap.autoUpdate;
    const x = panel.left - canvas.left, y = canvas.bottom - panel.bottom;
    try {
      renderer.shadowMap.autoUpdate = false;
      renderer.setViewport(x, y, w, h);
      renderer.setScissor(x, y, w, h);
      renderer.setScissorTest(true);
      renderer.clear(true, true, false);
      renderer.render(scene, this.camera);
    } finally {
      renderer.setScissorTest(scissorTest);
      renderer.setScissor(this.scissor);
      renderer.setViewport(this.viewport);
      renderer.shadowMap.autoUpdate = shadows;
    }
  }

  public hide(): void { this.panel.hidden = true; }
}
