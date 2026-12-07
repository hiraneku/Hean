import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { aimDelugeSkyCamera, DELUGE_SKY_LAYER, DelugeSkyView } from '../src/vfx/DelugeSkyView.ts';

test('the independent shot fits the whole sky aperture from below alongside its drop column', () => {
  for (const aspect of [1.3, 16 / 9, 2.1]) {
    const camera = new THREE.PerspectiveCamera(45, aspect, .3, 3600);
    for (const [x, y, z, radius] of [[0, 376, 0, 447], [-155, 536, 68, 464], [559, 645, -559, 893]]) {
      const gate = new THREE.Vector3(x, y, z);
      aimDelugeSkyCamera(camera, { gate, gateRadius: radius }, 267);
      assert.ok(camera.position.y >= 279 && camera.position.y < y && camera.position.length() < 2200);
      let width = 0;
      const sample = new THREE.Vector3();
      for (let i = 0; i < 192; i++) {
        const a = i * Math.PI * 2 / 192;
        sample.set(x + radius * 1.05 * Math.cos(a), y, z + radius * 1.05 * Math.sin(a)).project(camera);
        assert.ok(Math.abs(sample.x) < .94 && Math.abs(sample.y) < .94 && Math.abs(sample.z) < 1);
        width = Math.max(width, Math.abs(sample.x));
      }
      assert.ok(width > .54, 'the canopy should dominate the shot, not be a distant speck');
      sample.set(x, 0, z).project(camera);
      assert.ok(Math.abs(sample.x) < .94 && Math.abs(sample.y) < .94 && Math.abs(sample.z) < 1);
      assert.deepEqual(gate.toArray(), [x, y, z]);
    }
  }
});

test('the live side view scopes its render state and disappears when the cast ends', () => {
  const panel = { hidden: true, getBoundingClientRect: () => ({ left: 600, bottom: 280, width: 352, height: 198 }) };
  const view = new DelugeSkyView(panel as HTMLElement, 267);
  const viewport = new THREE.Vector4(0, 0, 1000, 640);
  const scissor = viewport.clone();
  let scissorTest = false;
  let draws = 0;
  const setRect = (rect: THREE.Vector4) => (x: THREE.Vector4 | number, y?: number, w?: number, h?: number) =>
    x instanceof THREE.Vector4 ? rect.copy(x) : rect.set(x, y!, w!, h!);
  const renderer = {
    domElement: { getBoundingClientRect: () => ({ left: 0, bottom: 640 }) },
    shadowMap: { autoUpdate: true },
    getViewport: (v: THREE.Vector4) => v.copy(viewport),
    getScissor: (v: THREE.Vector4) => v.copy(scissor),
    getScissorTest: () => scissorTest,
    setViewport: setRect(viewport),
    setScissor: setRect(scissor),
    setScissorTest: (value: boolean) => { scissorTest = value; },
    clear: () => assert.ok(scissorTest),
    render: (_scene: THREE.Scene, camera: THREE.PerspectiveCamera) => {
      draws++;
      assert.ok(!renderer.shadowMap.autoUpdate);
      assert.ok(camera.layers.isEnabled(DELUGE_SKY_LAYER));
      assert.ok(!camera.layers.isEnabled(0));
      assert.deepEqual(viewport.toArray(), [600, 360, 352, 198]);
      assert.ok(viewport.equals(scissor));
    },
  };
  const scene = new THREE.Scene();
  const draw = (target: { gate: THREE.Vector3; gateRadius: number } | null) => view.render(renderer as unknown as THREE.WebGLRenderer, scene, target);
  draw(null);
  assert.equal(draws, 0);
  draw({ gate: new THREE.Vector3(0, 376, 0), gateRadius: 447 });
  assert.ok(!panel.hidden);
  assert.equal(draws, 1);
  assert.ok(!scissorTest && renderer.shadowMap.autoUpdate && viewport.equals(scissor));
  assert.deepEqual(viewport.toArray(), [0, 0, 1000, 640]);
  draw(null);
  assert.equal(draws, 1);
  assert.equal(panel.hidden, true);
});
