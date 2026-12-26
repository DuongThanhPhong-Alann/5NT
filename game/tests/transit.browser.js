// Fresh local profile, ?stage=world&el=kim&dest=plaza.
// await (await import('/tests/transit.browser.js')).checkTransit()
import { HolyCapital3DScene } from '../src/scenes/holyCapital3D.js';
import { validSave } from '../src/progress/schema.js';

function assert(value, msg) {
  if (!value) throw Error(msg);
}
const wait = () => new Promise((ok) => setTimeout(ok, 60));

export function verifyTransit(game) {
  const k = game.activeKingdom,
    n = k.transit,
    id = game.currentRegion;
  const rides = new Set();
  function clear(pos, name, walk = false) {
    const { x, y, z } = pos;
    const base = k.vaultLevel?.(x, z, y) ?? k.getHeight(x, z);
    const msg = id + ' ' + name + ' at ' + pos.toArray().join(',');
    assert(y >= base - 0.16 && !game.physics.collidesHorizontal(x, z, y + 0.08), 'Obstruction ' + msg);
    if (walk && id !== 'thuy')
      assert(Math.abs(game.physics.getSupportHeight(x, z, y, base) - y) < 0.55, 'No deck ' + msg);
  }
  for (const [name, edges] of n.graph)
    for (const e of edges) {
      if (!e.path || e.dir < 0) continue;
      for (let d = 0; d < e.path.length; d += 0.24) {
        const v = e.path.sample(d);
        if (e.motion) v.y += e.motion(d / e.path.length);
        clear(v, name + ' → ' + e.end, true);
      }
    }
  // Move time deterministically, without waiting several real minutes on the platform.
  game.keys = {};
  let t = 0;
  for (const line of n.lines) {
    for (let d = 0; d < line.path.length; d += 0.25) clear(line.path.sample(d), line.kind);
    for (const [i, stop] of line.stops.entries()) {
      const berth = line.path.sample(line.distances[i]);
      for (let u = 0; u <= 1; u += 0.04) clear(berth.clone().lerp(stop.pos, u), stop.label);
      const last = line.stops.length - 1;
      const to = i === last ? 0 : last;
      const j = k.waypoints.findIndex((w) => w.label === stop.label);
      assert(j >= 0, 'Missing waypoint ' + stop.label);
      document.getElementById('btn-world-map').click();
      const button = game.worldMapBody.querySelector('[data-quick-spot="site-' + j + '"]');
      assert(button?.textContent === '◆ ' + stop.label, 'Missing station ' + stop.label);
      button.click();
      for (let step = 0; step < 6; step++) game._updatePlayer(0.05, (t += 0.05));
      game._updateInteractables();
      const item = game.nearestInteractable;
      assert(
        item?.line === line && item.from === i,
        'Platform inaccessible ' + stop.label + ' ' + item?.label
      );
      game.interactPromptEl.click();
      game.wardrobeBody.querySelector('[data-stop="' + to + '"]').click();
      assert(game.journey?.to === to, 'Boarding ' + stop.label);
      let saved = false;
      for (let j = 0; j < line.period * 40 + 80 && game.journey; j++) {
        n.update(0.05, game.playerPos, null, 11);
        game._updatePlayer(0.05, (t += 0.05));
        for (const w of n.walkers) if (w.ride?.state === 'aboard') rides.add(w.ride.line);
        clear(game.playerPos, stop.label);
        if (!saved && line.dock < 0 && game.journey?.state === 'aboard') {
          game._saveProgress(false);
          const save = game.progress.current;
          assert(
            validSave(save) && stop.pos.distanceTo(stop.pos.clone().fromArray(save.position)) < 0.002,
            'Unsafe save'
          );
          saved = true;
        }
      }
      assert(
        saved && !game.journey && game.playerPos.distanceTo(line.stops[to].pos) < 0.04,
        'Alight ' + stop.label
      );
    }
  }
  for (const line of n.lines) assert(rides.has(line), 'No NPC rider on ' + line.name);
  if (id === 'kim') {
    const gate = k.interactables.find((i) => i.type === 'crystalGate');
    game.playerPos.copy(gate.pos);
    game._updateInteractables();
    assert(game.nearestInteractable === gate, 'Gate blocked');
    game._triggerInteract(gate);
    assert(game.playerPos.distanceTo(gate.pos) > 1000, 'Crystal gate');
  }
  if (id === 'thuy') {
    game.playerPos.set(95, -155.6, -295);
    game._updatePlayer(0.05, t);
    assert(game.playerPos.x > 95.2, 'No tidal current');
  }
  return {
    lines: n.lines.length,
    stations: n.lines.reduce((s, l) => s + l.stops.length, 0),
    commuters: n.walkers.length
  };
}

export async function checkTransit(game) {
  if (!game) {
    const proto = HolyCapital3DScene.prototype,
      original = proto._updatePlayer;
    try {
      proto._updatePlayer = function (...args) {
        game = this;
        return original.apply(this, args);
      };
      for (let i = 0; i < 200 && !game; i++) await wait();
    } finally {
      proto._updatePlayer = original;
    }
  }
  const report = {};
  for (const id of ['moc', 'tho', 'kim', 'thuy', 'hoa', 'capital']) {
    if (game.currentRegion !== id) game.travelToRegion(id);
    for (let i = 0; i < 450 && (game.travelling || game.curtainEl.classList.contains('active')); i++)
      await wait();
    assert(!game.travelling && game.currentRegion === id && !game.contextLost, 'Travel ' + id);
    if (id !== 'capital') report[id] = verifyTransit(game);
  }
  return report;
}
