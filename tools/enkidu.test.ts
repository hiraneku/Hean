import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { Enkidu, type EnkiduCue, type EnkiduTarget } from '../src/combat/Enkidu.ts';
import {
  ENKIDU_LANES, hasEnkiduCrossfire, planEnkiduFormation,
  type EnkiduLane, type EnkiduWorld,
} from '../src/combat/EnkiduFormation.ts';
import { ENKIDU, type EnkiduRank } from '../src/spells/EnkiduConfig.ts';
import { EnkiduVFX, makeEnkiduLink } from '../src/vfx/EnkiduVFX.ts';

function fixture() {
  const scene = new THREE.Scene();
  const caster = new THREE.Vector3(0, 120, 45);
  const body = { pos: new THREE.Vector3(0, 120, 0), radius: 3.2, phase: 1 as EnkiduRank };
  let bound = false, defeated = false, bindCount = 0, releaseCount = 0;
  const target: EnkiduTarget = {
    ...body,
    isDefeated: () => defeated,
    isEnkiduBound: () => bound,
    canEnkiduBind: () => !bound && !defeated,
    tryEnkiduBind: () => {
      if (!target.canEnkiduBind()) return false;
      bound = true;
      bindCount++;
      return true;
    },
    releaseEnkidu: () => { if (bound) releaseCount++; bound = false; },
  };
  const camera = new THREE.PerspectiveCamera(75, 390 / 680, .2, 1300);
  camera.position.copy(caster);
  camera.lookAt(body.pos);
  const meshes: THREE.Mesh[] = [];
  const boxes: THREE.Box3[] = [];
  const ray = new THREE.Raycaster();
  const world: EnkiduWorld = {
    raycast(origin, direction, distance) {
      ray.set(origin, direction);
      ray.far = distance;
      const hit = ray.intersectObjects(meshes, false)[0];
      const ground = direction.y < 0 ? -origin.y / direction.y : Infinity;
      if (ground >= 0 && ground < (hit?.distance ?? distance)) {
        return { point: origin.clone().addScaledVector(direction, ground), distance: ground, normal: new THREE.Vector3(0, 1, 0), isGround: true };
      }
      return hit?.face ? { point: hit.point, distance: hit.distance, normal: hit.face.normal.clone(), isGround: false } : null;
    },
    checkSphereHit(center, radius) {
      if (center.y <= radius) return { point: center.clone().setY(0), normal: new THREE.Vector3(0, 1, 0), distance: Math.max(0, center.y), isGround: true };
      for (const box of boxes) {
        const point = box.clampPoint(center, new THREE.Vector3());
        const normal = center.clone().sub(point);
        const distance = normal.length();
        if (distance <= radius) return { point, normal: normal.normalize(), distance, isGround: false };
      }
      return null;
    },
  };
  const box = (center: THREE.Vector3, size: THREE.Vector3) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size.x, size.y, size.z), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    mesh.position.copy(center);
    mesh.updateMatrixWorld();
    meshes.push(mesh);
    boxes.push(new THREE.Box3().setFromCenterAndSize(center, size));
  };
  const cues: EnkiduCue[] = [];
  const vfx = new EnkiduVFX(scene);
  const spell = new Enkidu(world, target, (cue, point, _rank, cast) => { cues.push(cue); vfx.cue(cue, point, cast); });
  const advance = (dt: number, flash = 1) => { spell.update(dt); vfx.update(dt, spell.frame, flash); };
  const cast = (leadVelocity?: THREE.Vector3) => spell.tryCast(caster, camera, leadVelocity);
  const mesh = (name: string) => scene.getObjectByName(name) as THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  return { caster, target, camera, world, spell, vfx, scene, cues, box, cast, advance, mesh,
    defeat: () => { defeated = true; }, binds: () => bindCount, releases: () => releaseCount };
}

test('Enkidu still rejects range, cover, and targets behind the player without spending cooldown', () => {
  const f = fixture();
  f.target.pos.set(0, 120, -170);
  assert.ok(!f.cast());
  assert.equal(f.spell.hint, 'range');
  f.target.pos.set(0, 130, 0);
  f.camera.lookAt(0, 119, 100);
  assert.ok(!f.cast());
  assert.equal(f.spell.hint, 'sight');
  f.camera.lookAt(f.target.pos);
  f.box(new THREE.Vector3(0, 125, 24), new THREE.Vector3(23, 40, 3));
  assert.ok(!f.cast());
  assert.equal(f.spell.hint, 'sight');
  assert.deepEqual(f.cues, []);
  assert.equal(f.spell.frame, null);
  assert.equal(f.spell.cooldownRatio, 0);
  f.advance(1);
  assert.equal(f.spell.hint, null);
});

