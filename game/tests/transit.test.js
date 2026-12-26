import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { findRoute, passage, pathProfile, transportNetwork } from '../src/world/transit.js';
import { createLocalPhysicsCollector, WorldPhysics3D } from '../src/world/physics3D.js';

function service() {
  const network = transportNetwork();
  const line = network.service(
    'rail',
    'Test',
    [
      ['a', [0, 0, 6]],
      ['b', [20, -15, 6]],
      ['c', [50, -15, 6]]
    ],
    [
      [
        [0, 0, 0],
        [20, -15, 0]
      ],
      [
        [20, -15, 0],
        [50, -15, 0]
      ]
    ],
    10
  );
  return { network, line };
}

test('rail cars use 3D distance, including terminal overrun', () => {
  const path = pathProfile([
    [0, 0, 0],
    [0, 3, 4],
    [8, 3, 4]
  ]);
  assert.equal(path.length, 13);
  assert.deepEqual(path.sample(2.5).toArray(), [0, 1.5, 2]);
  assert.deepEqual(path.sample(16).toArray(), [11, 3, 4]);
});

test('a through journey stops at intermediate platforms and returns in the other direction', () => {
  const { line } = service();
  const trip = passage(line, 0, 2);
  assert.equal(line.period, 27);
  for (let i = 0; i < 300; i++) {
    line.advance(0.05);
    trip.advance(0.05);
    if (i === 140) {
      assert.equal(line.dock, 1);
      assert.equal(trip.state, 'aboard');
      assert.equal(line.ready(1, 0), false);
      assert.deepEqual(trip.pos.toArray(), [20, -15, 0]);
    }
  }
  assert.equal(trip.state, 'done');
  assert.deepEqual(trip.pos.toArray(), [50, -15, 6]);
  assert.equal(line.ready(2, 1), true);
  assert.ok(Math.abs(line.wait(1, 0) - 5.5) < 1e-9);
});

test('a late rider waits for an entire stop, can cancel or leave at the next platform', () => {
  const { line } = service();
  line.advance(3.9);
  const late = passage(line, 0, 1);
  late.advance(0.05);
  assert.equal(late.state, 'waiting');
  late.leave();
  assert.deepEqual(late.pos.toArray(), [0, 0, 6]);
  assert.equal(late.state, 'done');
  line.advance(line.wait(0, 2) + 0.05);
  const trip = passage(line, 0, 2);
  for (let i = 0; i < 175; i++) {
    line.advance(0.05);
    trip.advance(0.05);
    if (i === 85) trip.leave();
  }
  assert.equal(trip.state, 'done');
  assert.deepEqual(trip.pos.toArray(), [20, -15, 6]);
});

test('residents use the shortest connected route, board together and transfer to a footpath', () => {
  const { line, network: n } = service();
  n.node('market', [54, -15, 6]);
  n.walk('c', 'market');
  n.walk('a', 'market', [[75, 100, 0]]);
  const route = findRoute(n.graph, 'a', 'market');
  assert.deepEqual(
    route.map((e) => e.end),
    ['c', 'market']
  );
  const agents = ['porter', 'miner', 'guard'].map((role) => n.commute([], role, ['a', 'market'], 0, 5));
  for (let j = 0; j < 350; j++) {
    n.update(0.05, new Vector3(), null, 10);
    if (j === 104) {
      assert.equal(line.seats.size, 2);
      assert.equal(agents[2].ride.state, 'waiting');
      assert.ok(agents[0].pos.distanceTo(agents[1].pos) > 2);
    }
  }
  assert.equal(agents[0].at, 'market');
  assert.equal(agents[1].at, 'market');
  assert.equal(line.seats.size, 0);
});

test('animated stepping stones move the merged collision surface', () => {
  const p = new WorldPhysics3D(),
    local = createLocalPhysicsCollector(),
    motion = { offset: 0 };
  local.addDeck([0, 10, 0], [0, 11, 3], 6, motion);
  p.mergeLocal(local.data, 0, 2, 0);
  assert.equal(p.getSupportHeight(0, 1.5, 12.4, 0), 12.5);
  motion.offset = 0.2;
  assert.equal(p.getSupportHeight(0, 1.5, 12.4, 0), 12.7);
  assert.equal(p.getSupportHeight(4, 1.5, 12.4, 0), 0);
});
