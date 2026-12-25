// Run on a fresh browser profile with the Vite dev server at
// /?stage=world&el=kim&dest=plaza. In the console use
// await (await import('/tests/kingdoms.browser.js')).testTravel()
// This exercises the actual map buttons, physics, animation loop and return portals.
import { HolyCapital3DScene } from '../src/scenes/holyCapital3D.js';
import { districts } from '../src/world/realmLayout.js';
import { validSave } from '../src/progress/schema.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function assert(value, message) {
  if (!value) throw new Error(message);
}
async function until(check, message) {
  const timeout = performance.now() + 18000;
  while (!check()) {
    assert(performance.now() < timeout, message);
    await wait(60);
  }
}

function checkGalleries(game) {
  const floor = game.activeKingdom.getHeight(0, -1580) + 31;
  for (let i = 0; i < 7; i++) {
    const angle = (i * Math.PI * 2) / 7 - Math.PI / 2;
    let y = floor;
    for (let r = 30; r <= 150; r += 0.5) {
      const x = Math.cos(angle) * r,
        z = Math.sin(angle) * r - 1580;
      y = game.physics.getSupportHeight(x, z, y, floor);
      assert(!game.physics.collidesHorizontal(x, z, y), 'Blocked gallery ' + i);
    }
    assert(Math.abs(y - floor - 24) < 0.01, 'Disconnected staircase ' + i);
  }
}

function testCoast(scene) {
  let last = 0,
    minY = 0,
    maxStep = 0;
  scene.camYaw = 0;
  for (let i = 0; i < 2080; i++) {
    scene.keys = i < 1040 ? { w: true } : { s: true };
    scene._updatePlayer(0.04, i * 0.04);
    minY = Math.min(minY, scene.playerPos.y);
    const amount = scene.playerRig.merfolk?.blend || 0;
    if (i === 1039) assert(scene.isSwimming && amount === 1, 'Hero did not transform');
    maxStep = Math.max(maxStep, Math.abs(amount - last));
    last = amount;
  }
  scene.keys = {};
  assert(
    minY < -145 && maxStep < 0.1 && !scene.isSwimming && last === 0 && scene.playerPos.z > 0,
    'Shoreline or swimming route obstructed'
  );
  return { minY, maxStep };
}

// Exercise the plaza route from the spawn position and check that the HUD
// and the nearer sculptures do not intercept clicks on other destinations.
async function chooseHologram(game, id) {
  await until(() => game.nearestInteractable?.type === 'astral_orb', 'Orb unreachable at spawn');
  for (const type of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(type, { key: 'e' }));
  await until(() => game.holoMap.active && game.holoMap.openAnim > 0.995, 'Cannot open the hologram');
  const canvas = game.renderer.domElement;
  const { left, top, width, height } = canvas.getBoundingClientRect();
  let choice;
  for (const node of game.holoMap.hitTargets) {
    const p = node.getWorldPosition(game.playerPos.clone()).project(game.camera);
    const x = left + (p.x + 1) * width * 0.5,
      y = top + (1 - p.y) * height * 0.5;
    const key = node.userData.holoKingdomId;
    assert(document.elementFromPoint(x, y) === canvas, 'HUD obscures ' + key);
    assert(game._pickHoloMapNode(x, y)?.kingdomId === key, 'Overlapping projections for ' + key);
    if (key === id && !!node.isSprite === ['moc', 'tho'].includes(id)) choice = { clientX: x, clientY: y };
  }
  assert(choice, 'Missing hologram node for ' + id);
  for (const type of ['pointerdown', 'pointerup'])
    canvas.dispatchEvent(
      new PointerEvent(type, {
        ...choice,
        pointerId: 7,
        pointerType: 'mouse',
        bubbles: true
      })
    );
  assert(game.teleportLock, 'Hologram click ignored for ' + id);
  await until(() => !game.teleportLock, 'Teleport countdown stalled');
}

export async function testTravel(game) {
  if (!game) {
    const original = HolyCapital3DScene.prototype._updatePlayer;
    try {
      HolyCapital3DScene.prototype._updatePlayer = function (...args) {
        game = this;
        return original.apply(this, args);
      };
      await until(() => game?.running, 'Open the world stage first');
    } finally {
      HolyCapital3DScene.prototype._updatePlayer = original;
    }
  }
  assert(game.currentRegion === 'capital', 'Begin in the capital');
  const report = [];
  async function finished(id) {
    await until(
      () => !game.travelling && !game.curtainEl.classList.contains('active'),
      'Stalled during travel to ' + id
    );
    assert(!game.contextLost && game.currentRegion === id && !game.teleportLock, 'Failed to enter ' + id);
    game.introPanTimer = 0;
  }
  async function go(id) {
    document.getElementById('btn-world-map').click();
    document.querySelector('[data-region="' + id + '"]').click();
    await finished(id);
  }
  try {
    for (const id of ['kim', 'moc', 'thuy', 'hoa', 'tho']) {
      await go(id);
      const k = game.activeKingdom;
      const entry = { id, homes: k.homes.length, population: k.population, stops: k.waypoints.length };
      if (id === 'thuy') {
        assert(k.population === 200, 'Missing merfolk');
        entry.shore = testCoast(game);
      } else {
        assert(k.homes.length === 100, 'Missing homes in ' + id);
        districts[id].forEach(([, , , , count], i) => {
          assert(k.homes.filter((h) => h.district === i).length === count, 'District count ' + id + i);
        });
      }
      if (id === 'kim') checkGalleries(game);
      if (id === 'hoa')
        assert(
          k.poiMarkers.filter((p) =>
            ['Hỏa Sơn Đệ Nhất', 'Xích Diệm Sơn', 'Hắc Nham Sơn', 'Tử Viêm Sơn', 'Bạch Diệm Sơn'].includes(p.label)
          ).length === 5,
          'Missing volcano'
        );
      for (const [i, point] of k.waypoints.entries()) {
        document.getElementById('btn-world-map').click();
        document.querySelector('[data-quick-spot="site-' + i + '"]').click();
        const { x, y, z } = game.playerPos;
        assert(
          x === point.x && z === point.z && y === point.y && Number.isFinite(y),
          'Wrong coordinates at ' + point.label
        );
        assert(!game.physics.collidesHorizontal(x, z, y), 'Blocked at ' + point.label);
        assert(
          game.progress.current.position.every((n, axis) => Math.abs(n - [x, y, z][axis]) < 0.001),
          'Save coordinates incorrect for ' + point.label
        );
        assert(
          validSave(game.progress.current) && game.progress.current.region === id,
          'Unable to save at ' + point.label
        );
      }
      report.push(entry);
    }
    await go('capital');
    for (const id of ['tho', 'hoa', 'thuy', 'moc', 'kim']) {
      await chooseHologram(game, id);
      await finished(id);
      // Advance past the return cooldown and walk south through the portal.
      game.camYaw = 0;
      game.keys = {};
      for (let i = 0; i < 90; i++) game._updatePlayer(0.04, i * 0.04);
      game.keys = { s: true };
      for (let i = 0; i < 60 && !game.travelling; i++) {
        game._updatePlayer(0.04, i * 0.04);
        game._updateInteractables();
      }
      game.keys = {};
      assert(game.travelling, 'Blocked return portal in ' + id);
      await finished('capital');
    }
  } finally {
    game.keys = {};
  }
  return report;
}