test('there must still be room for three opposed anchors', () => {
  const f = fixture();
  // The Boss is visible down a narrow gap, but there is no room for a crossfire.
  f.box(new THREE.Vector3(-11, 120, 0), new THREE.Vector3(13, 32, 40));
  f.box(new THREE.Vector3(11, 120, 0), new THREE.Vector3(13, 32, 40));
  assert.ok(!f.cast());
  assert.equal(f.spell.hint, 'formation');
  assert.deepEqual(f.cues, []);
});

test('portal anchors lead moving flight, but cannot chase a launch out of their fixed area', () => {
  const f = fixture();
  assert.ok(f.cast(new THREE.Vector3(27, 0, 0)));
  const s = f.spell.frame!;
  assert.equal(s.lanes.length, ENKIDU_LANES);
  assert.ok(s.focus.x > 11 && s.focus.x <= ENKIDU.maxLead);
  assert.ok(hasEnkiduCrossfire(s.lanes, s.focus));
  assert.ok(!hasEnkiduCrossfire(s.lanes.slice(0, 2), s.focus));
  const mouths = s.lanes.map(lane => lane.mouth.toArray());
  f.advance(.3);
  f.target.pos.x = s.focus.x + ENKIDU.captureRadius + 1;
  f.advance(.3);
  assert.equal(s.stage, 'release');
  assert.equal(f.binds(), 0);
  assert.deepEqual(f.cues, ['open', 'lash', 'miss']);
  assert.deepEqual(s.lanes.map(lane => lane.mouth.toArray()), mouths);
});

test('landing within reach during the windup does not move the mouths or prevent a lock', () => {
  const f = fixture();
  f.box(new THREE.Vector3(0, 102, 0), new THREE.Vector3(25, 20, 25));
  assert.ok(f.cast());
  const mouths = f.spell.frame!.lanes.map(lane => lane.mouth.toArray());
  f.advance(.20);
  f.target.pos.y = 112 + f.target.radius;
  f.advance(.41);
  assert.equal(f.spell.status, 'bound');
  assert.ok(f.spell.frame?.aim.equals(f.target.pos));
  assert.deepEqual(f.spell.frame!.lanes.map(lane => lane.mouth.toArray()), mouths);
  assert.deepEqual(f.cues, ['open', 'lash', 'lock']);
});

function assertTightWrap(lane: EnkiduLane, target: EnkiduTarget): void {
  for (let i = 0; i < lane.points.length; i++) {
    if (lane.distances[i] < lane.entry) continue;
    const p = lane.points[i].clone().sub(target.pos);
    assert.ok(Math.abs(p.y) < 1.8 && Math.hypot(p.x, p.z) < target.radius * 1.16, 'only the approach fans out');
  }
}

test('stationary targets can be bound on the arena floor or on a broad roof with clear portal lips', () => {
  for (const height of [0, 112]) {
    const f = fixture();
    if (height > 0) f.box(new THREE.Vector3(0, 102, 0), new THREE.Vector3(60, 20, 62));
    f.target.pos.set(0, height + f.target.radius, 0);
    f.caster.set(0, height + 6, 38);
    f.camera.position.copy(f.caster);
    f.camera.lookAt(f.target.pos);
    assert.ok(f.cast(), `cast on surface at ${height}`);
    f.advance(ENKIDU.contactAt + .001);
    assert.equal(f.spell.status, 'bound');
    assert.ok(f.spell.frame?.aim.equals(f.target.pos));
    assert.equal(f.spell.frame?.lanes.length, ENKIDU_LANES);
    for (const lane of f.spell.frame!.lanes) {
      assert.ok(lane.caught);
      assert.ok(lane.mouth.y - lane.size > height + .20);
      assertTightWrap(lane, f.target);
      assert.ok(lane.points.every(p => p.y > height + .9));
    }
    assert.ok(f.spell.deactivate());
    assert.equal(f.target.isEnkiduBound(), false);
  }
});

