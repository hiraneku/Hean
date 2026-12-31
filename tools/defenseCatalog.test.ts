import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFENSE_CATALOG,
  DEFENSE_LIST,
  DEFENSE_ORDER,
  getDefenseDefinition,
  isDefenseId,
} from '../src/defense/DefenseCatalog.ts';

test('defense catalog exposes unique, bounded formation definitions', () => {
  assert.equal(new Set(DEFENSE_ORDER).size, DEFENSE_ORDER.length);
  assert.equal(DEFENSE_LIST.length, DEFENSE_ORDER.length);

  for (const id of DEFENSE_ORDER) {
    const definition = DEFENSE_CATALOG[id];
    assert.equal(definition.id, id);
    assert.ok(definition.name.length > 0);
    assert.ok(definition.description.length > 0);
    assert.ok(Number.isFinite(definition.color));
    if (definition.behavior === 'hex_aegis') {
      assert.ok(definition.guardRadius > 0);
      assert.ok(definition.panelScale > 0);
      assert.ok(definition.arcOffsets.length > 1);
      assert.ok(definition.arcOffsets.length <= definition.maxPanelsPerTeam);
      for (const offsets of [definition.sacrificialBoltOffsets, definition.sacrificialBeamOffsets]) {
        assert.equal(offsets.length, 3);
        assert.ok(offsets.every((offset, index) =>
          offset > 0 && (index === 0 || offset < offsets[index - 1])));
      }
    } else if (definition.behavior === 'infinity_veil') {
      assert.ok(definition.radius > 0);
      assert.ok(Number.isFinite(definition.accentColor));
      assert.equal('cooldown' in definition, false, 'Infinity has no cooldown tuning or timer');
    } else {
      // Star Scutum barriers (Quartile / Quintile Atrum).
      assert.ok(definition.behavior === 'quartile_scutum' || definition.behavior === 'quintile_atrum_scutum');
      assert.ok(definition.starCount === 4 || definition.starCount === 5);
      assert.ok(definition.integrity > 0);
      assert.ok(definition.absorbFactor > 0 && definition.absorbFactor < 1);
      assert.ok(definition.halfExtents.x > 0 && definition.halfExtents.y > 0 && definition.halfExtents.z > 0);
      assert.ok(Number.isFinite(definition.accentColor));
    }
  }
});

test('defense lookup rejects unknown ids and preserves the catalog API', () => {
  assert.equal(isDefenseId('hex_aegis'), true);
  assert.equal(isDefenseId('unknown_defense'), false);
  assert.equal(isDefenseId(null), false);
  assert.equal(getDefenseDefinition('hex_aegis'), DEFENSE_CATALOG.hex_aegis);
  assert.equal(getDefenseDefinition('unknown_defense'), null);
  assert.equal(getDefenseDefinition(undefined), null);
});
