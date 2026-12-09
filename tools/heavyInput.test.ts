import assert from 'node:assert/strict';
import test from 'node:test';
import { InputManager } from '../src/engine/InputManager.ts';

function withInput(check: (input: InputManager, win: EventTarget) => void): void {
  // Minimal DOM event targets exercise the same listeners as manual play.
  const win = Object.assign(new EventTarget(), { closest: () => null });
  const doc = Object.assign(new EventTarget(), { pointerLockElement: null });
  const originals = ['window', 'document'].map(key => Object.getOwnPropertyDescriptor(globalThis, key));
  Object.defineProperty(globalThis, 'window', { configurable: true, value: win });
  Object.defineProperty(globalThis, 'document', { configurable: true, value: doc });
  const input = new InputManager({} as HTMLCanvasElement);
  try {
    check(input, win);
  } finally {
    input.dispose();
    for (const [index, key] of ['window', 'document'].entries()) {
      const descriptor = originals[index];
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}

function key(win: EventTarget, type: 'keydown' | 'keyup', code: string, repeat = false): void {
  win.dispatchEvent(Object.assign(new Event(type), { code, repeat }));
}

test('F, Q and RMB tap edges survive a same-frame release; holds and repeats are not new edges', () => withInput((input, win) => {
  input.startSession(true);
  for (const code of ['KeyF', 'KeyQ']) {
    key(win, 'keydown', code);
    key(win, 'keyup', code);
    assert.equal(input.wasHeavyPressed(), true);
    assert.equal(input.isBeamChargeHeld(), false);
    input.endFrame();
    assert.equal(input.wasHeavyPressed(), false);
  }
  win.dispatchEvent(Object.assign(new Event('mousedown'), { button: 2 }));
  win.dispatchEvent(Object.assign(new Event('mouseup'), { button: 2 }));
  assert.equal(input.wasHeavyPressed(), true);
  assert.equal(input.isBeamChargeHeld(), false);
  input.endFrame();
  key(win, 'keydown', 'KeyF');
  assert.equal(input.wasHeavyPressed(), true);
  input.endFrame();
  key(win, 'keydown', 'KeyF', true);
  assert.equal(input.wasHeavyPressed(), false);
  assert.equal(input.isBeamChargeHeld(), true, 'Beam and Dismantle can still read the held state');
}));

test('touch press has a tap edge and a separate held state; touch cancel drops the unprocessed tap', () => withInput(input => {
  input.startSession(true);
  input.triggerVirtualBeam();
  assert.equal(input.isBeamChargeHeld(), true);
  assert.equal(input.wasClashTapPressed(), true);
  input.virtualBeam = false;
  assert.equal(input.wasHeavyPressed(), true);
  assert.equal(input.isBeamChargeHeld(), false);
  input.endFrame();
  assert.equal(input.wasHeavyPressed(), false);
  input.triggerVirtualBeam();
  input.cancelVirtualBeam();
  assert.equal(input.wasHeavyPressed(), false);
  assert.equal(input.isBeamChargeHeld(), false);
}));

test('menu, reset and blur cannot leak a stale Heavy edge into play', () => withInput((input, win) => {
  key(win, 'keydown', 'KeyQ');
  input.triggerVirtualBeam();
  input.startSession(true);
  assert.equal(input.wasHeavyPressed(), false);
  key(win, 'keyup', 'KeyQ');
  key(win, 'keydown', 'KeyQ');
  assert.equal(input.wasHeavyPressed(), true);
  input.clearHeavyPress();
  assert.equal(input.wasHeavyPressed(), false);
  assert.equal(input.isBeamChargeHeld(), true);
  key(win, 'keyup', 'KeyQ');
  key(win, 'keydown', 'KeyF');
  win.dispatchEvent(new Event('blur'));
  key(win, 'keydown', 'KeyF', true);
  assert.equal(input.wasHeavyPressed(), false);
  input.triggerVirtualBeam();
  assert.equal(input.wasHeavyPressed(), true);
  input.pauseSession();
  input.startSession(true);
  assert.equal(input.wasHeavyPressed(), false);
  assert.equal(input.isBeamChargeHeld(), false);
}));


test('distinct keyboard and touch Jugon commands are queued together without repeat or stale edges', () => withInput((input, win) => {
  key(win, 'keydown', 'Digit4'); key(win, 'keyup', 'Digit4');
  input.triggerVirtualSpeech('stop');
  assert.equal(input.speechCommandsPressed().size, 0);
  input.startSession(true);
  key(win, 'keydown', 'Digit6'); key(win, 'keyup', 'Digit6');
  input.triggerVirtualSpeech('run_away');
  key(win, 'keydown', 'Digit5');
  input.triggerVirtualSpeech('sleep');
  assert.deepEqual([...input.speechCommandsPressed()], ['sleep', 'run_away', 'stop']);
  input.endFrame();
  key(win, 'keydown', 'Digit5', true);
  assert.equal(input.speechCommandsPressed().size, 0);
  input.triggerVirtualSpeech('dont_move');
  input.pauseSession();
  assert.equal(input.speechCommandsPressed().size, 0);
}));