test('diagonal approaches in the air still end in a tight body wrap across altitudes and camera angles', () => {
  for (const height of [22, 146, 270]) {
    for (const offset of [-38, 24]) {
      const f = fixture();
      f.target.pos.y = height;
      f.caster.set(offset, height - 24, 38);
      f.camera.position.copy(f.caster);
      f.camera.lookAt(f.target.pos);
      assert.ok(f.cast());
      assert.ok(f.spell.frame!.focus.equals(f.target.pos));
      for (const time of [.31, .17, .11]) {
        f.advance(time);
        for (const lane of f.spell.frame!.lanes) {
          assertTightWrap(lane, f.target);
        }
      }
      assert.equal(f.spell.status, 'bound');
    }
  }
});

test('a close portrait view gets distinct diagonal lanes in two dimensions, not a flat band', () => {
  for (const level of ['floor', 'roof hover', 'open air']) {
    for (const yaw of [0, .74, Math.PI / 2, 2.73, Math.PI, -1.71]) {
      const f = fixture();
      const surface = level === 'roof hover' ? 112 : 0;
      if (surface) f.box(new THREE.Vector3(0, surface - 10, 0), new THREE.Vector3(70, 20, 70));
      f.target.pos.y = level === 'open air' ? 146 : surface + (level === 'floor' ? f.target.radius : 5.1);
      const towardCaster = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
      const across = new THREE.Vector3(towardCaster.z, 0, -towardCaster.x);
      f.caster.copy(f.target.pos).addScaledVector(towardCaster, 25);
      f.camera.aspect = 412 / 696;
      f.camera.fov = 78;
      f.camera.updateProjectionMatrix();
      f.camera.position.copy(f.target.pos).addScaledVector(towardCaster, 50);
      f.camera.lookAt(f.target.pos);
      f.camera.updateMatrixWorld();
      const formation = planEnkiduFormation(f.world, f.caster, f.target)!;
      assert.ok(formation.focus.equals(f.target.pos));
      assert.equal(formation.lanes.length, ENKIDU_LANES);
      const offsets = formation.lanes.map(lane => lane.mouth.clone().sub(f.target.pos));
      assert.equal(offsets.filter(p => p.dot(across) < -10).length, 3);
      assert.equal(offsets.filter(p => p.dot(across) > 10).length, 3);
      assert.ok(offsets.every(p => Math.abs(p.dot(towardCaster)) <= 7.4));
      const project = (p: THREE.Vector3) => p.clone().project(f.camera).multiply(new THREE.Vector3(f.camera.aspect, 1, 1));
      const centers = formation.lanes.map(lane => project(lane.mouth));
      const countSlopes = (sign: number) => formation.lanes.filter((lane, i) => {
        const d = centers[i].clone().sub(project(lane.points[6]));
        return sign * d.y > .36 * Math.abs(d.x);
      }).length;
      const spread = (axis: 'x' | 'y') => Math.max(...centers.map(p => p[axis])) - Math.min(...centers.map(p => p[axis]));
      assert.ok(spread('y') / spread('x') > (level === 'open air' ? .52 : .34), level);
      assert.ok(countSlopes(1) >= 2, `${level}: two visibly descending lashes`);
      if (level === 'open air') assert.ok(countSlopes(-1) >= 2, 'two visibly rising lashes');

      const rims = formation.lanes.map(lane => {
        const orientation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), lane.normal);
        const samples = Array.from({ length: 24 }, (_, i) => {
          const a = i * Math.PI / 12;
          return project(new THREE.Vector3(Math.cos(a), Math.sin(a), 0)
            .multiplyScalar(lane.size).applyQuaternion(orientation).add(lane.mouth));
        });
        return new THREE.Box2().setFromPoints(samples).expandByScalar(.009);
      });
      assert.ok(rims.every((r, i) => rims.slice(i + 1).every(other => !r.intersectsBox(other))), `${level}: portal rims are distinct`);
      assert.ok(rims.every(r => r.min.x > -f.camera.aspect && r.max.x < f.camera.aspect), `${level}: all the rims fit`);
    }
  }
});

