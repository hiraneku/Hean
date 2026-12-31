import assert from 'node:assert/strict';
import test from 'node:test';
import { GrimoireManager } from '../src/spells/GrimoireManager.ts';
import { GrimoireUI } from '../src/ui/GrimoireUI.ts';
import type { DefenseId } from '../src/defense/DefenseCatalog.ts';

type Listener = (event: any) => void;

class FakeClassList {
  private values = new Set<string>();
  add(...names: string[]): void { for (const name of names) this.values.add(name); }
  remove(...names: string[]): void { for (const name of names) this.values.delete(name); }
  contains(name: string): boolean { return this.values.has(name); }
}

class FakeTarget {
  readonly dataset: Record<string, string>;
  readonly classList = new FakeClassList();
  readonly tagName: string;
  draggable = false;
  value = '';
  selectionStart: number | null = null;

  constructor(dataset: Record<string, string>, tagName = 'BUTTON') {
    this.dataset = dataset;
    this.tagName = tagName;
  }

  closest(selector: string): FakeTarget | null {
    if (selector === '[data-g-action]' && this.dataset.gAction) return this;
    if (selector === '[data-g-search]' && this.dataset.gSearch !== undefined) return this;
    if (selector === '[data-drop-slot]' && this.dataset.dropSlot) return this;
    if (selector === '[data-spell][draggable="true"]' && this.draggable && this.dataset.spell) return this;
    return null;
  }

  hasAttribute(name: string): boolean {
    return name === 'data-g-search' && this.dataset.gSearch !== undefined;
  }

  focus(): void {}
}

class FakeContainer {
  innerHTML = '';
  readonly listeners = new Map<string, Listener>();
  readonly ownerDocument = { activeElement: null };
  readonly classList = new FakeClassList();

  addEventListener(type: string, listener: Listener): void { this.listeners.set(type, listener); }
  removeEventListener(type: string): void { this.listeners.delete(type); }
  contains(): boolean { return false; }
  querySelector(): null { return null; }
  querySelectorAll(): never[] { return []; }
  emit(type: string, event: any): void { this.listeners.get(type)?.(event); }
}

function createUi() {
  const manager = new GrimoireManager(null);
  const container = new FakeContainer();
  const sounds: boolean[] = [];
  const defenseSelections: DefenseId[] = [];
  let activeDefense: DefenseId = 'hex_aegis';
  const ui = new GrimoireUI(
    container as unknown as HTMLElement,
    manager,
    () => {},
    toDeckB => sounds.push(toDeckB),
    () => {},
    {
      getActiveDefense: () => activeDefense,
      onSelectDefense: id => {
        activeDefense = id;
        defenseSelections.push(id);
      },
    },
  );
  const setActiveDefense = (id: DefenseId): void => {
    activeDefense = id;
    ui.syncDefense(id);
  };
  return { manager, container, sounds, ui, defenseSelections, setActiveDefense };
}

function action(dataset: Record<string, string>): FakeTarget {
  return new FakeTarget(dataset);
}

function dragEvent(target: FakeTarget, transferred = new Map<string, string>()): any {
  return {
    target,
    dataTransfer: {
      effectAllowed: '',
      dropEffect: '',
      setData: (type: string, value: string) => transferred.set(type, value),
      getData: (type: string) => transferred.get(type) ?? '',
    },
    preventDefault() {},
    stopPropagation() {},
  };
}

test('registry exposes one behavior per catalog entry and rejects unknown IDs', async () => {
  const { SPELL_LIST, SPELL_ORDER } = await import('../src/spells/SpellRegistry.ts');
  const { getSpellBehavior, hasSpellBehavior } = await import('../src/spells/SpellBehavior.ts');
  const { isSpellId } = await import('../src/spells/SpellTypes.ts');
  assert.equal(SPELL_LIST.length, SPELL_ORDER.length);
  for (const spell of SPELL_LIST) {
    assert.ok(getSpellBehavior(spell.id), `${spell.id} has no registered behavior`);
    assert.equal(hasSpellBehavior(spell.id, getSpellBehavior(spell.id)!), true);
  }
  assert.equal(isSpellId('not_a_spell'), false);
  assert.equal(getSpellBehavior(null), null);
});

