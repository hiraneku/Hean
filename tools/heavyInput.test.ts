import assert from 'node:assert/strict';
import test from 'node:test';
import { InputManager } from '../src/engine/InputManager.ts';

function withInput(check: (input: InputManager, win: EventTarget, doc: EventTarget & { querySelector: (selector: string) => unknown }) => void): void {
  // Minimal DOM event targets exercise the same listeners as manual play.
  const win = Object.assign(new EventTarget(), { closest: () => null });
  const doc = Object.assign(new EventTarget(), { pointerLockElement: null, querySelector: () => null });
  const originals = ['window', 'document'].map(key => Object.getOwnPropertyDescriptor(globalThis, key));
  Object.defineProperty(globalThis, 'window', { configurable: true, value: win });
  Object.defineProperty(globalThis, 'document', { configurable: true, value: doc });
  const input = new InputManager({} as HTMLCanvasElement);
  try {
    check(input, win, doc);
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


test('Jugon queues distinct slot edges in order across keyboard and touch', () => withInput((input, win) => {
  key(win, 'keydown', 'Digit4'); key(win, 'keyup', 'Digit4');
  input.triggerVirtualSpeechSlot(1);
  assert.equal(input.speechSlotsPressed().size, 0);
  input.startSession(true);
  key(win, 'keydown', 'Digit6'); key(win, 'keyup', 'Digit6');
  input.triggerVirtualSpeechSlot(3);
  key(win, 'keydown', 'Digit5');
  input.triggerVirtualSpeechSlot(2);
  key(win, 'keydown', 'Digit7'); key(win, 'keyup', 'Digit7');
  key(win, 'keydown', 'Digit4'); key(win, 'keyup', 'Digit4');
  assert.deepEqual([...input.speechSlotsPressed()], [2, 3, 1, 0]);
  input.endFrame();
  key(win, 'keydown', 'Digit5', true);
  assert.equal(input.speechSlotsPressed().size, 0);
  input.triggerVirtualSpeechSlot(0);
  input.pauseSession();
  assert.equal(input.speechSlotsPressed().size, 0);
}));

test('J and the touch preset switch are one-shot Jugon inputs, not A/B swaps or casts', () => withInput((input, win) => {
  key(win, 'keydown', 'KeyJ'); key(win, 'keyup', 'KeyJ');
  input.triggerVirtualJugonSwap();
  assert.equal(input.wasJugonSwapPressed(), false);
  input.startSession(true);
  key(win, 'keydown', 'KeyJ');
  assert.equal(input.wasJugonSwapPressed(), true);
  assert.equal(input.wasDeckSwapPressed(), false);
  assert.equal(input.wasSalvoPressed(), false);
  assert.equal(input.speechSlotsPressed().size, 0);
  input.endFrame();
  key(win, 'keydown', 'KeyJ', true);
  assert.equal(input.wasJugonSwapPressed(), false);
  key(win, 'keyup', 'KeyJ');
  input.triggerVirtualJugonSwap();
  assert.equal(input.wasJugonSwapPressed(), true);
  win.dispatchEvent(new Event('blur'));
  assert.equal(input.wasJugonSwapPressed(), false);
  input.triggerVirtualJugonSwap();
  input.pauseSession();
  input.startSession(true);
  assert.equal(input.wasJugonSwapPressed(), false);
}));

test('I is a one-shot Infinity toggle edge that survives hitstop without repeating', () => withInput((input, win) => {
  input.startSession(true);
  key(win, 'keydown', 'KeyI');
  assert.equal(input.wasKeyPressed('KeyI'), true);
  input.holdCombatInputs();
  assert.equal(input.wasKeyPressed('KeyI'), true, 'the defense toggle is not eaten by hitstop');
  input.endFrame();
  assert.equal(input.wasKeyPressed('KeyI'), false);
  key(win, 'keydown', 'KeyI', true);
  assert.equal(input.wasKeyPressed('KeyI'), false, 'holding I does not toggle repeatedly');
  key(win, 'keyup', 'KeyI');
  key(win, 'keydown', 'KeyI');
  assert.equal(input.wasKeyPressed('KeyI'), true, 'a fresh press toggles again');
}));

test('hitstop keeps combat tap edges for the resumed frame but drops meta shortcuts', () => withInput((input, win) => {
  input.startSession(true);
  for (const code of ['KeyE', 'KeyR', 'KeyZ', 'Digit4']) key(win, 'keydown', code);
  win.dispatchEvent(Object.assign(new Event('mousedown'), { button: 0 }));
  input.holdCombatInputs();
  assert.equal(input.wasSalvoPressed(), true, 'E survives the frozen frame');
  assert.equal(input.speechSlotsPressed().has(0), true, 'Jugon slot 4 survives the frozen frame');
  assert.equal(input.wasFirePressed(), true, 'LMB survives the frozen frame');
  assert.equal(input.wasKeyPressed('KeyR'), false, 'reset is not replayed after hitstop');
  assert.equal(input.wasDeckSwapPressed(), false, 'deck swap is not replayed after hitstop');
  input.endFrame();
  assert.equal(input.wasSalvoPressed(), false);
  assert.equal(input.wasFirePressed(), false);
}));

test('visible menu, editable fields, and wheel events cannot leak duel shortcuts', () => withInput((input, win, doc) => {
  let menuOpen = true;
  doc.querySelector = () => menuOpen ? {} : null;
  input.startSession(true);
  key(win, 'keydown', 'KeyQ');
  assert.equal(input.wasHeavyPressed(), false, 'menu keyboard input is inert');
  win.dispatchEvent(Object.assign(new Event('wheel'), { deltaY: 100 }));
  assert.equal(input.wasDeckSwapPressed(), false, 'menu wheel input is inert');

  menuOpen = false;
  key(win, 'keyup', 'KeyQ');
  key(win, 'keydown', 'KeyQ');
  assert.equal(input.wasHeavyPressed(), true, 'gameplay resumes after the menu closes');
  input.endFrame();
  key(win, 'keyup', 'KeyQ');

  win.closest = (selector: string) => selector === 'input, textarea, select, [contenteditable]' ? {} : null;
  key(win, 'keydown', 'KeyF');
  assert.equal(input.wasHeavyPressed(), false, 'typing in a field is not a cast');
  win.closest = () => null;
  key(win, 'keyup', 'KeyF');
  key(win, 'keydown', 'KeyF');
  assert.equal(input.wasHeavyPressed(), true);
}));