test('a lower portal over a shelf seats above the roof without flattening the other diagonals', () => {
  const f = fixture();
  const first = planEnkiduFormation(f.world, f.caster, f.target)!;
  const low = first.lanes[1];
  const roof = f.target.pos.y - 3;
  f.box(low.mouth.clone().setY(roof - 9), new THREE.Vector3(10, 18, 10));
  assert.ok(f.cast());
  const lanes = f.spell.frame!.lanes;
  const seated = lanes.find(lane => lane.index === low.index)!;
  assert.ok(low.mouth.y < roof);
  assert.ok(seated.mouth.y - seated.size > roof + .2);
  assert.equal(seated.mouth.x, low.mouth.x);
  assert.equal(seated.mouth.z, low.mouth.z);
  assert.ok(lanes.some(l => l.mouth.y < f.target.pos.y - 9));
  assert.ok(lanes.some(l => l.mouth.y > f.target.pos.y + 10));
  f.advance(ENKIDU.contactAt + .001);
  assert.equal(f.spell.status, 'bound');
  assert.ok(seated.caught);
});

test('vertical lead stays close in flight and respects the floor during horizontal motion', () => {
  for (const direction of [1, -1]) {
    const f = fixture();
    const velocity = new THREE.Vector3(21, direction * 75, 0);
    const { focus } = planEnkiduFormation(f.world, f.caster, f.target, velocity)!;
    assert.ok(focus.x > 8);
    assert.ok(Math.abs(focus.y - f.target.pos.y) <= 4.01);
    assert.equal(Math.sign(focus.y - f.target.pos.y), direction);
  }
  const f = fixture();
  f.target.pos.y = f.target.radius;
  const { focus } = planEnkiduFormation(f.world, f.caster, f.target, new THREE.Vector3(20, -10, 0))!;
  assert.ok(focus.x > 8);
  assert.equal(focus.y, f.target.pos.y);
});

test('the tips follow real movement within reach in depth and sideways without relocating the mouths', () => {
  for (const move of [new THREE.Vector3(0, 0, 10), new THREE.Vector3(0, 0, -10), new THREE.Vector3(10, 0, 0)]) {
    const f = fixture();
    const start = f.target.pos.clone();
    assert.ok(f.cast());
    const mouths = f.spell.frame!.lanes.map(lane => lane.mouth.toArray());
    for (let i = 1; i <= 36; i++) {
      f.target.pos.copy(start).addScaledVector(move, i / 36);
      f.advance(1 / 60);
      if (i < 35) assert.equal(f.spell.status, 'opening');
      if (f.spell.status === 'bound') break;
    }
    assert.equal(f.spell.status, 'bound', `motion ${move.toArray()}`);
    assert.ok(f.spell.frame?.aim.equals(f.target.pos));
    assert.deepEqual(f.spell.frame!.lanes.map(lane => lane.mouth.toArray()), mouths);
  }
});

test('ordinary flight can be bound even when it travels beyond the original body center', () => {
  for (const velocity of [new THREE.Vector3(0, 0, -28), new THREE.Vector3(0, 0, 28), new THREE.Vector3(28, 0, 0)]) {
    const f = fixture();
    const start = f.target.pos.clone();
    assert.ok(f.cast(velocity));
    const focus = f.spell.frame!.focus;
    assert.ok(focus.clone().sub(start).dot(velocity) > 0);
    const dt = 1 / 60;
    for (let i = 0; i < 36 && f.spell.active && f.spell.status !== 'bound'; i++) {
      f.target.pos.addScaledVector(velocity, dt);
      f.advance(dt);
    }
    assert.ok(start.distanceTo(f.target.pos) > ENKIDU.captureRadius);
    assert.equal(f.spell.status, 'bound', `velocity ${velocity.toArray()}`);
    assert.ok(f.spell.frame?.aim.equals(f.target.pos));
  }
});

test('silhouette at the edge of a portrait screen counts, and looking away after cast does not move the chains', () => {
  const f = fixture();
  f.target.pos.x = 20.5;
  assert.ok(f.target.pos.clone().project(f.camera).x > 1);
  assert.ok(f.cast());
  f.camera.lookAt(-100, 150, 60);
  f.advance(ENKIDU.contactAt - .003);
  assert.equal(f.spell.frame?.stage, 'opening');
  assert.equal(f.binds(), 0);
  f.advance(.006);
  assert.equal(f.spell.frame?.stage, 'bound');
  assert.ok(f.spell.frame?.aim.equals(f.target.pos));
  assert.deepEqual(f.cues, ['open', 'lash', 'lock']);
});