test('Grimoire defence category selects one defense and stays synchronized', () => {
  const { container, ui, defenseSelections, setActiveDefense } = createUi();
  try {
    assert.match(container.innerHTML, /KATEGORI GRIMOIRE/);
    let cards = container.innerHTML.match(/<button[^>]*data-g-action="select-defense"[\s\S]*?<\/button>/g) ?? [];
    assert.equal(cards.length, 4);
    assert.equal(cards.filter(card => card.includes('aria-pressed="true"')).length, 1);

    container.emit('click', { target: action({ gAction: 'select-defense', defense: 'infinity_veil' }) });
    assert.deepEqual(defenseSelections, ['infinity_veil']);
    assert.match(container.innerHTML, /g-defense-card defense-infinity_veil selected/);
    cards = container.innerHTML.match(/<button[^>]*data-g-action="select-defense"[\s\S]*?<\/button>/g) ?? [];
    assert.equal(cards.filter(card => card.includes('aria-pressed="true"')).length, 1);

    setActiveDefense('hex_aegis');
    ui.render();
    assert.match(container.innerHTML, /g-defense-card defense-hex_aegis selected/);
    cards = container.innerHTML.match(/<button[^>]*data-g-action="select-defense"[\s\S]*?<\/button>/g) ?? [];
    assert.equal(cards.filter(card => card.includes('aria-pressed="true"')).length, 1);
  } finally {
    ui.dispose();
  }
});

test('click-to-equip and explicit unequip update only the editing deck', () => {
  const { manager, container, ui } = createUi();
  try {
    assert.match(container.innerHTML, /data-g-action="equip-spell"/);
    assert.match(container.innerHTML, /draggable="true"/);
    container.emit('click', { target: action({ gAction: 'equip-spell', deck: 'A', spell: 'royal_deluge' }) });
    assert.equal(manager.getDeck('A').slots.heavy, 'royal_deluge');
    assert.equal(manager.getDeck('B').slots.heavy, 'dismantle');
    assert.match(container.innerHTML, /dipasang ke DECK A/);
    container.emit('click', { target: action({ gAction: 'unequip-spell', deck: 'A', spell: 'royal_deluge' }) });
    assert.equal(manager.getDeck('A').slots.heavy, null);
    assert.match(container.innerHTML, /dilepas dari DECK A/);
  } finally {
    ui.dispose();
  }
});

test('drag and drop equips a compatible spell and rejects a mismatched slot', () => {
  const { manager, container, ui } = createUi();
  try {
    const card = new FakeTarget({ spell: 'royal_deluge' }, 'DIV');
    card.draggable = true;
    container.emit('dragstart', dragEvent(card));
    const heavySlot = new FakeTarget({ dropSlot: 'heavy' }, 'DIV');
    container.emit('drop', dragEvent(heavySlot));
    assert.equal(manager.getDeck('A').slots.heavy, 'royal_deluge');
    assert.match(container.innerHTML, /→ DECK A · HEAVY/);

    const primaryCard = new FakeTarget({ spell: 'gate_of_babylon' }, 'DIV');
    primaryCard.draggable = true;
    container.emit('dragstart', dragEvent(primaryCard));
    container.emit('drop', dragEvent(heavySlot));
    assert.equal(manager.getDeck('A').slots.heavy, 'royal_deluge', 'invalid drop must not change the loadout');
    assert.match(container.innerHTML, /hanya cocok untuk slot PRIMARY/);
  } finally {
    ui.dispose();
  }
});

test('catalog search is registry-driven and reports the number of matches', () => {
  const { container, ui } = createUi();
  try {
    const input = new FakeTarget({ gSearch: '' }, 'INPUT');
    input.value = 'deluge';
    input.selectionStart = input.value.length;
    container.emit('input', { target: input });
    assert.match(container.innerHTML, /1 DITEMUKAN/);
    assert.match(container.innerHTML, /Royal Deluge/);
  } finally {
    ui.dispose();
  }
});

test('copy and reset keep the manager API and only emit feedback for real changes', () => {
  const { manager, container, sounds, ui } = createUi();
  try {
    container.emit('click', { target: action({ gAction: 'equip-spell', deck: 'A', spell: 'royal_deluge' }) });
    assert.deepEqual(sounds, [false]);
    sounds.length = 0;

    container.emit('click', { target: action({ gAction: 'copy-deck' }) });
    assert.equal(manager.getDeck('B').slots.heavy, 'royal_deluge');
    assert.deepEqual(sounds, [true]);
    sounds.length = 0;

    container.emit('click', { target: action({ gAction: 'copy-deck' }) });
    assert.deepEqual(sounds, [], 'an identical copy must not replay the swap sound');

    container.emit('click', { target: action({ gAction: 'reset-deck' }) });
    assert.equal(manager.getDeck('A').slots.heavy, 'giant_zoltraak_beam');
    assert.deepEqual(sounds, [false]);
  } finally {
    ui.dispose();
  }
});

test('cancelling a drag clears its transient state without changing the deck', () => {
  const { manager, container, ui } = createUi();
  try {
    const card = new FakeTarget({ spell: 'royal_deluge' }, 'DIV');
    card.draggable = true;
    container.emit('dragstart', dragEvent(card));
    ui.cancelInteraction();
    assert.equal(manager.getDeck('A').slots.heavy, 'giant_zoltraak_beam');
    assert.match(container.innerHTML, /Interaksi dibatalkan/);
  } finally {
    ui.dispose();
  }
});
