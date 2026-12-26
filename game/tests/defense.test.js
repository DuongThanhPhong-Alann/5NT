import test from 'node:test';
import assert from 'node:assert/strict';
import { Defense, fronts, SHIELD, newHonors, missions } from '../src/world/defense.js';
import { validSave } from '../src/progress/schema.js';
import { vertices, sanctumFloor, centerZ } from '../src/world/mandala.js';

const simulate = (d, seconds, player = null) => {
  for (let i = 0; i < seconds * 20; i++) d.tick(0.05, d.hour ?? 10, player);
};
function encounter(tier, seed = 0.5) {
  const log = [];
  const d = new Defense(
    newHonors(),
    (kind, data) => log.push({ kind, data }),
    () => seed
  );
  assert.equal(d.start(tier), true);
  const lane = d.lanes[d.event.sectors[0]];
  const player = { ...lane.world(0, 955), y: 0 };
  return { d, lane, log, player };
}

test('pentagram has five equidistant stones, a walkable stair and a dome outside the walls', () => {
  assert.equal(vertices.length, 5);
  const chord = Math.hypot(vertices[0].x - vertices[1].x, vertices[0].z - vertices[1].z);
  vertices.forEach(({ x, z }, i) => {
    const n = vertices[(i + 1) % 5];
    assert.ok(Math.abs(Math.hypot(x, z) - 53) < 1e-6);
    assert.ok(Math.abs(Math.hypot(x - n.x, z - n.z) - chord) < 1e-6);
    assert.equal(sanctumFloor(x, z + centerZ), 1.5);
  });
  assert.equal(sanctumFloor(0, centerZ + 82), 0);
  assert.equal(sanctumFloor(0, centerZ + 81), 0.25);
  for (const lane of fronts) {
    const p = lane.world(4, SHIELD);
    assert.deepEqual(lane.local(p), { u: 4, r: SHIELD });
    assert.ok(Math.hypot(p.x, p.z) > 920);
  }
});

test('crossing 11 and 21 triggers different encounters and the clock rolls to the next day', () => {
  const d = new Defense();
  d.tick(0.05, 10.95);
  d.tick(0.05, 11.05);
  assert.equal(d.event.tier, 0);
  assert.equal(d.start(4), false);
  simulate(d, 44);
  assert.equal(d.state, 'stable');
  d.tick(0.05, 21.01);
  assert.equal(d.event.tier, 2);
  d.tick(0.05, 0.1);
  assert.equal(d.day, 1);
});

test('guards intercept monsters, attacks stop at the dome, a failed defense restores without loot', () => {
  const { d, lane, log, player } = encounter(3);
  assert.equal(d.state, 'alert');
  simulate(d, 6.5, player);
  assert.equal(d.state, 'siege');
  assert.ok(lane.enemies.some((m) => m.type >= 4));
  for (const g of lane.guards) g.hp = 0;
  d.event.awakened = true;
  d.energy = 365;
  for (let i = 0; i < 800 && d.event; i++) {
    d.tick(0.05, 10);
    for (const m of lane.enemies) assert.ok(Math.hypot(m.u, m.r) >= SHIELD);
  }
  const hit = log.find((e) => e.kind === 'impact').data;
  assert.ok(Math.abs(Math.hypot(hit.x, hit.z) - SHIELD) < 1);
  assert.equal(d.state, 'recovery');
  assert.ok(log.some((e) => e.kind === 'defeat'));
  assert.equal(d.honors.xp, 0);
  simulate(d, 25);
  assert.equal(d.state, 'stable');
  assert.equal(d.energy, 1000);
});

test('an unassisted victory has no prize, live skill hits give exactly one reward', () => {
  const remote = encounter(0);
  simulate(remote.d, 45);
  assert.equal(remote.d.state, 'stable');
  assert.equal(remote.d.honors.victories, 0);
  for (const f of fronts) {
    const { d, log, player, lane } = encounter(0, (f.i + 0.1) / 4);
    simulate(d, 16, player);
    assert.equal(d.cast({ x: 0, y: 0, z: 0 }, 'kim', 4, 5), undefined);
    assert.equal(d.event.damage, 0);
    assert.ok(lane.guards.some((g) => g.r > 945));
    assert.ok(d.cast(player, 'kim', 4, 5));
    simulate(d, 35, player);
    assert.equal(d.honors.victories, 1);
    assert.equal(log.filter((e) => e.kind === 'reward').length, 1);
    assert.equal(d.honors.xp, 90);
    d.finish(true);
    assert.equal(d.honors.victories, 1);
  }
});

test('five bonds strengthen recovery, repairs have a cooldown and grant support credit', () => {
  const { d, lane } = encounter(0);
  d.energy = 700;
  lane.node = 30;
  assert.equal(d.repair(lane.i), true);
  assert.equal(d.repair(lane.i), false);
  assert.equal(d.event.assists, 1);
  d.honors.bonds = 31;
  simulate(d, 1);
  assert.equal(d.supply, 6.25);
  simulate(d, 45);
  assert.equal(d.honors.victories, 1);
});

test('great battle changes sectors, brings both bosses and summons the three protectors', () => {
  const { d, log } = encounter(4);
  const bosses = new Set(),
    waves = new Set(),
    sectors = new Set();
  for (let j = 0; j < 4000 && d.event; j++) {
    for (const lane of d.lanes)
      for (const m of lane.enemies) {
        sectors.add(lane.i);
        if (m.type >= 4) bosses.add(m.type);
      }
    waves.add(d.event.wave);
    d.tick(0.05, 10);
  }
  assert.equal(waves.size, 3);
  assert.equal(sectors.size, 4);
  assert.equal(bosses.size, 2);
  assert.ok(log.some((e) => e.kind === 'awaken'));
  assert.ok(log.some((e) => e.kind === 'thunder'));
  assert.equal(d.event, null);
});

test('each mission finishes at both simulation rates', () => {
  for (const [tier] of missions.entries())
    for (const seed of [0.08, 0.63, 0.95]) {
      const { d, player } = encounter(tier, seed);
      simulate(d, 220, seed > 0.5 ? player : null);
      assert.equal(d.state, 'stable');
    }
});

test('royal records are optional on old saves and bounded on new ones', () => {
  const base = {
    version: 2,
    elementId: 'kim',
    name: 'Hoàng',
    alt: false,
    weaponTier: 1,
    completed: 0,
    stage: 0,
    replay: false,
    inventory: { kimGem: 1, thuyMail: 1, mocRing: 1 },
    storageVault: {},
    playerGold: 1,
    magicResearchLv: 1,
    region: 'capital',
    fruit: false,
    flying: false,
    flags: 0,
    facing: 0,
    position: [99, -9, -110],
    outfit: ''
  };
  assert.ok(validSave(base));
  const honors = newHonors();
  assert.ok(validSave({ ...base, honors }));
  for (const invalid of [
    { xp: -1 },
    { rites: 8 },
    { bonds: 32 },
    { seals: 16 },
    { fame: 0.2 },
    { trust: '1' }
  ])
    assert.equal(validSave({ ...base, honors: { ...honors, ...invalid } }), false);
});