test('solid cover truncates each swept path; a blocked wrap never comes back during release', () => {
  const f = fixture();
  assert.ok(f.cast());
  const lane = f.spell.frame!.lanes[0];
  f.box(lane.points[4].clone(), new THREE.Vector3(1.6, 1.6, 1.6));
  f.advance(ENKIDU.contactAt + .001);
  assert.ok(lane.clearLength < lane.entry);
  assert.equal(lane.caught, false);
  assert.equal(f.spell.frame?.stage, 'bound', 'the remaining opposing strands can still close');
  const portal = f.scene.getObjectByName(`enkidu-portal-${lane.index + 1}`)!;
  f.advance(.3);
  assert.equal(portal.visible, false);
  assert.ok(f.spell.deactivate());
  f.advance(.001);
  assert.equal(f.spell.frame?.stage, 'release');
  assert.equal(portal.visible, false);
});

test('if every chain is stopped by cover that appears during opening, there is no lock', () => {
  const f = fixture();
  assert.ok(f.cast());
  for (const lane of f.spell.frame!.lanes) f.box(lane.points[3].clone(), new THREE.Vector3(1.8, 1.8, 1.8));
  f.advance(ENKIDU.contactAt + .001);
  assert.ok(f.spell.frame!.lanes.every(lane => lane.clearLength < lane.entry));
  assert.equal(f.spell.frame?.stage, 'release');
  assert.equal(f.binds(), 0);
  assert.equal(f.releases(), 0);
  assert.equal(f.spell.cooldownRatio, 1);
  assert.deepEqual(f.cues, ['open', 'lash', 'miss']);
});

test('all ranks hold indefinitely with no cooldown tick, and rank at contact sets the wrap length', () => {
  const wrapLength: number[] = [];
  for (const phase of [1, 2, 3] as const) {
    const f = fixture();
    assert.ok(f.cast());
    f.advance(ENKIDU.windup - .025);
    assert.deepEqual(f.cues, ['open']);
    assert.ok(f.mesh('enkidu-lancets').count > 0);
    assert.equal(f.mesh('enkidu-gold-links').count, 0);
    f.target.phase = phase;
    f.advance(.03);
    assert.deepEqual(f.cues, ['open', 'lash']);
    f.advance(ENKIDU.contactAt - ENKIDU.windup);
    const s = f.spell.frame!;
    assert.equal(s.rank, phase);
    assert.equal(s.stage, 'bound');
    wrapLength.push(s.lanes[0].length - s.lanes[0].entry);
    f.target.phase = phase === 3 ? 1 : 3;
    for (let i = 0; i < 45; i++) f.advance(1);
    assert.equal(s.stage, 'bound');
    assert.equal(f.binds(), 1);
    assert.equal(f.spell.cooldownRatio, 0);
    assert.ok(f.spell.deactivate());
    assert.equal(f.spell.status, 'retract');
    assert.equal(f.releases(), 1);
    assert.equal(f.spell.cooldownRatio, 1);
    assert.equal(f.spell.deactivate(), false);
    assert.equal(f.cast(), false);
    f.advance(ENKIDU.releaseSeconds.retract + .001);
    assert.equal(f.spell.frame, null);
    assert.equal(f.mesh('enkidu-gold-links').count, 0);
    assert.deepEqual(f.cues, ['open', 'lash', 'lock', 'retract']);
  }
  assert.ok(wrapLength[0] < wrapLength[1] && wrapLength[1] < wrapLength[2]);
});

test('preflight paths are clipped only for emerged metal, and their mouths stay outside a roof', () => {
  const f = fixture();
  f.box(new THREE.Vector3(0, 108, 0), new THREE.Vector3(66, 12, 70));
  const formation = planEnkiduFormation(f.world, f.caster, f.target)!;
  assert.ok(formation.lanes.length >= 3);
  for (const lane of formation.lanes) assert.ok(lane.mouth.y - lane.size > 113.5);
  let rays = 0;
  const raycast = f.world.raycast;
  f.world.raycast = (...args) => { rays++; return raycast(...args); };
  assert.ok(f.cast());
  const planCost = rays;
  f.advance(.08);
  assert.equal(f.mesh('enkidu-lancets').count, 0);
  assert.ok(rays - planCost < 3);
  f.advance(.25);
  assert.ok(f.mesh('enkidu-lancets').count >= 3);
  assert.ok(rays - planCost < 36);
});

