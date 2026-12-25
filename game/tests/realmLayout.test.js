import test from 'node:test';
import assert from 'node:assert/strict';
import { PlaneGeometry, Vector3 } from 'three';
import {
  realmRadius,
  districts,
  districtAt,
  FLIGHT_LIMIT,
  seabed,
  islands,
  spring
} from '../src/world/realmLayout.js';
import { validSave } from '../src/progress/schema.js';
import { createLocalPhysicsCollector, WorldPhysics3D } from '../src/world/physics3D.js';
import { terrainSampler } from '../src/world/landscape.js';

for (const [id, zones] of Object.entries(districts)) {
  test(id + ' has ten times the playable area and the requested district shares', () => {
    const radius = realmRadius(id);
    assert.ok(Math.abs((radius / 3036) ** 2 - 10) < 1e-10);
    const locate = districtAt(id),
      totals = zones.map(() => 0);
    assert.equal(
      zones.reduce((sum, zone) => sum + zone[4], 0),
      100
    );
    let n = 0;
    for (let x = -radius; x < radius; x += radius / 138)
      for (let z = -radius; z < radius; z += radius / 138) {
        if (x * x + z * z > radius * radius) continue;
        totals[locate(x, z)]++;
        n++;
      }
    zones.forEach(([name, x, z, share], i) => {
      assert.equal(locate(x, z), i, name);
      assert.ok(Math.abs(share - totals[i] / n) < 0.004, name);
    });
  });
}

test('save boundaries include the summit, open sea and trench but exclude unreachable positions', () => {
  const base = {
    version: 2,
    elementId: 'kim',
    name: 'A',
    alt: false,
    weaponTier: 1,
    completed: 0,
    stage: 0,
    flags: 0,
    inventory: {},
    storageVault: {},
    playerGold: 0,
    magicResearchLv: 0,
    facing: 0,
    outfit: '',
    fruit: false,
    flying: false,
    replay: false
  };
  const valid = (region, ...position) => validSave({ ...base, region, position });
  assert.ok(valid('kim', 0, 761, -1580));
  assert.ok(valid('hoa', 9000, FLIGHT_LIMIT, 0));
  assert.ok(valid('thuy', 0, seabed(0, -600), -600));
  assert.ok(!valid('thuy', 961, 0, 0));
  assert.ok(!valid('capital', 3000, 0, 0));
  assert.ok(!valid('tho', realmRadius('tho') + 1, 0, 0));
  assert.ok(!valid('kim', 0, FLIGHT_LIMIT + 10, 0));
});

test('non-uniform elevation sampling stays on the rendered triangle', () => {
  const surface = new PlaneGeometry(12, 12, 4, 4).rotateX(-Math.PI / 2);
  const p = surface.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = Math.sign(p.getX(i)) * p.getX(i) ** 2,
      z = Math.sign(p.getZ(i)) * p.getZ(i) ** 2;
    p.setXYZ(i, x, x * 0.15 + z * 0.62, z);
  }
  const height = terrainSampler(surface, 12, 4, true);
  for (const [x, z] of [
    [-9, 17],
    [27, 2],
    [-7, 3],
    [-31, -1]
  ])
    assert.ok(Math.abs(height(x, z) - (x * 0.15 + z * 0.62)) < 1e-5);
});

test('a diagonal mountain bridge supports its deck and leaves the gorge underneath clear', () => {
  const world = new WorldPhysics3D(),
    builder = createLocalPhysicsCollector();
  builder.addDeck([0, 0, 0], [20, 10, 20], 4);
  world.mergeLocal(builder.data, 50, 420, -60);
  assert.equal(world.getSupportHeight(60, -50, 425, 12), 425);
  assert.equal(world.getSupportHeight(60, -50, 12, 12), 12);
  assert.equal(world.getSupportHeight(56, -50, 425, 12), 12);
  const pos = new Vector3(50, 420, -60);
  for (let i = 0; i < 40; i++) {
    const step = world.moveAndCollide({
      pos,
      velY: 0,
      isGrounded: true,
      dx: 0.5,
      dz: 0.5,
      dt: 0.04,
      getBaseTerrainY: () => 12
    });
    assert.ok(step.isGrounded);
  }
  assert.ok(Math.abs(pos.y - 430) < 1e-9);
  world.flyAndCollide(pos, 0, 8, 0, () => 12, null, FLIGHT_LIMIT);
  assert.ok(Math.abs(pos.y - 438) < 1e-9);
});
test('island springs stay above their channel beds and descend to sea level', () => {
  for (const [cx, cz, size, rise] of islands) {
    let previous = rise;
    for (let n = 0; n <= 88; n++) {
      const t = n / 100,
        { offset, level } = spring(size, rise, t);
      assert.ok(level <= previous);
      assert.ok(seabed(cx + offset, cz + size * t) < level);
      previous = level;
    }
    assert.equal(previous, 0);
  }
});
