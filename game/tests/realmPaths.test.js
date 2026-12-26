import test from 'node:test';
import assert from 'node:assert/strict';
import {
  corridorGrid,
  gradePass,
  landforms,
  mountainPass,
  mouth,
  squares,
  vaultLevel
} from '../src/world/realmPaths.js';
import { validSave } from '../src/progress/schema.js';
import { crafts } from '../src/data/localGoods.js';

test('the uphill shoulder lifts both approaches without changing the source profile', () => {
  const raw = Array.from({ length: 31 }, (_, i) => [i * 2, 0, 0]);
  const road = gradePass(raw, (x, z) => (x === 30 && z > 4 ? 9 : 0), 10, 0.45, 2);
  assert.equal(road[15][1], 11);
  assert.equal(raw[15][1], 0);
  for (let i = 1; i < road.length; i++) assert.ok(Math.abs(road[i][1] - road[i - 1][1]) <= 0.90001);
  assert.ok(road[0][1] < 0.2 && road.at(-1)[1] < 0.2);
});

test('mountain route has a continuous grade, level junctions and a low village approach', () => {
  const terrain = (x, z) => Math.max(0, 723 - 0.63 * Math.hypot(x, z + 1580));
  const pass = mountainPass(terrain);
  for (let i = 1; i < pass.length; i++) {
    const [x, y, z] = pass[i],
      [a, h, b] = pass[i - 1];
    assert.ok(y > terrain(x, z));
    assert.ok(Math.abs(y - h) <= 0.52001 * Math.hypot(x - a, z - b));
  }
  for (const i of [125, 375, 625, 875, 1000]) {
    assert.equal(pass[i - 1][1], pass[i][1]);
    assert.equal(pass[i + 1][1], pass[i][1]);
  }
  assert.ok(pass.at(-1)[1] < 0.21);
});

test('road clearances respect building footprints across negative cell boundaries', () => {
  const grid = corridorGrid();
  grid.reserve(-66, -2, 4);
  assert.equal(grid.contains(-61, 1, 2), true);
  assert.equal(grid.contains(-61, 1), false);
  assert.equal(grid.contains(4096, -66, 1), false);
});

test('the entrance descends into the cavern without cutting away the city above it', () => {
  const { x, y, z } = mouth;
  let h = y;
  for (let i = 0; i <= 195; i++) {
    h = vaultLevel(x, z - i, h);
    assert.ok(Math.abs(h - (y - i * 0.51)) < 1e-6);
  }
  assert.equal(vaultLevel(x, z - 196, h), -274);
  assert.equal(vaultLevel(x, z - 196, y), null);
  assert.equal(vaultLevel(x + 14, z - 5, y), null);
  assert.equal(vaultLevel(x, z - 149, y), null);
  assert.equal(landforms('tho')(x, z, 42), y);
});

test('markets follow terrain elevations except for the layered city of Earth', () => {
  for (const [id, [x, z, y]] of Object.entries(squares)) {
    const shape = landforms(id);
    if (id === 'tho') assert.ok(vaultLevel(x, z, y) < y && shape(x, z, 10) > y);
    else assert.equal(shape(x, z, 95), y);
  }
  assert.equal(landforms('thuy')(122, -295, 0), -159);
  assert.notEqual(landforms('moc')(3170, 211, 6), 6);
});

test('local goods can be saved in bags and storage, excluding unknown items and negative counts', () => {
  const inventory = Object.fromEntries(crafts.map((g) => [g.id, 1]));
  assert.equal(Object.keys(inventory).length, 20);
  assert.ok(crafts.every((item) => item.buy > item.sell && item.sell > 0));
  const save = {
    version: 2,
    elementId: 'moc',
    name: 'Mây',
    alt: false,
    weaponTier: 2,
    completed: 0,
    stage: 0,
    replay: false,
    flags: 1,
    inventory,
    storageVault: { ...inventory },
    playerGold: 250,
    magicResearchLv: 0,
    region: 'tho',
    position: [-740, -142, -1370],
    facing: 0,
    outfit: 'hero_moc',
    fruit: false,
    flying: false
  };
  assert.ok(validSave(save));
  assert.equal(validSave({ ...save, inventory: { hoaBlade: -1 } }), false);
  assert.equal(validSave({ ...save, storageVault: { unknownGem: 1 } }), false);
});