test('metal geometry has real open links; lite quality and reduced flash keep the restraint readable', () => {
  const geo = makeEnkiduLink();
  const mat = new THREE.MeshBasicMaterial();
  const sample = new THREE.Mesh(geo, mat);
  const ray = new THREE.Raycaster(new THREE.Vector3(0, 2, 0), new THREE.Vector3(0, -1, 0));
  assert.equal(ray.intersectObject(sample).length, 0);
  ray.ray.origin.set(.374, 2, 0);
  assert.ok(ray.intersectObject(sample).length > 0);
  geo.dispose();
  mat.dispose();

  const f = fixture();
  f.vfx.setQuality('lite');
  assert.ok(f.cast());
  f.advance(.49, 0);
  assert.ok(f.mesh('enkidu-gold-links').count > 0);
  f.advance(.11, 0);
  assert.equal(f.spell.frame?.stage, 'bound');
  assert.ok(f.mesh('enkidu-lancets').count >= 3);
  assert.ok(f.mesh('enkidu-gold-links').count > 45);
  const sparks = f.scene.getObjectByName('enkidu-glints') as THREE.Points;
  assert.equal(sparks.geometry.drawRange.count, 16);
  f.defeat();
  f.advance(.01, 0);
  assert.equal(f.spell.status, 'retract');
  assert.equal(f.releases(), 1);
  f.advance(ENKIDU.releaseSeconds.retract, 0);
  assert.equal(f.spell.frame, null);
  f.vfx.dispose();
  assert.equal(f.scene.getObjectByName('enkidu-chains-of-heaven'), undefined);
});

test('a second press during opening only closes the portals already open and never launches anything late', () => {
  const f = fixture();
  assert.ok(f.cast());
  f.advance(.086);
  const portals = f.spell.frame!.lanes.map(l => f.scene.getObjectByName(`enkidu-portal-${l.index + 1}`)!);
  const opened = portals.map(p => p.visible);
  assert.ok(opened.some(Boolean) && opened.some(v => !v));
  assert.ok(portals[0].scale.x > 3 * portals[0].scale.y, 'the leading mouth first opens as a slit');
  assert.equal(f.mesh('enkidu-lancets').count, 0);
  assert.ok(f.spell.deactivate());
  f.advance(.26);
  assert.deepEqual(portals.map(p => p.visible), opened);
  assert.equal(f.mesh('enkidu-lancets').count, 0);
  assert.equal(f.mesh('enkidu-gold-links').count, 0);
  f.advance(.66);
  assert.equal(f.spell.frame, null);
  assert.ok(portals.every(p => !p.visible));
  assert.equal(f.binds(), 0);
  assert.deepEqual(f.cues, ['open', 'retract']);
  assert.ok(!f.cast(), 'recovery starts at switch-off, not at activation');
  f.advance(ENKIDU.cooldownSeconds);
  assert.ok(f.cast());
});

test('manual release retracts intact metal before the mouths pinch shut', () => {
  const f = fixture();
  assert.ok(f.cast());
  f.advance(ENKIDU.contactAt + .001);
  const links = f.mesh('enkidu-gold-links');
  const first = f.scene.getObjectByName('enkidu-portal-1')!;
  const initialLinks = links.count;
  assert.ok(f.spell.deactivate());
  f.advance(.31);
  assert.ok(first.visible);
  assert.ok(links.count > 0 && links.count < initialLinks);
  assert.equal(f.mesh('enkidu-shattered-links').count, 0);
  f.advance(.46);
  assert.ok(first.visible && first.scale.y < .55 * first.scale.x);
  assert.ok(f.mesh('enkidu-lancets').count < 2);
  f.advance(.24);
  assert.ok(!first.visible && !f.spell.frame);
});

