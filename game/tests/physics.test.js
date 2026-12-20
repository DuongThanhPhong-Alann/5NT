import test from 'node:test';
import assert from 'node:assert/strict';
import { PlaneGeometry, Vector3 } from 'three';
import { WorldPhysics3D, createLocalPhysicsCollector } from '../src/world/physics3D.js';
import { terrainSampler } from '../src/world/landscape.js';

const flat = () => 0;

test('a dash and the camera respect the live state of a thin door in a translated house', () => {
  const physics = new WorldPhysics3D();
  const house = createLocalPhysicsCollector();
  const door = { enabled: true };
  house.addBoxCenter(0, 1.5, 0, 3, 3, 0.08, { dynamicState: door });
  physics.mergeLocal(house.data, 78, 0, -34);
  const pos = new Vector3(78, 0, -30);
  const target = new Vector3(78, 1.6, -30);
  const camera = new Vector3(78, 1.8, -38);
  const reach = physics.sweepFraction(pos, 0, -8);
  assert.ok(reach > 0.4 && reach < 0.5);
  assert.ok(physics.clampCameraPosition(target, camera).z > -34);
  door.enabled = false;
  assert.equal(physics.sweepFraction(pos, 0, -8), 1);
  assert.ok(physics.clampCameraPosition(target, camera).distanceTo(camera) < 1e-8);
  assert.equal(physics.sweepFraction(pos, 0, -8, (x,z) => z < -33), 3/8);
});

test('fast movement follows stairs both ways without snapping to floors overhead', () => {
  const physics = new WorldPhysics3D();
  physics.addRamp(-2, 2, 0, 8, 'z', 8, 0, 0, 4.6);
  physics.addFloor(-2, 2, -3, 8, 9.2);
  const pos = new Vector3(0, 0, 8);
  for (const dz of [-2, 2]) {
    for (let i = 0; i < 4; ++i) {
      const state = physics.moveAndCollide({ pos, velY: 0, isGrounded: true,
        dx: 0, dz, dt: 0.05, getBaseTerrainY: flat });
      assert.equal(state.isGrounded, true);
      assert.ok(Math.abs(pos.y - 4.6*(1-pos.z/8)) < 1e-8);
    }
  }
});

test('walking off a ledge starts a fall, then lands on the field', () => {
  const physics = new WorldPhysics3D();
  physics.addFloor(-2, 2, -2, 2, 4);
  const pos = new Vector3(1.99, 4, 0);
  const move = (dx, state) => physics.moveAndCollide({
    pos, dx, dz: 0, dt: 0.05, getBaseTerrainY: flat, ...state
  });
  let state = move(0.5, { isGrounded: true, velY: 0 });
  assert.ok(!state.isGrounded && state.velY < 0 && pos.y > 3);
  for (let i = 0; i < 20; ++i) state = move(0, state);
  assert.equal(state.isGrounded, true);
  assert.equal(pos.y, 0);
  assert.equal(state.velY, 0);
});

test('flight stops beneath a ceiling, at a tree and on landing', () => {
  const physics = new WorldPhysics3D();
  physics.addFloor(-4, 4, -4, 4, 5, 0.4);
  physics.addCylinder(0, 2, 0.38, 0, 12);
  const pos = new Vector3(0, 1, 0);
  assert.equal(physics.flyAndCollide(pos, 0, 9, 0, flat), false);
  assert.ok(Math.abs(pos.y + 2.24 - 4.6) < 1e-8);
  physics.flyAndCollide(pos, 0, 0, 9, flat);
  assert.ok(pos.z >= 1 && pos.z <= 1.2);
  assert.equal(physics.flyAndCollide(pos, 0, -4, 0, flat), true);
  assert.equal(pos.y, 0);
});

test('terrain follows the two rendered triangles including their shared edge and map limits', () => {
  const plane = new PlaneGeometry(2, 2, 1, 1).rotateX(-Math.PI/2);
  [0, 2, 4, 10].forEach((y, i) => plane.attributes.position.setY(i, y));
  const height = terrainSampler(plane, 2, 1);
  assert.equal(height(-0.5, -0.5), 1.5);
  assert.equal(height(0, 0), 3);
  assert.equal(height(0.5, 0.5), 6.5);
  assert.equal(height(1, 1), 10);
  assert.equal(height(-5, 2), 4);
});
