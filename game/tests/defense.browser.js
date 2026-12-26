// Use a disposable profile on ?stage=world&el=kim&dest=plaza.
// await (await import('/tests/defense.browser.js')).checkDefense()
import { HolyCapital3DScene } from '../src/scenes/holyCapital3D.js';
import { stops } from '../src/world/imperialCity.js';
import { origins, shrines, shadowNames } from '../src/world/sacredBeasts.js';
import { fronts, SHIELD } from '../src/world/defense.js';
import { validSave } from '../src/progress/schema.js';
function assert(ok, msg) {
  if (!ok) throw Error(msg);
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(check, msg) {
  for (let i = 0; i < 300 && !check(); i++) await wait(60);
  assert(check(), msg);
}
export async function checkDefense(g) {
  if (!g) {
    const old = HolyCapital3DScene.prototype._updatePlayer;
    try {
      HolyCapital3DScene.prototype._updatePlayer = function (...args) {
        g = this;
        return old.apply(this, args);
      };
      await until(() => g?.running, 'World not loaded');
    } finally {
      HolyCapital3DScene.prototype._updatePlayer = old;
    }
  }
  const go = async (id, spot) => {
    g.travelToRegion(id, spot);
    await until(() => !g.travelling && !g.curtainEl.classList.contains('active'), 'Travel timeout ' + id);
    assert(g.currentRegion === id && !g.contextLost, 'World load ' + id);
    g._updateInteractables();
  };
  const visit = (id) => {
    g.travelToRegion('capital', id);
    const { x, y, z } = g.playerPos;
    assert(!g.physics.collidesHorizontal(x, z, y), 'Blocked ' + id);
    g._updateInteractables();
    assert(validSave(g.progress.current), 'Invalid save ' + id);
  };
  const use = (type) => {
    assert(g.nearestInteractable?.type === type, 'Expected ' + type + ' got ' + g.nearestInteractable?.type);
    g._triggerInteract(g.nearestInteractable);
  };
  const savedPause = g.envSystem.timePaused;
  try {
    g.envSystem.timePaused = true;
    g.defense.restore(g.progress.current.honors);
    for (const id of Object.keys(stops)) visit(id);
    for (const l of fronts)
      for (let r = 898; r <= SHIELD + 15; r += 0.5) {
        const { x, z } = l.world(0, r);
        assert(!g.physics.collidesHorizontal(x, z, 0), 'Cannot walk through ' + l.name);
      }
    visit('cellar');
    use('lift');
    assert(g.playerPos.y === 0, 'Cannot exit cellar');
    for (const [id] of shrines) {
      visit(id);
      use('rite');
    }
    const d = g.defense.sim;
    assert(d.honors.rites === 7, 'Missing rites');
    visit('board');
    use('board');
    g.wardrobeBody.querySelector('[data-tier="0"]').click();
    const sector = d.event.sectors[0];
    g.wardrobeBody.querySelector('[data-front="' + sector + '"]').click();
    assert(g.playerPos.length() === 955, 'Wrong front');
    const gold = g.playerGold;
    for (let i = 0; i < 325; i++) d.tick(0.05, g.envSystem.worldHour, g.playerPos);
    g.defense.update(0.05, d.time);
    g.cooldowns[4] = 0;
    g._castSkill(4);
    for (let i = 0; i < 800; i++) d.tick(0.05, g.envSystem.worldHour, g.playerPos);
    assert(g.playerGold === gold + 55 && d.honors.victories, 'No reward after winning');
    assert(g.progress.current.honors.victories === d.honors.victories, 'Victory not saved');
    for (const [id] of origins) {
      await go(id, 'sanctuary');
      const { x, y, z } = g.playerPos;
      assert(!g.physics.collidesHorizontal(x, z, y), 'Obstructed altar ' + id);
      use('bond');
      g._closeDialogue();
    }
    assert(d.honors.bonds === 31, 'Missing bonds');
    const gate = async (id) => {
      await go('capital', 'plaza');
      g.playerPos.set(0, 0, -13);
      g._updateInteractables();
      use('greatGate');
      g.wardrobeBody.querySelector('[data-orb-kingdom="' + id + '"]').click();
      assert(g.teleportLock && g.defense.destination === id, 'Gate did not start ' + id);
      await until(() => g.currentRegion === id && !g.travelling, 'Gate did not finish ' + id);
    };
    await gate('umbra');
    const k = g.activeKingdom;
    for (const name of shadowNames) {
      const i = k.waypoints.findIndex((p) => p.label === name);
      assert(i >= 0, name);
      g._placePlayerAtSpot('site-' + i);
      k.sentries(g.playerPos, 1, true);
      g._updateInteractables();
      assert(g.nearestInteractable?.speaker === name, 'Sentry placement ' + name);
    }
    await gate('hoa');
    await go('capital', 'plaza');
    assert(
      g.progress.current.honors.bonds === 31 && g.progress.current.honors.rites === 7,
      'Missing honor data'
    );
    return { ...d.honors };
  } finally {
    g.envSystem.timePaused = savedPause;
  }
}