test('impact breaks immediately, keeps the exact contact point, and throws lit fragments while the portals recoil', () => {
  const f = fixture();
  const shards = f.mesh('enkidu-shattered-links');
  const ring = f.scene.getObjectByName('enkidu-tension-ring')!;
  f.vfx.setQuality('lite');
  assert.ok(f.cast());
  const point = f.target.pos.clone().add(new THREE.Vector3(0, -1, 1));
  assert.equal(f.spell.breakOnImpact(point, new THREE.Vector3(1, 0, 0)), false, 'only a real bind can shatter');
  f.advance(ENKIDU.contactAt + .001);
  const whole = f.mesh('enkidu-gold-links').count;
  const direction = new THREE.Vector3(8, 1, 0);
  assert.equal(f.spell.breakOnImpact(point, direction), true);
  assert.equal(f.spell.breakOnImpact(point, direction), false);
  assert.equal(f.spell.status, 'shatter');
  assert.equal(f.target.isEnkiduBound(), false);
  assert.equal(f.spell.cooldownRatio, 1);
  assert.ok(f.spell.frame?.exit?.impact?.point.equals(point));
  const hit = point.clone();
  point.set(0, 0, 0);
  f.advance(.026);
  assert.equal(shards.count, 12);
  assert.ok(ring.visible && ring.position.equals(hit));
  assert.ok(f.mesh('enkidu-gold-links').count < whole);
  const m = new THREE.Matrix4();
  shards.getMatrixAt(0, m);
  const at = new THREE.Vector3().setFromMatrixPosition(m);
  f.advance(.12, 0);
  shards.getMatrixAt(0, m);
  assert.ok(new THREE.Vector3().setFromMatrixPosition(m).distanceTo(at) > .5);
  assert.equal(ring.visible, false, 'reduced flash can hide the ring, not the fragments');
  f.advance(.95);
  assert.equal(shards.count, 0);
  assert.equal(f.spell.frame, null);
  assert.deepEqual(f.cues, ['open', 'lash', 'lock', 'shatter']);
});

test('the one recast cooldown accelerates only after release, and reset clears it along with the outro', () => {
  const f = fixture();
  assert.ok(f.cast());
  f.advance(ENKIDU.contactAt + .001);
  f.spell.update(10, 2);
  assert.equal(f.spell.status, 'bound');
  assert.equal(f.spell.cooldownRatio, 0);
  assert.ok(f.spell.deactivate());
  f.spell.update(1, 2);
  assert.equal(f.spell.cooldownRatio, (ENKIDU.cooldownSeconds - 2) / ENKIDU.cooldownSeconds);
  assert.equal(f.spell.frame, null);
  assert.ok(!f.cast());
  f.spell.reset();
  f.vfx.update(0, f.spell.frame, 1);
  assert.equal(f.spell.cooldownRatio, 0);
  assert.ok(!f.scene.getObjectByName('enkidu-chains-of-heaven')!.visible);
  assert.ok(f.cast());
});

test('Enkidu can be cast again three seconds after being switched off', () => {
  const f = fixture();
  assert.ok(f.cast());
  f.advance(ENKIDU.contactAt + .001);
  assert.ok(f.spell.deactivate());
  f.advance(2.875);
  assert.equal(f.spell.frame, null, 'the outro has finished');
  assert.ok(!f.cast(), 'the recast cooldown is still active');
  f.advance(.125);
  assert.ok(f.cast());
});

test('a solid obstruction beside a stationary target redirects the portal sideways, not high above it', () => {
  const f = fixture();
  const first = planEnkiduFormation(f.world, f.caster, f.target)!.lanes[0];
  f.box(first.mouth.clone(), new THREE.Vector3(4, 22, 4));
  assert.ok(f.cast());
  const lane = f.spell.frame!.lanes.find(l => l.index === first.index)!;
  assert.ok(lane && Math.hypot(lane.mouth.x - first.mouth.x, lane.mouth.z - first.mouth.z) > 3);
  assert.ok(Math.abs(lane.mouth.y - first.mouth.y) < f.target.radius * .33);
  assert.ok(f.spell.frame!.lanes.every(l => Math.abs(l.mouth.z - f.target.pos.z) <= 7.4));
  assert.ok(f.spell.frame!.lanes.every(l => l === lane || l.mouth.distanceTo(lane.mouth) > l.size + lane.size + .75));
  assert.equal(f.world.checkSphereHit(lane.mouth, lane.size), null);
  f.advance(ENKIDU.contactAt + .001);
  assert.ok(lane.caught);
  assert.equal(f.spell.status, 'bound');
});
